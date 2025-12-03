# True Stack Project Structure

This document outlines the complete structure of the True Stack repository.

## Directory Overview

```
TrueStack/
├── contracts/              # Solana smart contracts (Anchor)
│   ├── programs/
│   │   └── true-stack/    # Main program
│   ├── Anchor.toml        # Anchor configuration
│   └── Cargo.toml        # Rust dependencies
│
├── src/                   # Core TypeScript source code
│   ├── api/               # API server and middleware
│   │   ├── middleware/    # Auth, rate limiting
│   │   └── server.ts      # Express server
│   ├── dex/               # DEX integrations
│   │   ├── adapters/      # Individual DEX adapters
│   │   └── dex-aggregator.ts
│   ├── engine/            # PnL calculation engine
│   │   └── pnl-engine.ts
│   ├── wallet/            # Wallet intelligence
│   │   └── wallet-intelligence.ts
│   ├── utils/             # Utility functions
│   │   ├── price-fetcher.ts
│   │   ├── tax-exporter.ts
│   │   └── webhook-manager.ts
│   ├── types/             # TypeScript type definitions
│   └── index.ts           # Main entry point
│
├── frontend/              # Next.js frontend application
│   ├── src/
│   │   ├── pages/         # Next.js pages
│   │   ├── components/    # React components
│   │   ├── providers/     # Context providers
│   │   └── styles/        # CSS styles
│   ├── package.json
│   └── next.config.js
│
├── scripts/               # Utility scripts
│   ├── deploy.ts          # Deployment script
│   └── analyze-wallet.ts  # Wallet analysis CLI
│
├── tests/                 # Test files
│   ├── pnl-engine.test.ts
│   └── wallet-intelligence.test.ts
│
├── docs/                  # Documentation
│   ├── ARCHITECTURE.md
│   ├── API.md
│   ├── DEPLOYMENT.md
│   ├── ROADMAP.md
│   ├── TOKEN_UTILITY.md
│   └── CONTRIBUTORS.md
│
├── .github/               # GitHub workflows
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
│
└── Configuration files
    ├── package.json       # Node.js dependencies
    ├── tsconfig.json      # TypeScript config
    ├── jest.config.js     # Jest test config
    ├── .eslintrc.json     # ESLint config
    ├── .prettierrc        # Prettier config
    ├── .gitignore         # Git ignore rules
    ├── Dockerfile         # Docker configuration
    ├── docker-compose.yml # Docker Compose setup
    ├── Makefile           # Make commands
    └── README.md          # Main documentation
```

## Key Components

### Contracts (`contracts/`)
Solana programs written in Rust using the Anchor framework:
- TRUE token staking
- Governance voting
- Token burning for Truth Reports

### Core Engine (`src/engine/`)
PnL calculation logic:
- True average entry calculation
- Cost basis reconstruction
- Realized/unrealized PnL
- Position durability scoring

### Wallet Intelligence (`src/wallet/`)
Wallet linking and pattern detection:
- Related wallet detection
- Transaction pattern analysis
- Shared funding identification
- Timing signature detection

### DEX Integrations (`src/dex/`)
Multi-DEX transaction parsing:
- Raydium
- Jupiter
- Orca
- Phoenix
- Meteora
- Pump.fun

### API Layer (`src/api/`)
REST API server:
- Wallet analysis endpoints
- PnL queries
- Tax exports
- Webhook management
- Authentication & rate limiting

### Frontend (`frontend/`)
Next.js dashboard:
- Real-time PnL visualization
- Position tracking
- Wallet analysis UI
- Solana wallet integration

## File Count Summary

- **TypeScript files**: ~30+
- **Rust files**: 1 (with more planned)
- **Configuration files**: 15+
- **Documentation files**: 10+
- **Test files**: 2+ (with more planned)

## Status

This is a **framework repository** with:
- ✅ Complete project structure
- ✅ Core component skeletons
- ✅ Configuration files
- ✅ Documentation
- ⏳ Implementation pending (requires API keys and full development)

See [ROADMAP.md](docs/ROADMAP.md) for implementation timeline.

