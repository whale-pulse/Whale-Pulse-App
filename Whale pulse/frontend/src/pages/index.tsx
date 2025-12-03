/**
 * True Stack Dashboard - Main Page
 */

import { useState } from 'react';
import Head from 'next/head';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import PnLDashboard from '../components/PnLDashboard';
import WalletAnalysis from '../components/WalletAnalysis';
import PositionList from '../components/PositionList';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'overview' | 'positions' | 'analysis'>('overview');

  return (
    <>
      <Head>
        <title>True Stack - The Real PnL Engine of Solana</title>
        <meta name="description" content="Reconstruct your true PnL across all wallets, tokens, and DEXs" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <header className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">🎯 True Stack</h1>
              <p className="text-slate-300">The Real PnL Engine of Solana</p>
            </div>
            <WalletMultiButton />
          </header>

          {/* Tabs */}
          <div className="flex space-x-4 mb-8 border-b border-slate-700">
            {(['overview', 'positions', 'analysis'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-semibold transition-colors ${
                  activeTab === tab
                    ? 'text-purple-400 border-b-2 border-purple-400'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="bg-slate-800/50 rounded-lg p-6 backdrop-blur-sm">
            {activeTab === 'overview' && <PnLDashboard />}
            {activeTab === 'positions' && <PositionList />}
            {activeTab === 'analysis' && <WalletAnalysis />}
          </div>
        </div>
      </main>
    </>
  );
}

