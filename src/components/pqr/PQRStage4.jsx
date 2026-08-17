import { useState } from 'react';
import { useGRN } from '../../context/GRNContext';

export const PQRStage4 = ({ onPrev }) => {
  const { racks, setPage, showToast } = useGRN();

  const [subStep, setSubStep] = useState(1); // 1: Pick Box, 2: Select Location, 3: Rack Map, 4: Scan Barcode, 5: Success
  const [selectedBox, setSelectedBox] = useState('BOX-2026-001');
  const [selectedRack, setSelectedRack] = useState(racks[0]?.id || 'RC-001');
  const [selectedShelf, setSelectedShelf] = useState('Shelf 2');
  const [selectedBin, setSelectedBin] = useState('Bin 4');
  const [scannedBoxCode, setScannedBoxCode] = useState('');
  const [scannedLocCode, setScannedLocCode] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const boxes = [
    { id: 'BOX-2026-001', product: 'Industrial Steel Pipe 2" x 6m', barcode: '8901234567890', packedQty: 50 },
    { id: 'BOX-2026-002', product: 'Industrial Steel Pipe 2" x 6m', barcode: '8901234567891', packedQty: 50 },
    { id: 'BOX-2026-003', product: 'Precision Bearing NSK 6205', barcode: '8901234567892', packedQty: 200 }
  ];

  const handleSimulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setScannedBoxCode('8901234567890');
      setScannedLocCode(`${selectedRack}-${selectedShelf.replace(' ', '')}-${selectedBin.replace(' ', '')}`);
      setIsScanning(false);
      showToast('Barcode scan simulated successfully!');
    }, 1200);
  };

  const handleConfirmPutaway = () => {
    showToast(`Putaway completed for ${selectedBox} at ${selectedRack} / ${selectedShelf} / ${selectedBin}!`);
    setSubStep(5);
  };

  return (
    <div className="space-y-4">
      {/* Stage Header */}
      <div className="bg-cyan-50 p-4 rounded-xl border border-cyan-200">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-cyan-900 mb-1">
          Stage 4 — Putaway & Visual Rack Location Allocation
        </h3>
        <p className="text-xs text-slate-600">
          Guided putaway workflow: Select box, pick warehouse rack location from visual map, simulate barcode scan, and confirm putaway into inventory.
        </p>
      </div>

      {/* Sub-step Navigation Pill Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { step: 1, label: '1. Pick Box' },
          { step: 2, label: '2. Select Location' },
          { step: 3, label: '3. Visual Rack Map' },
          { step: 4, label: '4. Barcode Scan' },
          { step: 5, label: '5. Putaway Success' }
        ].map((s) => (
          <button
            key={s.step}
            onClick={() => setSubStep(s.step)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              subStep === s.step
                ? 'bg-cyan-700 text-white shadow-xs'
                : subStep > s.step
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Sub-step 1: Pick Box */}
      {subStep === 1 && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">Select Box for Putaway</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {boxes.map((b) => (
              <div
                key={b.id}
                onClick={() => setSelectedBox(b.id)}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedBox === b.id
                    ? 'border-cyan-600 bg-cyan-50/60 ring-2 ring-cyan-500/20 shadow-md'
                    : 'border-slate-200 hover:border-cyan-300 bg-slate-50'
                }`}
              >
                <div className="font-mono-code font-bold text-xs text-cyan-800">{b.id}</div>
                <div className="text-xs font-bold text-slate-800 mt-1">{b.product}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Barcode: {b.barcode} • Packed: {b.packedQty}</div>
              </div>
            ))}
          </div>
          <div className="flex justify-end pt-2">
            <button
              onClick={() => setSubStep(2)}
              className="px-5 py-2 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              Next: Select Warehouse Location →
            </button>
          </div>
        </div>
      )}

      {/* Sub-step 2: Select Location */}
      {subStep === 2 && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">Target Storage Location</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Target Rack *</label>
              <select
                value={selectedRack}
                onChange={(e) => setSelectedRack(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-hidden"
              >
                {racks.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.id} — {r.name} ({r.temp})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Shelf Level *</label>
              <select
                value={selectedShelf}
                onChange={(e) => setSelectedShelf(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-hidden"
              >
                <option value="Shelf 1">Shelf 1 (Ground Level)</option>
                <option value="Shelf 2">Shelf 2 (Mid Level)</option>
                <option value="Shelf 3">Shelf 3 (Upper Level)</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Bin Location *</label>
              <select
                value={selectedBin}
                onChange={(e) => setSelectedBin(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-hidden"
              >
                <option value="Bin 1">Bin 1</option>
                <option value="Bin 2">Bin 2</option>
                <option value="Bin 3">Bin 3</option>
                <option value="Bin 4">Bin 4</option>
              </select>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setSubStep(1)}
              className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-100 font-bold text-xs rounded-xl text-slate-700 transition-colors"
            >
              ← Back to Box Selection
            </button>
            <button
              onClick={() => setSubStep(3)}
              className="px-5 py-2 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              Next: View Visual Rack Map →
            </button>
          </div>
        </div>
      )}

      {/* Sub-step 3: Visual Rack Map */}
      {subStep === 3 && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">Visual Rack Grid Allocation Map</h4>
          <p className="text-xs text-slate-500">Interactive visual grid representation of rack {selectedRack} shelves & bins.</p>

          <div className="p-4 bg-slate-900 rounded-xl text-white space-y-3">
            <div className="flex items-center justify-between text-xs font-mono-code">
              <span>RACK: <strong className="text-cyan-400">{selectedRack}</strong></span>
              <span>SELECTED: <strong className="text-emerald-400">{selectedShelf} / {selectedBin}</strong></span>
            </div>

            {/* Grid Map */}
            <div className="space-y-2">
              {['Shelf 3', 'Shelf 2', 'Shelf 1'].map((sh) => (
                <div key={sh} className="flex items-center gap-2">
                  <span className="w-16 text-[10px] font-mono-code text-slate-400 uppercase">{sh}</span>
                  <div className="grid grid-cols-4 gap-2 flex-1">
                    {['Bin 1', 'Bin 2', 'Bin 3', 'Bin 4'].map((bn) => {
                      const isSel = selectedShelf === sh && selectedBin === bn;
                      return (
                        <div
                          key={bn}
                          onClick={() => { setSelectedShelf(sh); setSelectedBin(bn); }}
                          className={`p-2 rounded-lg text-center cursor-pointer font-mono-code text-[11px] font-bold border transition-all ${
                            isSel
                              ? 'bg-cyan-500 text-slate-950 border-cyan-300 ring-2 ring-cyan-400'
                              : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                          }`}
                        >
                          {bn} {isSel ? '✓' : ''}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setSubStep(2)}
              className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-100 font-bold text-xs rounded-xl text-slate-700 transition-colors"
            >
              ← Back to Location Dropdowns
            </button>
            <button
              onClick={() => setSubStep(4)}
              className="px-5 py-2 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              Next: Simulate Barcode Scan →
            </button>
          </div>
        </div>
      )}

      {/* Sub-step 4: Barcode Scan Simulation */}
      {subStep === 4 && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">Simulate Handheld Barcode Scan</h4>
          <p className="text-xs text-slate-500">Scan box QR sticker and shelf/bin barcode label to verify putaway match.</p>

          <div className="p-4 bg-cyan-50/60 rounded-xl border border-cyan-200 text-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-700">Target Box: <strong className="text-cyan-800">{selectedBox}</strong></span>
              <span className="font-bold text-slate-700">Target Location: <strong className="text-cyan-800">{selectedRack} / {selectedShelf} / {selectedBin}</strong></span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleSimulateScan}
                disabled={isScanning}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg shadow-xs transition-colors disabled:opacity-50"
              >
                {isScanning ? 'Scanning Barcode...' : '⚡ Simulate Barcode Scan'}
              </button>
              {scannedBoxCode && (
                <span className="text-emerald-700 font-extrabold text-xs">✓ Barcode Scanned & Matched!</span>
              )}
            </div>

            {scannedBoxCode && (
              <div className="p-3 bg-white border border-emerald-300 rounded-lg space-y-1 font-mono-code text-[11px]">
                <div>Scanned Box Code: <strong className="text-emerald-800">{scannedBoxCode}</strong></div>
                <div>Scanned Location Tag: <strong className="text-emerald-800">{scannedLocCode}</strong></div>
              </div>
            )}
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setSubStep(3)}
              className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-100 font-bold text-xs rounded-xl text-slate-700 transition-colors"
            >
              ← Back to Rack Map
            </button>
            <button
              onClick={handleConfirmPutaway}
              disabled={!scannedBoxCode}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              Confirm Putaway Allocation ✓
            </button>
          </div>
        </div>
      )}

      {/* Sub-step 5: Putaway Success State */}
      {subStep === 5 && (
        <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-2xs text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl font-black mx-auto">
            ✓
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Putaway Allocation Completed!</h3>
            <p className="text-xs text-slate-500 mt-1">
              Box <strong className="text-slate-800">{selectedBox}</strong> has been successfully placed into <strong className="text-cyan-800">{selectedRack} / {selectedShelf} / {selectedBin}</strong>.
            </p>
          </div>

          <div className="pt-3 flex items-center justify-center gap-3">
            <button
              onClick={() => setSubStep(1)}
              className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              Putaway Next Box →
            </button>
            <button
              onClick={() => setPage('stock')}
              className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-100 font-bold text-xs rounded-xl text-slate-700 transition-colors"
            >
              View Stock Reflection →
            </button>
          </div>
        </div>
      )}

      {subStep < 5 && (
        <div className="flex justify-between pt-2">
          <button
            onClick={onPrev}
            className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-100 font-bold text-xs rounded-xl text-slate-700 transition-colors"
          >
            ← Back to Stage 3
          </button>
        </div>
      )}
    </div>
  );
};
