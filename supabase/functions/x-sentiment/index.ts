import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Input validation constants
const MAX_TOPICS = 20;
const MAX_SYMBOL_LENGTH = 10;
const MAX_NAME_LENGTH = 50;
const MAX_REQUEST_SIZE = 50 * 1024; // 50KB

const DEFAULT_CRYPTO_TOPICS = [
  { symbol: 'BTC', name: 'Bitcoin' },
  { symbol: 'ETH', name: 'Ethereum' },
  { symbol: 'SOL', name: 'Solana' },
  { symbol: 'XRP', name: 'Ripple' },
  { symbol: 'DOGE', name: 'Dogecoin' },
];

interface CryptoTopic {
  symbol: string;
  name: string;
}

function validateTopics(topics: unknown): { valid: boolean; error?: string; topics?: CryptoTopic[] } {
  // If not provided or null, use defaults
  if (topics === undefined || topics === null) {
    return { valid: true, topics: DEFAULT_CRYPTO_TOPICS };
  }

  if (!Array.isArray(topics)) {
    return { valid: false, error: 'Topics must be an array' };
  }

  if (topics.length === 0) {
    return { valid: true, topics: DEFAULT_CRYPTO_TOPICS };
  }

  if (topics.length > MAX_TOPICS) {
    return { valid: false, error: `Too many topics. Maximum is ${MAX_TOPICS}` };
  }

  const validatedTopics: CryptoTopic[] = [];

  for (let i = 0; i < topics.length; i++) {
    const topic = topics[i];

    if (typeof topic !== 'object' || topic === null) {
      return { valid: false, error: `Topic at index ${i} must be an object` };
    }

    const { symbol, name } = topic as { symbol?: unknown; name?: unknown };

    if (typeof symbol !== 'string' || symbol.trim().length === 0) {
      return { valid: false, error: `Topic at index ${i} must have a valid symbol` };
    }

    if (symbol.length > MAX_SYMBOL_LENGTH) {
      return { valid: false, error: `Symbol at index ${i} exceeds maximum length of ${MAX_SYMBOL_LENGTH}` };
    }

    if (typeof name !== 'string' || name.trim().length === 0) {
      return { valid: false, error: `Topic at index ${i} must have a valid name` };
    }

    if (name.length > MAX_NAME_LENGTH) {
      return { valid: false, error: `Name at index ${i} exceeds maximum length of ${MAX_NAME_LENGTH}` };
    }

    // Sanitize: only allow alphanumeric and spaces
    const sanitizedSymbol = symbol.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    const sanitizedName = name.trim().replace(/[^a-zA-Z0-9\s-]/g, '');

    if (sanitizedSymbol.length === 0 || sanitizedName.length === 0) {
      return { valid: false, error: `Topic at index ${i} contains invalid characters` };
    }

    validatedTopics.push({ symbol: sanitizedSymbol, name: sanitizedName });
  }

  return { valid: true, topics: validatedTopics };
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Check request size
    const contentLength = req.headers.get('content-length');
    if (contentLength && parseInt(contentLength) > MAX_REQUEST_SIZE) {
      return new Response(
        JSON.stringify({ error: `Request too large. Maximum size is ${MAX_REQUEST_SIZE / 1024}KB` }),
        { status: 413, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const XAI_API_KEY = Deno.env.get('XAI_API_KEY');

    if (!XAI_API_KEY) {
      throw new Error('XAI_API_KEY is not configured');
    }

    // Parse request body with explicit error handling
    let body: { topics?: unknown } = {};
    try {
      const text = await req.text();
      if (text && text.trim()) {
        body = JSON.parse(text);
      }
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      return new Response(
        JSON.stringify({ error: 'Invalid JSON in request body' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate topics
    const validation = validateTopics(body.topics);
    if (!validation.valid) {
      return new Response(
        JSON.stringify({ error: validation.error }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const topics = validation.topics!;

    console.log('X Sentiment analysis request received for', topics.length, 'topics');

    const prompt = `Analyze the current sentiment on X (Twitter) for these cryptocurrencies: ${topics.map((t) => `${t.name} (${t.symbol})`).join(', ')}.

For EACH cryptocurrency, provide:
1. Overall sentiment: bullish, bearish, or neutral
2. Sentiment score from -100 (extremely bearish) to +100 (extremely bullish)
3. Key trending topics or narratives being discussed
4. Notable mentions or influential posts
5. Volume indicator: high, medium, or low discussion volume

Also identify the TOP 3 trending crypto topics on X right now (beyond the specific coins listed).

Format your response as valid JSON with this structure:
{
  "coins": [
    {
      "symbol": "BTC",
      "name": "Bitcoin",
      "sentiment": "bullish",
      "score": 65,
      "volume": "high",
      "trending_topics": ["ETF inflows", "halving"],
      "key_narrative": "Brief description of current narrative"
    }
  ],
  "trending_topics": [
    {
      "topic": "Topic name",
      "sentiment": "bullish",
      "mentions": "50K+"
    }
  ],
  "market_mood": "Overall market sentiment description",
  "last_updated": "ISO timestamp"
}`;

    const response = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${XAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'grok-3-latest',
        messages: [
          {
            role: 'system',
            content: 'You are a crypto market analyst with access to real-time X (Twitter) data. Analyze sentiment accurately based on current posts, discussions, and trends. Always respond with valid JSON only, no markdown.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        search_parameters: {
          mode: 'on',
          sources: [
            { type: 'x' }
          ],
          return_citations: true
        },
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('xAI API error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ error: 'AI service error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    const citations = data.citations || [];

    // Try to parse the JSON response
    let sentimentData;
    try {
      // Clean the response - remove markdown code blocks if present
      const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      sentimentData = JSON.parse(cleanContent);
    } catch (e) {
      console.error('Failed to parse sentiment JSON:', e);
      // Return a fallback structure
      sentimentData = {
        coins: topics.map((t) => ({
          symbol: t.symbol,
          name: t.name,
          sentiment: 'neutral',
          score: 0,
          volume: 'medium',
          trending_topics: [],
          key_narrative: 'Unable to analyze at this time'
        })),
        trending_topics: [],
        market_mood: 'Analysis unavailable',
        last_updated: new Date().toISOString(),
        raw_response: content
      };
    }

    // Add citations and timestamp
    sentimentData.citations = citations;
    sentimentData.last_updated = new Date().toISOString();

    return new Response(JSON.stringify(sentimentData), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('X Sentiment error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
