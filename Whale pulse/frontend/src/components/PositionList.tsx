/**
 * Position List Component
 * Displays all token positions with PnL
 */

export default function PositionList() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white mb-4">Token Positions</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="pb-3 text-slate-400 font-semibold">Token</th>
              <th className="pb-3 text-slate-400 font-semibold">Amount</th>
              <th className="pb-3 text-slate-400 font-semibold">Avg Entry</th>
              <th className="pb-3 text-slate-400 font-semibold">Current Price</th>
              <th className="pb-3 text-slate-400 font-semibold">PnL</th>
              <th className="pb-3 text-slate-400 font-semibold">PnL %</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-800">
              <td colSpan={6} className="py-8 text-center text-slate-500">
                No positions found. Connect wallet to view positions.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-slate-400 text-sm italic">
        * Framework only - Position tracking pending
      </p>
    </div>
  );
}

