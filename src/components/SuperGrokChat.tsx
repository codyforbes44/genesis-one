import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { Send, Bot, User, Sparkles, RotateCcw, Zap } from "lucide-react";
import { SuggestedPrompts } from "@/components/chat/SuggestedPrompts";
import { MarkdownMessage } from "@/components/chat/MarkdownMessage";
import { ConversationHistory, Conversation } from "@/components/chat/ConversationHistory";
import { CitationDisplay, Citation } from "@/components/chat/CitationDisplay";
import { XVerifiedBadge } from "@/components/XVerifiedBadge";

interface Message {
  role: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
}

const INITIAL_MESSAGE: Message = {
  role: 'assistant',
  content: 'Greetings. I am **SuperGrok**, powered by xAI with real-time Live Search.\n\nI have access to live data from X (Twitter), web sources, and breaking news. How may I illuminate the cryptographic frontier for you today?\n\n- 📡 **Real-time X posts** and crypto discourse\n- 🌐 **Live web search** for current information\n- 📰 **Breaking news** from verified sources\n- 🔐 Blockchain & Cryptography expertise\n- ₿ Bitcoin philosophy and market analysis'
};

const STORAGE_KEY = 'supergrok-conversations';

const generateId = () => `conv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

const extractTitle = (messages: Message[]): string => {
  const firstUserMessage = messages.find(m => m.role === 'user');
  if (firstUserMessage) {
    return firstUserMessage.content.slice(0, 50) + (firstUserMessage.content.length > 50 ? '...' : '');
  }
  return 'New Conversation';
};

const extractPreview = (messages: Message[]): string => {
  const lastAssistantMessage = [...messages].reverse().find(m => m.role === 'assistant');
  if (lastAssistantMessage) {
    return lastAssistantMessage.content.slice(0, 100) + (lastAssistantMessage.content.length > 100 ? '...' : '');
  }
  return 'No messages yet';
};

export const SuperGrokChat = () => {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/supergrok-chat`;

  // Load conversations from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setConversations(parsed.map((c: Conversation) => ({
          ...c,
          timestamp: new Date(c.timestamp)
        })));
      }
    } catch (error) {
      console.error('Failed to load conversations:', error);
    }
  }, []);

  // Save conversations to localStorage whenever they change
  const saveConversations = useCallback((convs: Conversation[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(convs));
    } catch (error) {
      console.error('Failed to save conversations:', error);
    }
  }, []);

  // Update current conversation in storage
  const updateCurrentConversation = useCallback(() => {
    if (!currentConversationId || messages.length <= 1) return;

    setConversations(prev => {
      const existing = prev.find(c => c.id === currentConversationId);
      const updated = {
        id: currentConversationId,
        title: extractTitle(messages),
        preview: extractPreview(messages),
        timestamp: existing?.timestamp || new Date(),
        messages
      };

      const newConvs = existing
        ? prev.map(c => c.id === currentConversationId ? updated : c)
        : [updated, ...prev];
      
      saveConversations(newConvs);
      return newConvs;
    });
  }, [currentConversationId, messages, saveConversations]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Save conversation when messages change (debounced)
  useEffect(() => {
    if (messages.length > 1 && !isStreaming) {
      const timeoutId = setTimeout(updateCurrentConversation, 500);
      return () => clearTimeout(timeoutId);
    }
  }, [messages, isStreaming, updateCurrentConversation]);

  const streamChat = async (userMessage: string) => {
    setIsStreaming(true);
    setShowSuggestions(false);
    
    // Create new conversation if needed
    if (!currentConversationId) {
      setCurrentConversationId(generateId());
    }

    const userMsg: Message = { role: 'user', content: userMessage };
    setMessages(prev => [...prev, userMsg]);

    try {
      const response = await fetch(CHAT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });

      if (!response.ok || !response.body) {
        if (response.status === 429) {
          toast.error('Rate limit exceeded. Please wait before sending more messages.');
        } else if (response.status === 402) {
          toast.error('API credits depleted. Please check your xAI subscription.');
        } else {
          toast.error('Failed to get response from SuperGrok');
        }
        setIsStreaming(false);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantContent = '';
      let buffer = '';
      let citations: Citation[] = [];

      // Add initial assistant message
      setMessages(prev => [...prev, { role: 'assistant', content: '', citations: [] }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.trim() || line.startsWith(':')) continue;
          if (!line.startsWith('data: ')) continue;

          const data = line.slice(6).trim();
          if (data === '[DONE]') continue;

          try {
            const parsed = JSON.parse(data);
            const content = parsed.choices?.[0]?.delta?.content;
            
            // Check for citations in the response
            if (parsed.citations) {
              citations = parsed.citations.map((c: any) => ({
                url: c.url || c,
                title: c.title,
                source_type: c.source_type
              }));
            }

            if (content) {
              assistantContent += content;
              setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = {
                  role: 'assistant',
                  content: assistantContent,
                  citations
                };
                return newMessages;
              });
            }
          } catch (e) {
            // Ignore JSON parse errors for incomplete chunks
          }
        }
      }

      // Final update with citations
      if (citations.length > 0) {
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = {
            role: 'assistant',
            content: assistantContent,
            citations
          };
          return newMessages;
        });
      }
    } catch (error) {
      console.error('Chat error:', error);
      toast.error('Connection error. Please try again.');
    } finally {
      setIsStreaming(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;

    const message = input.trim();
    setInput('');
    await streamChat(message);
  };

  const handlePromptSelect = async (prompt: string) => {
    if (isStreaming) return;
    await streamChat(prompt);
  };

  const handleSelectConversation = (conversation: Conversation) => {
    setCurrentConversationId(conversation.id);
    setMessages(conversation.messages);
    setShowSuggestions(false);
  };

  const handleDeleteConversation = (id: string) => {
    setConversations(prev => {
      const newConvs = prev.filter(c => c.id !== id);
      saveConversations(newConvs);
      return newConvs;
    });
    
    if (currentConversationId === id) {
      handleNewChat();
    }
  };

  const handleNewChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setCurrentConversationId(null);
    setShowSuggestions(true);
  };

  return (
    <Card className="border-primary/20 bg-card/80 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  SuperGrok AI
                </span>
                <XVerifiedBadge size="sm" />
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-normal">
                <Zap className="w-3 h-3 text-amber-500" />
                <span>Powered by xAI Grok with Live Search</span>
              </div>
            </div>
          </CardTitle>
          <div className="flex items-center gap-2">
            <ConversationHistory
              conversations={conversations}
              currentConversationId={currentConversationId}
              onSelect={handleSelectConversation}
              onDelete={handleDeleteConversation}
              onNewChat={handleNewChat}
            />
            <Button
              variant="outline"
              size="icon"
              className="border-primary/20 hover:bg-primary/10"
              onClick={handleNewChat}
              aria-label="Start new chat"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea ref={scrollRef} className="h-[400px] pr-4 mb-4">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
                role="article"
                aria-label={`${message.role === 'user' ? 'Your' : 'SuperGrok'} message`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/50 border border-primary/10'
                  }`}
                >
                  <MarkdownMessage 
                    content={message.content} 
                    isUser={message.role === 'user'} 
                  />
                  {message.role === 'assistant' && message.citations && message.citations.length > 0 && (
                    <CitationDisplay citations={message.citations} />
                  )}
                </div>
                {message.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-secondary" aria-hidden="true" />
                  </div>
                )}
              </div>
            ))}
            {isStreaming && (
              <div className="flex gap-2 items-center text-sm text-muted-foreground" aria-live="polite">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                <span className="sr-only">SuperGrok is typing</span>
              </div>
            )}
          </div>
        </ScrollArea>

        {showSuggestions && messages.length <= 1 && (
          <div className="mb-4">
            <SuggestedPrompts 
              onSelect={handlePromptSelect} 
              disabled={isStreaming} 
            />
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about real-time crypto news, X posts, market trends..."
            className="bg-input border-primary/20"
            disabled={isStreaming}
            aria-label="Chat message input"
          />
          <Button
            type="submit"
            disabled={!input.trim() || isStreaming}
            className="bg-primary hover:bg-primary/90"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
