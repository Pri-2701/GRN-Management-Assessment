
export const PQRStage1 = ({ grn, onNext }) => {
  const g = grn || {
    id: 'GRN-2026-001',
    poNo: 'PO-IGC-0001',
    shipmentId: 'SHP-2026-8801',
    supplier: 'Acme Steel & Components Ltd',
    warehouse: 'Mumbai Central Logistics Hub',
    matchingStatus: 'Match Verified',
    boxCount: 3,
    items: [
      { name: 'Industrial Steel Pipe 2" x 6m', sku: 'SKU-ST-001', poQty: 100, receivedQty: 100 },
      { name: 'Precision Bearing NSK 6205', sku: 'SKU-BR-052', poQty: 200, receivedQty: 200 }
    ]
  };

  return (
    <div className="space-y-4">
      <div className="bg-cyan-50 p-4 rounded-xl border border-cyan-200">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-cyan-900 mb-1">Stage 1 — Overview & Initial Verification</h3>
        <p className="text-xs text-slate-600">Review total shipment overview, quantity match summary, and vendor verification badge.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-white border border-slate-200 rounded-xl text-xs">
        <div>
          <span className="text-[10px] font-bold text-slate-400 block uppercase">GRN Code</span>
          <span className="font-mono-code font-bold text-cyan-800">{g.id}</span>
        </div>
        <div>
          <span className="text-[10px] font-bold text-slate-400 block uppercase">PO Reference</span>
          <span className="font-mono-code font-bold text-slate-800">{g.poNo}</span>
        </div>
        <div>
          <span className="text-[10px] font-bold text-slate-400 block uppercase">Shipment ID</span>
          <span className="font-mono-code font-bold text-slate-800">{g.shipmentId}</span>
        </div>
        <div>
          <span className="text-[10px] font-bold text-slate-400 block uppercase">Supplier</span>
          <span className="font-bold text-slate-800">{g.supplier}</span>
        </div>
      </div>

      {/* Items Preview */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-800">
          Inward Items Summary ({g.items?.length || 0} Products)
        </div>
        <div className="divide-y divide-slate-100 p-2">
          {g.items?.map((it, idx) => (
            <div key={idx} className="p-2.5 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-slate-800">{it.name}</div>
                <div className="font-mono-code text-[10px] text-cyan-700">{it.sku}</div>
              </div>
              <div className="flex items-center gap-3">
                <span>PO: <strong>{it.poQty}</strong></span>
                <span>Rec: <strong>{it.receivedQty}</strong></span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">
                  Verified Match
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          onClick={onNext}
          className="px-5 py-2 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
        >
          Proceed to Stage 2: Document Verification →
        </button>
      </div>
    </div>
  );
};
