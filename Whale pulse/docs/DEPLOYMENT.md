# Deployment Guide

## Prerequisites

- Node.js 18+
- Rust 1.70+
- Solana CLI 1.16+
- Anchor 0.28+
- PostgreSQL 14+
- Redis 6+

## Environment Setup

1. Copy `.env.example` to `.env`
2. Fill in all required environment variables:
   - Solana RPC endpoints
   - Database URLs
   - API keys (Helius, QuickNode, etc.)
   - Webhook URLs
   - Token mint addresses

## Building Contracts

```bash
cd contracts
anchor build
```

## Deploying Contracts

### Devnet

```bash
anchor deploy --provider.cluster devnet
```

### Mainnet

```bash
anchor deploy --provider.cluster mainnet-beta
```

## Building Backend

```bash
npm install
npm run build
```

## Setting Up Database

```bash
# Create database
createdb truestack

# Run migrations (when implemented)
npm run migrate
```

## Running Services

### API Server

```bash
npm run dev:api
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Production Deployment

### Using PM2

```bash
pm2 start dist/api/server.js --name truestack-api
```

### Using Docker

```bash
docker build -t truestack .
docker run -p 3000:3000 truestack
```

## Monitoring

- Set up logging to file or service (e.g., Loggly, Datadog)
- Monitor API response times
- Track error rates
- Monitor database performance

## Security Checklist

- [ ] API keys secured
- [ ] Database credentials secured
- [ ] Rate limiting enabled
- [ ] CORS configured properly
- [ ] HTTPS enabled
- [ ] Input validation on all endpoints
- [ ] Error messages don't leak sensitive info

