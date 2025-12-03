# 🎯 TRUE STACK

**The Real PnL Engine of Solana**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Solana](https://img.shields.io/badge/Solana-14.18.0-orange)](https://solana.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)

---

## 🔍 What is True Stack?

True Stack is an **on-chain position-reconstruction engine** that rebuilds a trader's actual PnL across all wallets, all tokens, all DEXs, and every historical transaction.

Unlike standard dashboards that only read your current SOL balance, True Stack reconstructs your **true net worth** using:
- ✅ Precise cost-basis models
- ✅ Wallet-linking heuristics
- ✅ Swap routing logic
- ✅ Token-movement history

**It gives traders the one thing most Solana tools fail to deliver: The real truth about their stack.**

---

## 🚀 Key Features

### 1️⃣ True Average Entry Engine
Rebuilds the actual average entry price by analyzing:
- Swap depth and routing paths
- Slippage and MEV impact
- Partial fills and cost leakage
- LP entry vs. exit exposure

### 2️⃣ Wallet Intelligence Layer
Auto-detects related wallets and merges them:
- Repeated token movement patterns
- Shared funding wallets
- Identical timing signatures
- Common creator tokens purchased
- Pump.fun funding patterns

### 3️⃣ Profit Reality Dashboard
Visual "truth report" including:
- Daily realized profit timeline
- Heatmap of good vs. bad entries
- True net worth curve
- "Worst trade vs. best trade" insights
- Position durability score
- Whale trace comparisons

### 4️⃣ Precision Tax-Ready Exports
Generate machine-clean CSV/JSON exports for:
- Tax reporting
- CPA handoff
- Algorithmic PnL ingestion
- Backtesting frameworks
- Excel/Sheets traders

### 5️⃣ API + Automation Layer
For advanced users or bots:
- Real-time portfolio PnL API
- Webhooks for major PnL swings
- Signal integration for bots
- Export to Discord, TG, Slack

---

## 💎 TRUE Token Utility

The TRUE token powers the True Stack ecosystem:

- **Stake** to unlock premium analytics (true average entry, multi-wallet linking, PnL heatmaps)
- **Burn** TRUE for "Truth Reports" (deep forensic wallet scans)
- **Use** TRUE to access API + exports
- **Governance**: feature voting + data-prioritization
- **Discounted** webhook / API limits when paying in TRUE

---

## 📁 Project Structure

```
TrueStack/
├── contracts/          # Solana programs (Anchor)
├── src/               # Core engine logic
│   ├── engine/        # PnL calculation engine
│   ├── wallet/        # Wallet intelligence layer
│   ├── dex/           # DEX integrations
│   └── api/           # API layer
├── frontend/          # Dashboard UI
├── scripts/           # Deployment & utility scripts
├── tests/             # Test suites
└── docs/              # Documentation
```

---

## 🛠️ Tech Stack

- **Blockchain**: Solana (Anchor framework)
- **Backend**: Node.js, TypeScript
- **Frontend**: React, Next.js
- **Database**: PostgreSQL, Redis
- **APIs**: Helius, QuickNode, RPC providers
- **Testing**: Jest, Anchor tests

---

## 🚦 Getting Started

### Prerequisites

- Node.js 18+
- Rust 1.70+
- Solana CLI 1.16+
- Anchor 0.28+

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/true-stack.git
cd true-stack

# Install dependencies
npm install

# Build contracts
anchor build

# Set up environment variables
cp .env.example .env
# Edit .env with your API keys and RPC endpoints
```

### Development

```bash
# Start local validator
solana-test-validator

# Deploy contracts (devnet)
anchor deploy

# Run tests
npm test

# Start API server
npm run dev:api

# Start frontend
npm run dev:frontend
```

---

## 📊 Supported DEXs

- ✅ Raydium
- ✅ Jupiter Aggregator
- ✅ Orca
- ✅ Phoenix
- ✅ Meteora
- ✅ Pump.fun
- 🔄 Drift Protocol (coming soon)
- 🔄 Mango Markets (coming soon)

---

## 🔐 Security

- All wallet operations are read-only
- No private keys stored
- API keys encrypted at rest
- Rate limiting on all endpoints
- Audit-ready code structure

---

## 📝 License

MIT License - see [LICENSE](LICENSE) for details

---

## 🤝 Contributing

Contributions welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

---

## 📧 Contact

- Website: [truestack.io](https://truestack.io)
- Twitter: [@TrueStackSol](https://twitter.com/TrueStackSol)
- Discord: [Join our Discord](https://discord.gg/truestack)

---

**Built with ❤️ for the Solana community**

