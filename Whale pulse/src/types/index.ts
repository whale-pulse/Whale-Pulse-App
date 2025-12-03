/**
 * True Stack Type Definitions
 */

import { PublicKey } from '@solana/web3.js';

/**
 * Transaction types
 */
export enum TransactionType {
  SWAP = 'swap',
  TRANSFER = 'transfer',
  STAKE = 'stake',
  UNSTAKE = 'unstake',
  LP_DEPOSIT = 'lp_deposit',
  LP_WITHDRAW = 'lp_withdraw',
  BRIDGE = 'bridge',
  NFT_PURCHASE = 'nft_purchase',
  NFT_SALE = 'nft_sale',
}

/**
 * DEX identifiers
 */
export enum DexId {
  RAYDIUM = 'raydium',
  JUPITER = 'jupiter',
  ORCA = 'orca',
  PHOENIX = 'phoenix',
  METEORA = 'meteora',
  PUMP_FUN = 'pump_fun',
  DRIFT = 'drift',
  MANGO = 'mango',
}

/**
 * Token position
 */
export interface TokenPosition {
  mint: PublicKey;
  symbol: string;
  amount: number;
  decimals: number;
  averageEntryPrice: number;
  currentPrice: number;
  costBasis: number;
  currentValue: number;
  unrealizedPnL: number;
  realizedPnL: number;
  totalPnL: number;
  pnlPercent: number;
  firstAcquired: Date;
  lastUpdated: Date;
}

/**
 * Transaction record
 */
export interface TransactionRecord {
  signature: string;
  blockTime: number;
  slot: number;
  type: TransactionType;
  dex?: DexId;
  fromWallet: PublicKey;
  toWallet?: PublicKey;
  tokenIn?: PublicKey;
  tokenOut?: PublicKey;
  amountIn: number;
  amountOut: number;
  priceImpact?: number;
  slippage?: number;
  fees: number;
  success: boolean;
}

/**
 * Wallet link evidence
 */
export interface WalletLinkEvidence {
  type: 'token_movement' | 'shared_funding' | 'timing_pattern' | 'common_tokens' | 'pump_fun_pattern';
  confidence: number;
  details: Record<string, unknown>;
}

/**
 * Linked wallet group
 */
export interface LinkedWalletGroup {
  wallets: PublicKey[];
  evidence: WalletLinkEvidence[];
  confidenceScore: number;
  createdAt: Date;
}

/**
 * PnL snapshot
 */
export interface PnLSnapshot {
  timestamp: Date;
  totalValue: number;
  totalPnL: number;
  realizedPnL: number;
  unrealizedPnL: number;
  positions: TokenPosition[];
  topGainers: TokenPosition[];
  topLosers: TokenPosition[];
}

/**
 * Tax export format
 */
export interface TaxExport {
  date: string;
  type: 'buy' | 'sell' | 'swap' | 'transfer';
  asset: string;
  quantity: number;
  costBasis: number;
  proceeds: number;
  gainLoss: number;
  transactionId: string;
}

/**
 * API response types
 */
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: Date;
}

export interface PaginatedResponse<T> extends APIResponse<T[]> {
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

