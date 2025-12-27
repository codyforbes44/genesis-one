import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const XAI_API_KEY = Deno.env.get('XAI_API_KEY');

    if (!XAI_API_KEY) {
      throw new Error('XAI_API_KEY is not configured');
    }

    const { query } = await req.json();

    if (!query || typeof query !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Token query is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Token analysis request for:', query);

    const prompt = `Analyze the cryptocurrency token: "${query}" (this could be a token symbol like "SOL", a name like "Solana", or a contract address).

Using real-time data from X (Twitter), news sources, and the web, provide a comprehensive analysis.

Return a JSON response with this exact structure:
{
  "token": {
    "symbol": "TOKEN_SYMBOL",
    "name": "Token Name",
    "identified": true or false
  },
  "x_analysis": {
    "sentiment": "bullish" | "bearish" | "neutral",
    "sentiment_score": number from -100 to 100,
    "volume": "high" | "medium" | "low",
    "recent_mentions": [
      {
        "author": "@handle",
        "content": "Tweet content (max 280 chars)",
        "engagement": "high" | "medium" | "low",
        "timestamp": "relative time like '2h ago'"
      }
    ],
    "trending_hashtags": ["#hashtag1", "#hashtag2"],
    "influencer_mentions": [
      {
        "author": "@handle",
        "followers": "100K+",
        "content": "What they said",
        "sentiment": "bullish" | "bearish" | "neutral"
      }
    ],
    "key_narratives": ["narrative 1", "narrative 2"]
  },
  "news": [
    {
      "title": "Article headline",
      "source": "Publication name",
      "published": "relative time",
      "summary": "Brief summary",
      "sentiment": "positive" | "negative" | "neutral"
    }
  ],
  "market_analysis": {
    "overall_sentiment": "bullish" | "bearish" | "neutral",
    "confidence": "high" | "medium" | "low",
    "key_drivers": ["driver 1", "driver 2"],
    "risk_signals": ["risk 1", "risk 2"],
    "opportunity_signals": ["opportunity 1", "opportunity 2"]
  },
  "community_buzz": {
    "discussion_volume": "high" | "medium" | "low",
    "primary_topics": ["topic 1", "topic 2"],
    "sentiment_shift": "improving" | "declining" | "stable"
  }
}

If the token cannot be identified, set "identified" to false and provide whatever general crypto market analysis you can.
Limit recent_mentions to 5 items max, influencer_mentions to 3 items max, and news to 4 items max.
Always return valid JSON only, no markdown formatting.`;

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
            content: `You are a crypto research analyst with real-time access to X (Twitter), news, and web data. You analyze tokens for Genesis One, an elite blockchain investment platform. Provide accurate, data-driven analysis with specific examples from current discussions. Always respond with valid JSON only.`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        search_parameters: {
          mode: 'on',
          sources: [
            { type: 'x' },
            { type: 'web' },
            { type: 'news' }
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

      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'API quota exceeded. Please try again later.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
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

    console.log('Token analysis response received, parsing...');

    let analysisData;
    try {
      const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      analysisData = JSON.parse(cleanContent);
    } catch (e) {
      console.error('Failed to parse token analysis JSON:', e);
      console.log('Raw content:', content);
      
      analysisData = {
        token: {
          symbol: query.toUpperCase(),
          name: query,
          identified: false
        },
        x_analysis: {
          sentiment: 'neutral',
          sentiment_score: 0,
          volume: 'low',
          recent_mentions: [],
          trending_hashtags: [],
          influencer_mentions: [],
          key_narratives: ['Analysis temporarily unavailable']
        },
        news: [],
        market_analysis: {
          overall_sentiment: 'neutral',
          confidence: 'low',
          key_drivers: [],
          risk_signals: ['Unable to complete analysis'],
          opportunity_signals: []
        },
        community_buzz: {
          discussion_volume: 'low',
          primary_topics: [],
          sentiment_shift: 'stable'
        },
        raw_response: content
      };
    }

    analysisData.citations = citations;
    analysisData.analyzed_at = new Date().toISOString();
    analysisData.query = query;

    return new Response(JSON.stringify(analysisData), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Token analysis error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
