/**
 * Wallet Intelligence Tests
 */

import { WalletIntelligence } from '../src/wallet/wallet-intelligence';
import { PublicKey } from '@solana/web3.js';

describe('WalletIntelligence', () => {
  let intelligence: WalletIntelligence;

  beforeEach(() => {
    intelligence = new WalletIntelligence({
      rpcUrl: 'https://api.devnet.solana.com',
    });
  });

  describe('detectRelatedWallets', () => {
    it('should detect related wallets', async () => {
      const wallet = new PublicKey('11111111111111111111111111111111');
      
      const result = await intelligence.detectRelatedWallets(wallet);
      
      expect(result).toBeDefined();
      expect(result.wallets).toContainEqual(wallet);
    });
  });

  // TODO: Add more test cases
});

