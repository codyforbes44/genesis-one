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

    const { topic, reportType = 'comprehensive' } = await req.json();

    if (!topic || typeof topic !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Research topic is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Research report request:', topic, 'Type:', reportType);

    const reportTypeInstructions = {
      comprehensive: 'Provide a full comprehensive analysis covering all aspects: market analysis, technical overview, risk assessment, and opportunities.',
      market: 'Focus primarily on market dynamics, price action, trading volume, market sentiment, and competitive positioning.',
      technical: 'Focus on technical aspects: architecture, technology stack, development activity, protocol mechanics, and technical roadmap.',
      risk: 'Focus on risk factors: security concerns, regulatory risks, market risks, technical vulnerabilities, and mitigation strategies.',
    };

    const instruction = reportTypeInstructions[reportType as keyof typeof reportTypeInstructions] || reportTypeInstructions.comprehensive;

    const prompt = `Create a professional investment research report on: "${topic}"

${instruction}

Search for the latest information from X (Twitter), news articles, and web sources to ensure the report is current and data-driven.

Structure the report as JSON with this format:
{
  "title": "Report title",
  "executive_summary": "2-3 paragraph executive summary",
  "sections": [
    {
      "heading": "Section title",
      "content": "Detailed markdown content for this section. Use bullet points, bold text, and clear formatting."
    }
  ],
  "key_findings": [
    "Finding 1",
    "Finding 2",
    "Finding 3"
  ],
  "risk_factors": [
    "Risk 1",
    "Risk 2"
  ],
  "opportunities": [
    "Opportunity 1",
    "Opportunity 2"
  ],
  "sentiment_summary": {
    "x_sentiment": "bullish" | "bearish" | "neutral",
    "news_sentiment": "positive" | "negative" | "neutral",
    "overall": "positive" | "negative" | "neutral"
  },
  "data_quality": {
    "sources_analyzed": number,
    "confidence_level": "high" | "medium" | "low",
    "data_freshness": "real-time" | "recent" | "dated"
  }
}

Include these sections based on report type:
- For comprehensive: Overview, Market Analysis, Technical Analysis, Competitive Landscape, Risk Assessment, Investment Thesis, Conclusion
- For market: Market Overview, Price Analysis, Volume & Liquidity, Sentiment Analysis, Market Positioning, Outlook
- For technical: Technology Overview, Architecture, Development Activity, Technical Roadmap, Technical Risks, Technical Assessment
- For risk: Risk Overview, Market Risks, Technical Risks, Regulatory Risks, Operational Risks, Risk Mitigation, Risk Rating

Make each section substantive with specific data points, percentages, and concrete examples where possible.
Always return valid JSON only, no markdown code blocks.`;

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
            content: `You are a senior research analyst at Genesis One, an elite blockchain investment platform. You produce institutional-grade research reports with real-time data from X (Twitter), news, and web sources. Your reports are known for being thorough, data-driven, and actionable. Always respond with valid JSON only.`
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

    console.log('Research report response received, parsing...');

    let reportData;
    try {
      const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      reportData = JSON.parse(cleanContent);
    } catch (e) {
      console.error('Failed to parse research report JSON:', e);
      console.log('Raw content:', content);
      
      reportData = {
        title: `Research Report: ${topic}`,
        executive_summary: 'Report generation encountered an issue. Please try again.',
        sections: [
          {
            heading: 'Analysis',
            content: content || 'Unable to generate report content at this time.'
          }
        ],
        key_findings: ['Analysis incomplete'],
        risk_factors: ['Report generation issue'],
        opportunities: [],
        sentiment_summary: {
          x_sentiment: 'neutral',
          news_sentiment: 'neutral',
          overall: 'neutral'
        },
        data_quality: {
          sources_analyzed: 0,
          confidence_level: 'low',
          data_freshness: 'dated'
        }
      };
    }

    reportData.citations = citations;
    reportData.generated_at = new Date().toISOString();
    reportData.topic = topic;
    reportData.report_type = reportType;
    reportData.sources_count = {
      total: citations.length,
      x: citations.filter((c: any) => c?.url?.includes('x.com') || c?.url?.includes('twitter.com')).length,
      news: citations.filter((c: any) => c?.source_type === 'news').length,
      web: citations.filter((c: any) => c?.source_type === 'web' || (!c?.url?.includes('x.com') && !c?.url?.includes('twitter.com'))).length
    };

    return new Response(JSON.stringify(reportData), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Research report error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
