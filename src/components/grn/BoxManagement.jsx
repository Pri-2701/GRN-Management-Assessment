
export const BoxManagement = ({ boxes, setBoxes, products }) => {
  const handleAddBox = () => {
    const newBox = {
      boxId: `BOX-2026-00${boxes.length + 1}`,
      barcode: `8901234${Math.floor(100000 + Math.random() * 900000)}`,
      productName: products[0]?.name || 'Industrial Steel Pipe 2" x 6m',
      sku: products[0]?.sku || 'SKU-ST-001',
      packedQty: 10,
      batchNo: `BAT-2026-${Math.floor(10 + Math.random() * 89)}`,
      lotNo: `LOT-${Math.floor(100 + Math.random() * 899)}`,
      serialNo: `SN-${Math.floor(1000 + Math.random() * 8999)}`,
      length: 120,
      width: 30,
      height: 30,
      netWeight: 15,
      grossWeight: 16.5,
      isHazardous: false,
      isRegulated: false,
      isColdChain: false,
      condition: 'Perfect'
    };
    setBoxes([...boxes, newBox]);
  };

  const handleRemoveBox = (index) => {
    if (boxes.length === 1) return;
    setBoxes(boxes.filter((_, i) => i !== index));
  };

  const handleBoxChange = (index, field, value) => {
    const updated = [...boxes];
    updated[index][field] = value;
    setBoxes(updated);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
      {/* Section Header */}
      <div className="px-4 py-3 bg-linear-to-r from-cyan-50 via-white to-cyan-50 border-b border-cyan-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-600"></span>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-cyan-900">
            Box Management, Packing & Volumetric Weight
          </h3>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200">
            {boxes.length} {boxes.length === 1 ? 'Box' : 'Boxes'} Configured
          </span>
        </div>
        <button
          type="button"
          onClick={handleAddBox}
          className="px-3 py-1.5 bg-cyan-700 hover:bg-cyan-800 text-white rounded-lg text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
        >
          <span>+ Add New Box</span>
        </button>
      </div>

      {/* Boxes Cards List */}
      <div className="p-4 space-y-4 bg-slate-50/50">
        {boxes.map((box, idx) => {
          // Automatic Volumetric Weight calculation: (L * W * H) / 5000
          const l = parseFloat(box.length) || 0;
          const w = parseFloat(box.width) || 0;
          const h = parseFloat(box.height) || 0;
          const volWeight = (l > 0 && w > 0 && h > 0) ? ((l * w * h) / 5000).toFixed(2) : '0.00';

          return (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-4">
              {/* Box Barcode Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="font-mono-code font-black text-xs text-cyan-800 bg-cyan-100/70 border border-cyan-200 px-2.5 py-1 rounded-md">
                    {box.boxId}
                  </span>
                  <div className="flex items-center gap-1.5 text-slate-500 font-mono-code text-[11px]">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Barcode: <strong className="text-slate-800">{box.barcode}</strong></span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-400">Condition:</span>
                  <select
                    value={box.condition}
                    onChange={(e) => handleBoxChange(idx, 'condition', e.target.value)}
                    className="px-2 py-1 text-xs font-bold rounded-lg border border-slate-200 bg-slate-50 text-slate-800 focus:outline-hidden"
                  >
                    <option value="Perfect">Perfect</option>
                    <option value="Minor">Minor Damage</option>
                    <option value="Major">Major Damage</option>
                    <option value="Severe">Severe Damage</option>
                  </select>

                  {boxes.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveBox(idx)}
                      className="px-2 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg border border-rose-200 transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              {/* Product Assignment & Quantities */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="sm:col-span-2">
                  <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Assigned Product</label>
                  <select
                    value={box.productName}
                    onChange={(e) => handleBoxChange(idx, 'productName', e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-hidden focus:border-cyan-500"
                  >
                    {products.map((p, pIdx) => (
                      <option key={pIdx} value={p.name}>
                        {p.name} ({p.sku})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Packed Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={box.packedQty}
                    onChange={(e) => handleBoxChange(idx, 'packedQty', e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-900 focus:outline-hidden focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Batch Number</label>
                  <input
                    type="text"
                    value={box.batchNo}
                    onChange={(e) => handleBoxChange(idx, 'batchNo', e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono-code font-bold text-cyan-800 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Dimensions & Volumetric Weight */}
              <div className="p-3 bg-cyan-50/40 rounded-xl border border-cyan-100/80 grid grid-cols-2 sm:grid-cols-6 gap-3">
                <div>
                  <label className="text-[9.5px] font-extrabold uppercase text-cyan-800 block mb-1">Length (cm)</label>
                  <input
                    type="number"
                    value={box.length}
                    onChange={(e) => handleBoxChange(idx, 'length', e.target.value)}
                    className="w-full px-2 py-1 bg-white border border-cyan-200 rounded text-xs font-bold focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="text-[9.5px] font-extrabold uppercase text-cyan-800 block mb-1">Width (cm)</label>
                  <input
                    type="number"
                    value={box.width}
                    onChange={(e) => handleBoxChange(idx, 'width', e.target.value)}
                    className="w-full px-2 py-1 bg-white border border-cyan-200 rounded text-xs font-bold focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="text-[9.5px] font-extrabold uppercase text-cyan-800 block mb-1">Height (cm)</label>
                  <input
                    type="number"
                    value={box.height}
                    onChange={(e) => handleBoxChange(idx, 'height', e.target.value)}
                    className="w-full px-2 py-1 bg-white border border-cyan-200 rounded text-xs font-bold focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="text-[9.5px] font-extrabold uppercase text-cyan-800 block mb-1">Net Wt (kg)</label>
                  <input
                    type="number"
                    value={box.netWeight}
                    onChange={(e) => handleBoxChange(idx, 'netWeight', e.target.value)}
                    className="w-full px-2 py-1 bg-white border border-cyan-200 rounded text-xs font-bold focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="text-[9.5px] font-extrabold uppercase text-cyan-800 block mb-1">Gross Wt (kg)</label>
                  <input
                    type="number"
                    value={box.grossWeight}
                    onChange={(e) => handleBoxChange(idx, 'grossWeight', e.target.value)}
                    className="w-full px-2 py-1 bg-white border border-cyan-200 rounded text-xs font-bold focus:outline-hidden"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1 bg-emerald-50 p-1.5 rounded-lg border border-emerald-200">
                  <label className="text-[9px] font-extrabold uppercase text-emerald-800 block">
                    Vol. Weight (kg) <span className="bg-emerald-200 text-emerald-900 px-1 py-0.2 rounded text-[8px]">AUTO</span>
                  </label>
                  <div className="font-mono-code font-black text-sm text-emerald-900 mt-0.5">
                    {volWeight} <span className="text-[10px] text-emerald-700 font-normal">kg</span>
                  </div>
                </div>
              </div>

              {/* Product Flag Toggles */}
              <div className="flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={box.isHazardous}
                    onChange={(e) => handleBoxChange(idx, 'isHazardous', e.target.checked)}
                    className="w-4 h-4 text-cyan-600 rounded focus:ring-cyan-500"
                  />
                  <span>Hazardous Material</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={box.isColdChain}
                    onChange={(e) => handleBoxChange(idx, 'isColdChain', e.target.checked)}
                    className="w-4 h-4 text-cyan-600 rounded focus:ring-cyan-500"
                  />
                  <span>Cold Chain Required (2-8°C)</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={box.isRegulated}
                    onChange={(e) => handleBoxChange(idx, 'isRegulated', e.target.checked)}
                    className="w-4 h-4 text-cyan-600 rounded focus:ring-cyan-500"
                  />
                  <span>Regulated Item</span>
                </label>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
