import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from "@/components/ui/sheet";
import { History, MessageSquare, Trash2, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export interface Conversation {
  id: string;
  title: string;
  preview: string;
  timestamp: Date;
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
}

interface ConversationHistoryProps {
  conversations: Conversation[];
  currentConversationId: string | null;
  onSelect: (conversation: Conversation) => void;
  onDelete: (id: string) => void;
  onNewChat: () => void;
}

export const ConversationHistory = ({
  conversations,
  currentConversationId,
  onSelect,
  onDelete,
  onNewChat
}: ConversationHistoryProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (conversation: Conversation) => {
    onSelect(conversation);
    setIsOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="border-primary/20 hover:bg-primary/10"
          aria-label="View conversation history"
        >
          <History className="w-4 h-4" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80 sm:w-96">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Conversation History
          </SheetTitle>
        </SheetHeader>
        
        <div className="mt-4 space-y-4">
          <Button 
            className="w-full" 
            onClick={() => {
              onNewChat();
              setIsOpen(false);
            }}
          >
            Start New Chat
          </Button>

          <ScrollArea className="h-[calc(100vh-200px)]">
            <div className="space-y-2 pr-2">
              {conversations.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageSquare className="w-10 h-10 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No conversations yet</p>
                  <p className="text-xs mt-1">Your chat history will appear here</p>
                </div>
              ) : (
                conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={`group p-3 rounded-lg border transition-all cursor-pointer ${
                      currentConversationId === conversation.id
                        ? 'border-primary/50 bg-primary/5'
                        : 'border-border/50 hover:border-primary/30 hover:bg-muted/50'
                    }`}
                    onClick={() => handleSelect(conversation)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleSelect(conversation);
                      }
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium truncate">
                          {conversation.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {conversation.preview}
                        </p>
                        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {formatDistanceToNow(conversation.timestamp, { addSuffix: true })}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(conversation.id);
                        }}
                        aria-label="Delete conversation"
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>
      </SheetContent>
    </Sheet>
  );
};
