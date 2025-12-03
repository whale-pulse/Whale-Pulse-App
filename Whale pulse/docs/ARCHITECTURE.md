# True Stack Architecture

## Overview

True Stack is built with a modular architecture that separates concerns across multiple layers:

1. **Core Engine Layer** - PnL calculation and position reconstruction
2. **Wallet Intelligence Layer** - Wallet linking and pattern detection
3. **DEX Integration Layer** - Multi-DEX transaction parsing
4. **API Layer** - REST API for external access
5. **Frontend Layer** - Dashboard and user interface
6. **Contract Layer** - Solana programs for token utility

## Core Components

### PnL Engine

The PnL engine is responsible for:
- Calculating true average entry prices
- Reconstructing cost basis
- Computing realized and unrealized PnL
- Generating PnL snapshots

### Wallet Intelligence

The wallet intelligence layer:
- Detects related wallets through pattern matching
- Links wallets based on transaction patterns
- Identifies shared funding sources
- Tracks timing signatures

### DEX Aggregator

The DEX aggregator:
- Parses transactions from multiple DEXs
- Identifies which DEX a transaction belongs to
- Extracts swap details and routing information
- Calculates effective prices

### API Server

The API server provides:
- REST endpoints for wallet analysis
- Real-time PnL queries
- Tax export generation
- Webhook management
- Token utility endpoints

## Data Flow

```
User Wallet → RPC/API → Transaction Parser → DEX Adapter → PnL Engine → Database → API → Frontend
```

## Technology Stack

- **Backend**: Node.js, TypeScript, Express
- **Blockchain**: Solana, Anchor Framework
- **Frontend**: Next.js, React, Tailwind CSS
- **Database**: PostgreSQL, Redis
- **APIs**: Helius, QuickNode, Jupiter

## Security Considerations

- All wallet operations are read-only
- No private keys stored
- API keys encrypted at rest
- Rate limiting on all endpoints
- Input validation on all API endpoints

