
export const ItemMatchTable = ({ items, onQtyChange, onMismatchReasonChange, isVTI = false }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
      <div className="px-4 py-3 bg-linear-to-r from-cyan-50 via-white to-cyan-50 border-b border-cyan-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-600"></span>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-cyan-900">
            {isVTI ? 'VTI vs PO vs Physical Item Matching' : 'Product Item Verification & Quantity Matching'}
          </h3>
        </div>
        <span className="text-[11px] text-slate-500 font-medium">
          Verify expected quantities against actual inward physical receipt.
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold uppercase text-slate-600 tracking-wider">
              <th className="p-3">SR</th>
              <th className="p-3">Product Name & SKU</th>
              <th className="p-3">HSN Code</th>
              <th className="p-3 text-center">PO Qty</th>
              {isVTI && <th className="p-3 text-center">VTI Qty</th>}
              <th className="p-3 text-center w-36">Received Qty</th>
              <th className="p-3 text-center">Match Status</th>
              <th className="p-3">Mismatch Reason / Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {items.map((item, idx) => {
              const expected = isVTI ? item.vtiQty : item.poQty;
              const isMismatch = Number(item.receivedQty) !== Number(expected);

              return (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3 font-bold text-slate-400">{item.sr || idx + 1}</td>
                  <td className="p-3">
                    <div className="font-bold text-slate-800">{item.name}</div>
                    <div className="font-mono-code text-[10px] text-cyan-700 font-semibold">{item.sku}</div>
                  </td>
                  <td className="p-3 font-mono-code text-[11px] text-slate-500">{item.hsn}</td>
                  <td className="p-3 text-center font-extrabold text-slate-900">{item.poQty}</td>
                  {isVTI && <td className="p-3 text-center font-extrabold text-cyan-800">{item.vtiQty}</td>}
                  <td className="p-3 text-center">
                    <input
                      type="number"
                      min="0"
                      value={item.receivedQty}
                      onChange={(e) => onQtyChange(idx, e.target.value)}
                      className={`w-24 text-center px-2 py-1.5 rounded-lg border font-bold text-xs focus:outline-hidden transition-all ${
                        isMismatch
                          ? 'border-amber-400 bg-amber-50 text-amber-900 focus:border-amber-500'
                          : 'border-slate-300 bg-white text-slate-900 focus:border-cyan-500'
                      }`}
                    />
                  </td>
                  <td className="p-3 text-center">
                    {isMismatch ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-300">
                        ⚠ Mismatch
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                        ✓ Match Verified
                      </span>
                    )}
                  </td>
                  <td className="p-3">
                    {isMismatch ? (
                      <select
                        value={item.mismatchReason || 'Shortage'}
                        onChange={(e) => onMismatchReasonChange(idx, e.target.value)}
                        className="w-full px-2 py-1 bg-amber-50 border border-amber-300 text-amber-900 rounded-lg text-xs font-semibold focus:outline-hidden"
                      >
                        <option value="Shortage">Shortage (-10 PCS)</option>
                        <option value="Excess">Excess Quantity (+)</option>
                        <option value="Damaged">Damaged Physical Goods</option>
                        <option value="Wrong SKU">Wrong SKU Received</option>
                      </select>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-normal">No discrepancies</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
