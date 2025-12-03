/**
 * Price Fetcher Utility
 * Fetches current token prices from various sources
 */

import { PublicKey } from '@solana/web3.js';

export interface PriceSource {
  name: string;
  fetchPrice(mint: PublicKey): Promise<number | null>;
}

export class PriceFetcher {
  private sources: PriceSource[] = [];

  constructor() {
    // TODO: Initialize price sources
    // - Jupiter price API
    // - Birdeye API
    // - CoinGecko
    // - On-chain oracles
  }

  /**
   * Get current price for a token
   */
  async getPrice(mint: PublicKey): Promise<number | null> {
    // Try each source until we get a price
    for (const source of this.sources) {
      try {
        const price = await source.fetchPrice(mint);
        if (price !== null) {
          return price;
        }
      } catch (error) {
        console.error(`Error fetching price from ${source.name}:`, error);
      }
    }
    
    return null;
  }

  /**
   * Get prices for multiple tokens
   */
  async getPrices(mints: PublicKey[]): Promise<Map<string, number>> {
    const prices = new Map<string, number>();
    
    await Promise.all(
      mints.map(async (mint) => {
        const price = await this.getPrice(mint);
        if (price !== null) {
          prices.set(mint.toString(), price);
        }
      })
    );
    
    return prices;
  }
}

