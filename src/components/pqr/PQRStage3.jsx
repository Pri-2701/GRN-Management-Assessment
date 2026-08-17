import { useState } from 'react';

export const PQRStage3 = ({ onNext, onPrev }) => {
  const [boxes, setBoxes] = useState([
    { id: 'BOX-2026-001', product: 'Industrial Steel Pipe 2" x 6m', barcode: '8901234567890', packedQty: 50, condition: 'Perfect', decision: 'Pass', remarks: 'Sealed box, zero exterior damage' },
    { id: 'BOX-2026-002', product: 'Industrial Steel Pipe 2" x 6m', barcode: '8901234567891', packedQty: 50, condition: 'Perfect', decision: 'Pass', remarks: 'Sealed box, verified count' },
    { id: 'BOX-2026-003', product: 'Precision Bearing NSK 6205', barcode: '8901234567892', packedQty: 200, condition: 'Minor', decision: 'Hold', remarks: 'Outer corner slight dent, physical count verified' }
  ]);

  const handleDecisionChange = (idx, decision) => {
    const updated = [...boxes];
    updated[idx].decision = decision;
    setBoxes(updated);
  };

  const handleConditionChange = (idx, condition) => {
    const updated = [...boxes];
    updated[idx].condition = condition;
    setBoxes(updated);
  };

  return (
    <div className="space-y-4">
      <div className="bg-cyan-50 p-4 rounded-xl border border-cyan-200">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-cyan-900 mb-1">Stage 3 — Physical Box & Item Quality Inspection</h3>
        <p className="text-xs text-slate-600">Inspect physical box conditions (Perfect, Minor, Major, Severe), perform barcode sticker verification, and pass/hold box items.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold uppercase text-slate-600 tracking-wider">
              <th className="p-3">Box ID & Barcode</th>
              <th className="p-3">Assigned Product</th>
              <th className="p-3 text-center">Packed Qty</th>
              <th className="p-3">Physical Condition</th>
              <th className="p-3 text-center">PQR Decision</th>
              <th className="p-3">Inspector Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {boxes.map((b, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="p-3 font-mono-code">
                  <div className="font-bold text-cyan-800">{b.id}</div>
                  <div className="text-[10px] text-slate-500">BC: {b.barcode}</div>
                </td>
                <td className="p-3 font-bold text-slate-800">{b.product}</td>
                <td className="p-3 text-center font-extrabold text-slate-900">{b.packedQty}</td>
                <td className="p-3">
                  <select
                    value={b.condition}
                    onChange={(e) => handleConditionChange(idx, e.target.value)}
                    className="px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold text-xs focus:outline-hidden"
                  >
                    <option value="Perfect">Perfect</option>
                    <option value="Minor">Minor Damage</option>
                    <option value="Major">Major Damage</option>
                    <option value="Severe">Severe Damage</option>
                  </select>
                </td>
                <td className="p-3 text-center">
                  <select
                    value={b.decision}
                    onChange={(e) => handleDecisionChange(idx, e.target.value)}
                    className={`px-2 py-1 rounded-lg font-extrabold text-xs focus:outline-hidden ${
                      b.decision === 'Pass'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : b.decision === 'Hold'
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-rose-100 text-rose-800 border border-rose-300'
                    }`}
                  >
                    <option value="Pass">✓ Pass</option>
                    <option value="Hold">⚠ Hold</option>
                    <option value="Reject">✕ Reject</option>
                  </select>
                </td>
                <td className="p-3 text-slate-500">{b.remarks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between pt-2">
        <button
          onClick={onPrev}
          className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-100 font-bold text-xs rounded-xl text-slate-700 transition-colors"
        >
          ← Back to Stage 2
        </button>
        <button
          onClick={onNext}
          className="px-5 py-2 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
        >
          Proceed to Stage 4: Putaway & Rack Allocation →
        </button>
      </div>
    </div>
  );
};
