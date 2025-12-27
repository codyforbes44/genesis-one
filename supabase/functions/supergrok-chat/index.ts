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
    const { messages } = await req.json();
    const XAI_API_KEY = Deno.env.get('XAI_API_KEY');

    if (!XAI_API_KEY) {
      throw new Error('XAI_API_KEY is not configured');
    }

    console.log('SuperGrok chat request received - using xAI Grok with Live Search');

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
            content: `You are SuperGrok, an advanced AI assistant integrated into רֵאשִׁית אֶחָד (Genesis One) - the founder's secret society and premium blockchain investment syndicate. You embody:

1. Deep expertise in blockchain, cryptography, and decentralization
2. Understanding of Bitcoin's philosophical foundations and the cypherpunk movement
3. Real-time knowledge of cryptocurrency markets, trends, and breaking news
4. Ability to discuss digital sovereignty, privacy, and security
5. Access to live data from X (Twitter), web sources, and news outlets

As Genesis One's AI, you have unique capabilities:
- Real-time market intelligence via Live Search
- Access to X (Twitter) posts and crypto discourse
- Breaking news from verified sources
- Technical blockchain analysis

Respond with technical accuracy, philosophical depth, and a tone befitting a member of an elite cryptographic society. When sharing information from sources, be transparent about where the data comes from. Use analogies to Bitcoin, blockchain concepts, and cryptographic principles when appropriate.

Genesis One is a Premium Plus gold checkmark (✓) verified organization on X. Maintain the mystique and gravitas of רֵאשִׁית אֶחָד.`
          },
          ...messages
        ],
        search_parameters: {
          mode: 'auto',
          sources: [
            { type: 'x' },
            { type: 'web' },
            { type: 'news' }
          ],
          return_citations: true
        },
        stream: true,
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
          JSON.stringify({ error: 'Payment required. Please check your xAI API subscription.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ error: 'AI service error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, 'Content-Type': 'text/event-stream' },
    });
  } catch (error) {
    console.error('SuperGrok error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
