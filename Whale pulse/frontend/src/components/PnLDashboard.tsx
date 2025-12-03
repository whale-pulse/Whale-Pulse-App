/**
 * PnL Dashboard Component
 * Displays real-time profit and loss metrics
 */

import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface PnLData {
  timestamp: string;
  totalValue: number;
  totalPnL: number;
  realizedPnL: number;
  unrealizedPnL: number;
}

export default function PnLDashboard() {
  const [pnlData, setPnlData] = useState<PnLData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch real-time PnL data from API
    // const fetchPnL = async () => {
    //   const response = await fetch('/api/v1/wallet/:address/pnl/realtime');
    //   const data = await response.json();
    //   setPnlData(data);
    //   setLoading(false);
    // };
    // fetchPnL();
    
    // Placeholder data
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="text-white">Loading PnL data...</div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white mb-4">Profit & Loss Overview</h2>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-700/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Total Value</p>
          <p className="text-2xl font-bold text-white">$0.00</p>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Total PnL</p>
          <p className="text-2xl font-bold text-white">$0.00</p>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Realized PnL</p>
          <p className="text-2xl font-bold text-green-400">$0.00</p>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Unrealized PnL</p>
          <p className="text-2xl font-bold text-yellow-400">$0.00</p>
        </div>
      </div>

      {/* PnL Chart */}
      <div className="bg-slate-700/30 rounded-lg p-4">
        <h3 className="text-xl font-semibold text-white mb-4">PnL Over Time</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={pnlData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="timestamp" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
            <Legend />
            <Line type="monotone" dataKey="totalPnL" stroke="#a855f7" strokeWidth={2} />
            <Line type="monotone" dataKey="realizedPnL" stroke="#10b981" strokeWidth={2} />
            <Line type="monotone" dataKey="unrealizedPnL" stroke="#f59e0b" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="text-slate-400 text-sm italic">
        * Framework only - API integration pending
      </p>
    </div>
  );
}

