# TRUE Token Utility

The TRUE token is the native utility token of the True Stack ecosystem, providing access to premium features and governance rights.

## Token Functions

### 1. Staking for Premium Features

Stake TRUE tokens to unlock premium analytics:

- **Free Tier**: Basic PnL tracking
- **Premium Tier** (stake 1,000 TRUE): 
  - True average entry calculations
  - Multi-wallet linking
  - PnL heatmaps
  - Advanced analytics
- **Enterprise Tier** (stake 10,000 TRUE):
  - All premium features
  - API access
  - Webhook integrations
  - Priority support

### 2. Burning for Truth Reports

Burn TRUE tokens to generate deep forensic wallet scans:

- Comprehensive transaction analysis
- Cross-wallet pattern detection
- Historical position reconstruction
- Detailed PnL breakdowns

### 3. API Access

Use TRUE tokens to pay for API usage:

- Free tier: 100 requests/hour
- TRUE payment: Discounted rates
- Staking: Unlimited API access

### 4. Governance

Stake TRUE to participate in governance:

- Vote on feature proposals
- Prioritize development roadmap
- Influence data prioritization
- Community decision-making

## Tokenomics

- **Total Supply**: TBD
- **Distribution**: TBD
- **Staking Rewards**: TBD
- **Burn Mechanism**: Truth Reports

## Staking Mechanics

Staking is implemented via Solana program:

```rust
pub fn stake(ctx: Context<Stake>, amount: u64) -> Result<()>
```

Staking requirements:
- Minimum stake: 1,000 TRUE (Premium)
- Lock period: Optional
- Unstaking: Available with cooldown

## Governance Process

1. Proposals submitted by community
2. Staking requirement to vote
3. Voting period: 7 days
4. Implementation based on results

## Future Utility

Planned features:
- Discounted webhook subscriptions
- Priority transaction processing
- Exclusive analytics features
- Revenue sharing (future)

---

**Note**: Token contract deployment pending. See [ROADMAP.md](ROADMAP.md) for timeline.

