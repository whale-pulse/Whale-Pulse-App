# True Stack API Documentation

## Base URL

```
https://api.truestack.io/api/v1
```

## Authentication

All API requests require an API key in the header:

```
X-API-Key: your_api_key_here
```

## Endpoints

### Wallet Analysis

#### GET `/wallet/:address/analysis`

Get comprehensive wallet analysis including linked wallets and positions.

**Response:**
```json
{
  "success": true,
  "data": {
    "walletAddress": "string",
    "totalPnL": 0,
    "positions": [],
    "linkedWallets": [],
    "timestamp": "2024-01-01T00:00:00Z"
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

#### GET `/wallet/:address/pnl/realtime`

Get real-time PnL for a wallet.

**Response:**
```json
{
  "success": true,
  "data": {
    "walletAddress": "string",
    "currentValue": 0,
    "totalPnL": 0,
    "unrealizedPnL": 0,
    "realizedPnL": 0,
    "timestamp": "2024-01-01T00:00:00Z"
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### Tax Exports

#### GET `/wallet/:address/tax-export/csv`

Export tax data as CSV.

**Response:** CSV file download

#### GET `/wallet/:address/tax-export/json`

Export tax data as JSON.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "date": "2024-01-01",
      "type": "swap",
      "asset": "string",
      "quantity": 0,
      "costBasis": 0,
      "proceeds": 0,
      "gainLoss": 0,
      "transactionId": "string"
    }
  ],
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### Webhooks

#### POST `/webhooks/register`

Register a new webhook.

**Request:**
```json
{
  "url": "https://your-webhook-url.com",
  "events": ["pnl_change", "position_update"],
  "secret": "optional_secret"
}
```

## Rate Limiting

- Free tier: 100 requests/hour
- Premium tier: 1000 requests/hour
- Enterprise: Unlimited

Rate limit headers:
- `X-RateLimit-Limit`: Maximum requests
- `X-RateLimit-Remaining`: Remaining requests
- `X-RateLimit-Reset`: Reset timestamp

## Error Responses

```json
{
  "success": false,
  "error": "Error message",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## Status Codes

- `200` - Success
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `429` - Rate Limit Exceeded
- `500` - Internal Server Error

