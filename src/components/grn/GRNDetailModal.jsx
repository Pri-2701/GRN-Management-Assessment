import { useGRN } from '../../context/GRNContext';

export const GRNDetailModal = () => {
  const { isDetailModalOpen, selectedGRNForView, handleCloseDetailModal } = useGRN();

  if (!isDetailModalOpen || !selectedGRNForView) return null;

  const g = selectedGRNForView;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 anim-fadeIn">
      <div className="bg-white w-[750px] max-w-full max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-cyan-200/50 anim-modal">
        {/* Header */}
        <div className="px-6 py-4 bg-linear-to-r from-cyan-700 via-cyan-800 to-cyan-900 text-white flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-white font-mono-code font-bold text-xs">
              GRN
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono-code font-extrabold text-sm">{g.id}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 text-white">
                  {g.scenario}
                </span>
              </div>
              <p className="text-[11px] text-cyan-200 mt-0.5">Created on {g.date} • Status: {g.status}</p>
            </div>
          </div>
          <button
            onClick={handleCloseDetailModal}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-lg font-bold transition-colors"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5 text-xs text-slate-700">
          {/* Reference Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-slate-50 border border-slate-200/80 rounded-xl">
            <div>
              <div className="text-[10px] font-bold text-cyan-700 uppercase tracking-wider">PO Number</div>
              <div className="font-mono-code font-bold text-slate-800 text-xs mt-0.5">{g.poNo}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-cyan-700 uppercase tracking-wider">Shipment ID</div>
              <div className="font-mono-code font-bold text-slate-800 text-xs mt-0.5">{g.shipmentId}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-cyan-700 uppercase tracking-wider">VTI Invoice</div>
              <div className="font-mono-code font-bold text-slate-800 text-xs mt-0.5">{g.vtiInvoice || 'N/A'}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-cyan-700 uppercase tracking-wider">Supplier</div>
              <div className="font-bold text-slate-800 text-xs mt-0.5">{g.supplier}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-cyan-700 uppercase tracking-wider">Warehouse</div>
              <div className="font-bold text-slate-800 text-xs mt-0.5">{g.warehouse}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-cyan-700 uppercase tracking-wider">Storage Type</div>
              <div className="font-bold text-slate-800 text-xs mt-0.5">{g.storageType}</div>
            </div>
          </div>

          {/* Items Breakdown Table */}
          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-800 mb-2">
              Item Verification Breakdown ({g.items?.length || 0} Products)
            </h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-cyan-50/70 border-b border-slate-200 text-[10px] font-extrabold uppercase text-cyan-900 tracking-wider">
                    <th className="p-2.5">SR</th>
                    <th className="p-2.5">Product Name & SKU</th>
                    <th className="p-2.5 text-center">PO Qty</th>
                    <th className="p-2.5 text-center">Received Qty</th>
                    <th className="p-2.5 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {g.items?.map((item) => (
                    <tr key={item.sr} className="hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-500">{item.sr}</td>
                      <td className="p-2.5">
                        <div className="font-bold text-slate-800">{item.name}</div>
                        <div className="font-mono-code text-[10px] text-cyan-700">{item.sku}</div>
                      </td>
                      <td className="p-2.5 text-center font-bold">{item.poQty}</td>
                      <td className="p-2.5 text-center font-bold">{item.receivedQty}</td>
                      <td className="p-2.5 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${item.status === 'Match' ? 'bg-emerald-100 text-emerald-700 border border-emerald-300' : 'bg-amber-100 text-amber-700 border border-amber-300'}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end flex-shrink-0">
          <button
            onClick={handleCloseDetailModal}
            className="px-5 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-lg text-xs font-bold transition-colors"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};
