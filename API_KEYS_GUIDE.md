# Genesis One API Keys Configuration Guide

This guide explains how to configure API keys for blockchain and crypto services in Genesis One.

## Quick Start

1. **Access Admin Panel**: Navigate to `/admin` and go to the "API Keys" tab
2. **Add Keys**: Enter your API keys in the secure interface
3. **Configure Secrets**: Add secrets to Lovable Cloud via: **Cloud → Secrets**

## Supported Services

### Blockchain Infrastructure

#### QuickNode
- **Secret Name**: `QUICKNODE_API_KEY`
- **Description**: Enterprise blockchain node infrastructure
- **Get Key**: https://www.quicknode.com
- **Usage**: High-performance RPC endpoints for Ethereum, Solana, and more

#### Solana RPC
- **Secret Name**: `SOLANA_RPC_URL`
- **Description**: Solana blockchain RPC endpoint
- **Default**: `https://api.mainnet-beta.solana.com`
- **Usage**: Query Solana blockchain data, submit transactions

#### Ethereum RPC
- **Secret Name**: `ETHEREUM_RPC_URL`
- **Description**: Ethereum blockchain RPC endpoint
- **Default**: `https://eth.llamarpc.com`
- **Usage**: Query Ethereum blockchain data, smart contract interactions

### AI Services

#### Grok AI
- **Secret Name**: `GROK_API_KEY`
- **Description**: X/Twitter's Grok AI for crypto insights
- **Get Key**: https://x.ai (requires X Premium+ account)
- **Usage**: Advanced AI analysis of crypto trends and sentiment

### DEX & Trading

#### Jupiter Exchange
- **Secret Name**: `JUPITER_API_KEY`
- **Description**: Solana's premier DEX aggregator
- **Get Key**: https://station.jup.ag
- **Usage**: Best swap routes, liquidity aggregation on Solana

#### Pump.fun
- **Secret Name**: `PUMPFUN_API_KEY`
- **Description**: Solana meme coin platform
- **Usage**: Track and interact with trending tokens

#### DexScreener
- **Secret Name**: `DEXSCREENER_API_KEY`
- **Description**: DEX analytics and tracking
- **Get Key**: https://dexscreener.com (optional for basic usage)
- **Usage**: Real-time token prices, volume, and pair data

### Centralized Exchanges

#### OKX
- **Secret Names**: 
  - `OKX_API_KEY`
  - `OKX_SECRET_KEY`
  - `OKX_PASSPHRASE`
- **Description**: OKX centralized exchange
- **Get Key**: https://www.okx.com → API Management
- **Usage**: Trading, account management, market data

#### Coinbase
- **Secret Names**:
  - `COINBASE_API_KEY`
  - `COINBASE_SECRET_KEY`
- **Description**: Coinbase exchange API
- **Get Key**: https://www.coinbase.com/settings/api
- **Usage**: Trading, portfolio tracking, institutional services

### Analytics & Data

#### CoinGecko
- **Secret Name**: `COINGECKO_API_KEY`
- **Description**: Cryptocurrency price and market data
- **Get Key**: https://www.coingecko.com/en/api (optional for basic)
- **Usage**: Historical prices, market cap, volume data

#### Etherscan
- **Secret Name**: `ETHERSCAN_API_KEY`
- **Description**: Ethereum blockchain explorer
- **Get Key**: https://etherscan.io/apis
- **Usage**: Transaction history, contract verification, gas prices

#### Solscan
- **Secret Name**: `SOLSCAN_API_KEY`
- **Description**: Solana blockchain explorer
- **Get Key**: https://public-api.solscan.io
- **Usage**: Transaction history, token info, NFT data

## How to Add API Keys

### Method 1: Admin Panel (Recommended)

1. Sign in to Genesis One at `/auth`
2. Navigate to `/admin` (requires admin role)
3. Click the "API Keys" tab
4. Find your service and enter the API key
5. Click "Configure"
6. Follow the instructions to add the secret in Lovable Cloud

### Method 2: Direct Secrets Management

1. Open Lovable Cloud dashboard
2. Go to **Cloud → Secrets**
3. Click "Add Secret"
4. Enter the secret name (e.g., `QUICKNODE_API_KEY`)
5. Paste your API key value
6. Save the secret

## Security Best Practices

### ✅ DO:
- Store API keys as Lovable Cloud secrets
- Rotate keys regularly
- Use separate keys for development and production
- Limit API key permissions to only what's needed
- Monitor usage and set up alerts

### ❌ DON'T:
- Never commit API keys to code
- Don't share keys in chat or documentation
- Avoid using the same key across multiple services
- Don't store keys in client-side code

## Using API Keys in Edge Functions

API keys are automatically available in edge functions as environment variables:

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  // Access secrets via Deno.env.get()
  const quicknodeUrl = Deno.env.get('QUICKNODE_API_KEY');
  const solanaRpc = Deno.env.get('SOLANA_RPC_URL');
  
  // Use in your API calls
  const response = await fetch(quicknodeUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'getBalance',
      params: ['wallet_address']
    })
  });
  
  return new Response(JSON.stringify(await response.json()));
});
```

## Example: Blockchain Query Function

The `blockchain-query` edge function demonstrates how to use multiple blockchain APIs:

```typescript
// Query Solana balance
const balance = await fetch(
  `${SUPABASE_URL}/functions/v1/blockchain-query`,
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      service: 'solana',
      endpoint: 'getBalance',
      params: ['wallet_address']
    })
  }
);

// Query Jupiter for swap routes
const routes = await fetch(
  `${SUPABASE_URL}/functions/v1/blockchain-query`,
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      service: 'jupiter',
      endpoint: 'quote',
      params: {
        inputMint: 'SOL',
        outputMint: 'USDC',
        amount: '1000000000'
      }
    })
  }
);
```

## Adding Custom Services

1. Go to Admin Panel → API Keys
2. Click "Add Custom API Service"
3. Enter:
   - **Service Name**: Display name (e.g., "Raydium")
   - **Secret Key Name**: Environment variable name (e.g., "RAYDIUM_API_KEY")
   - **Description**: What the service does
4. Click "Add Service"
5. Configure the secret in Lovable Cloud

## Troubleshooting

### Key Not Working
- Verify the secret name matches exactly (case-sensitive)
- Check if the key has proper permissions
- Ensure the service is configured in admin panel
- Review edge function logs for errors

### Rate Limiting
- Some services have rate limits on free tiers
- Consider upgrading to paid plans
- Implement caching to reduce API calls
- Use exponential backoff for retries

### Secret Not Found
- Secrets must be added in Lovable Cloud dashboard
- Allow a few seconds for secrets to propagate
- Restart edge functions if needed
- Verify spelling and case of secret name

## Support

For assistance with API key configuration:
- Check the admin audit log for configuration history
- Review edge function logs for detailed error messages
- Contact Genesis One support through the admin panel
- Join the community Discord for help

---

**Security Notice**: All API keys are encrypted and stored securely in Lovable Cloud. Keys are never exposed to client-side code and are only accessible to edge functions with proper authentication.
