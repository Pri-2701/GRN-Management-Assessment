import { useState } from 'react';
import { useGRN } from '../../context/GRNContext';

export const RackManagement = () => {
  const { racks, handleAddRack, warehouses, zones, setPage } = useGRN();

  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'active' | 'inactive'
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewRack, setViewRack] = useState(null);

  // Form State for Add Rack
  const [whType, setWhType] = useState('Own Warehouse');
  const [selectedWhId, setSelectedWhId] = useState(warehouses[0]?.id || 'WH-001');
  const [selectedZoneName, setSelectedZoneName] = useState(zones[0]?.name || 'Cold Storage Zone A');
  const [rackName, setRackName] = useState('');
  const [tempClass, setTempClass] = useState('Ambient');
  const [shelves, setShelves] = useState(4);
  const [weight, setWeight] = useState(2000);
  const [length, setLength] = useState(120);
  const [breadth, setBreadth] = useState(60);
  const [height, setHeight] = useState(200);

  // Additional Toggles
  const [barcodeQR, setBarcodeQR] = useState(true);
  const [hazAllowed, setHazAllowed] = useState(false);
  const [coldChain, setColdChain] = useState(false);
  const [autoAlloc, setAutoAlloc] = useState(true);
  const [status, setStatus] = useState('active');

  // Automatic Volume Calculations
  const shelfVol = (length > 0 && breadth > 0 && height > 0) ? (length * breadth * height) : 0;
  const maxVol = (shelves > 0 && shelfVol > 0) ? (shelves * shelfVol) : 0;

  const filteredRacks = racks.filter((r) => {
    if (activeTab === 'active') return r.status === 'active';
    if (activeTab === 'inactive') return r.status === 'inactive';
    return true;
  });

  const handleSaveRackSubmit = (e) => {
    e.preventDefault();
    if (!rackName.trim()) return;

    const whObj = warehouses.find((w) => w.id === selectedWhId);
    const newRack = {
      id: `RC-0${racks.length + 1}`,
      name: rackName,
      whId: selectedWhId,
      wh: whObj?.name || 'Mumbai Central',
      zone: selectedZoneName,
      type: 'Pallet Rack',
      status,
      temp: tempClass,
      shelves: Number(shelves),
      weight: Number(weight),
      length: Number(length),
      breadth: Number(breadth),
      height: Number(height),
      createdBy: 'Admin User',
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    };

    handleAddRack(newRack);
    setIsAddModalOpen(false);
    setRackName('');
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-linear-to-r from-cyan-900 via-cyan-800 to-slate-900 rounded-2xl p-5 text-white shadow-md border border-cyan-700/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
            <span className="text-[10px] font-extrabold tracking-widest text-cyan-300 uppercase">Rack Location Master</span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight mt-0.5">Rack & Location Management</h1>
          <p className="text-xs text-cyan-200/80 mt-1 max-w-xl">
            Configure warehouse storage racks, shelf levels, weight limits, temperature control, and automatic volume capacity.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage('warehouse')}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-colors"
          >
            ← Warehouse Facilities
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-linear-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-white rounded-xl text-xs font-bold shadow-lg transition-all"
          >
            + Add Rack
          </button>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          {[
            { key: 'all', label: 'All Racks', count: racks.length },
            { key: 'active', label: 'Active', count: racks.filter((r) => r.status === 'active').length },
            { key: 'inactive', label: 'Inactive', count: racks.filter((r) => r.status === 'inactive').length }
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === t.key ? 'bg-cyan-700 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>{t.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${activeTab === t.key ? 'bg-cyan-900 text-white' : 'bg-slate-200 text-slate-700'}`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Racks Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-cyan-50/70 border-b border-cyan-100 text-[10px] font-extrabold uppercase text-cyan-900 tracking-wider">
              <th className="p-3">Rack Code</th>
              <th className="p-3">Rack Name & Type</th>
              <th className="p-3">Warehouse & Zone</th>
              <th className="p-3 text-center">Shelves</th>
              <th className="p-3">Temp Class</th>
              <th className="p-3 text-center">Max Weight</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {filteredRacks.map((r) => (
              <tr key={r.id} className="hover:bg-cyan-50/20 transition-colors">
                <td className="p-3 font-mono-code font-bold text-cyan-800">{r.id}</td>
                <td className="p-3">
                  <div className="font-bold text-slate-900">{r.name}</div>
                  <div className="text-[10px] text-slate-400">{r.type}</div>
                </td>
                <td className="p-3">
                  <div className="font-bold text-slate-800">{r.wh}</div>
                  <div className="text-[10px] text-slate-500">{r.zone}</div>
                </td>
                <td className="p-3 text-center font-bold text-slate-800">{r.shelves} Levels</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-cyan-100 text-cyan-800 border border-cyan-200">
                    {r.temp}
                  </span>
                </td>
                <td className="p-3 text-center font-bold text-slate-900">{r.weight} kg</td>
                <td className="p-3 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${r.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
                    {r.status.toUpperCase()}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => setViewRack(r)}
                    className="px-2.5 py-1 bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-bold text-[11px] rounded-md border border-cyan-200 transition-colors"
                  >
                    View Specs
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Rack Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 anim-fadeIn">
          <form onSubmit={handleSaveRackSubmit} className="bg-white w-[720px] max-w-full max-h-[92vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-cyan-200 anim-modal">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-linear-to-r from-cyan-700 via-cyan-800 to-cyan-900 text-white flex items-center justify-between flex-shrink-0">
              <div>
                <h3 className="text-base font-extrabold">Add Warehouse Rack</h3>
                <p className="text-[11px] text-cyan-200 mt-0.5">Fill in warehouse details and dimension limits to register a new storage rack</p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="w-7 h-7 rounded-lg bg-white/10 text-white font-bold flex items-center justify-center"
              >
                ×
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4 text-xs">
              {/* Section 1: Warehouse Configuration */}
              <div className="space-y-2">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-700 border-b border-slate-100 pb-1">
                  1. Warehouse Configuration
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Warehouse Type *</label>
                    <select
                      value={whType}
                      onChange={(e) => setWhType(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    >
                      <option value="Own Warehouse">Own Warehouse</option>
                      <option value="Third Party Warehouse">Third Party Warehouse</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Warehouse *</label>
                    <select
                      value={selectedWhId}
                      onChange={(e) => setSelectedWhId(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    >
                      {warehouses.map((w) => (
                        <option key={w.id} value={w.id}>{w.id} — {w.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Zone *</label>
                    <select
                      value={selectedZoneName}
                      onChange={(e) => setSelectedZoneName(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    >
                      {zones.map((z) => (
                        <option key={z.id} value={z.name}>{z.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Zone Name</label>
                    <input
                      type="text"
                      readOnly
                      value={selectedZoneName}
                      className="w-full px-2.5 py-1.5 bg-slate-100 border border-slate-200 rounded-lg font-bold text-slate-600"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Rack Info */}
              <div className="space-y-2">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-700 border-b border-slate-100 pb-1">
                  2. Rack Information
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">
                      Rack Code <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1 rounded font-bold">AUTO</span>
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={`RC-0${racks.length + 1}`}
                      className="w-full px-2.5 py-1.5 bg-emerald-50 border border-emerald-300 rounded-lg font-mono-code font-bold text-emerald-800"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Rack Name *</label>
                    <input
                      type="text"
                      required
                      value={rackName}
                      onChange={(e) => setRackName(e.target.value)}
                      placeholder="e.g. Main Pallet Bay A"
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Storage & Capacity */}
              <div className="space-y-2">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-700 border-b border-slate-100 pb-1">
                  3. Storage Configuration & Auto Volumes
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Temp Class</label>
                    <select
                      value={tempClass}
                      onChange={(e) => setTempClass(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    >
                      <option value="Ambient">Ambient</option>
                      <option value="Cold Chain">Cold Chain</option>
                      <option value="Hazardous Controlled">Hazardous Controlled</option>
                      <option value="Room Temperature">Room Temperature</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Shelves / Levels</label>
                    <input
                      type="number"
                      value={shelves}
                      onChange={(e) => setShelves(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Max Weight (kg)</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    />
                  </div>
                  <div className="bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                    <label className="text-[9px] font-bold uppercase text-emerald-800 block">
                      Max Volume <span className="bg-emerald-200 text-emerald-900 px-1 rounded text-[8px]">AUTO</span>
                    </label>
                    <div className="font-mono-code font-bold text-xs text-emerald-900 mt-0.5">
                      {maxVol.toLocaleString()} cm³
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4: Dimensions & Shelf Volume */}
              <div className="space-y-2">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-700 border-b border-slate-100 pb-1">
                  4. Rack Dimensions
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Length (cm)</label>
                    <input
                      type="number"
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Breadth (cm)</label>
                    <input
                      type="number"
                      value={breadth}
                      onChange={(e) => setBreadth(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">Height (cm)</label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    />
                  </div>
                  <div className="bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                    <label className="text-[9px] font-bold uppercase text-emerald-800 block">
                      Shelf Volume <span className="bg-emerald-200 text-emerald-900 px-1 rounded text-[8px]">AUTO</span>
                    </label>
                    <div className="font-mono-code font-bold text-xs text-emerald-900 mt-0.5">
                      {shelfVol.toLocaleString()} cm³
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 5: Additional Configuration Toggles */}
              <div className="space-y-2">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-700 border-b border-slate-100 pb-1">
                  5. Additional Configuration
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={barcodeQR} onChange={(e) => setBarcodeQR(e.target.checked)} />
                    <span className="font-bold text-[11px]">Barcode / QR</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={hazAllowed} onChange={(e) => setHazAllowed(e.target.checked)} />
                    <span className="font-bold text-[11px]">Hazardous</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={coldChain} onChange={(e) => setColdChain(e.target.checked)} />
                    <span className="font-bold text-[11px]">Cold Chain</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={autoAlloc} onChange={(e) => setAutoAlloc(e.target.checked)} />
                    <span className="font-bold text-[11px]">Auto Alloc</span>
                  </label>
                  <div>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="px-2 py-1 bg-slate-50 border border-slate-200 rounded font-bold text-xs"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 border border-slate-200 bg-white text-slate-700 font-bold text-xs rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Save Rack
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Detailed Rack View Modal */}
      {viewRack && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 anim-fadeIn">
          <div className="bg-white w-[660px] max-w-full rounded-2xl shadow-2xl overflow-hidden border border-cyan-200 p-6 space-y-4 anim-modal">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="font-mono-code text-xs font-bold text-cyan-800">{viewRack.id}</div>
                <h3 className="text-base font-extrabold text-slate-900">{viewRack.name}</h3>
              </div>
              <button
                onClick={() => setViewRack(null)}
                className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-base flex items-center justify-center"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl space-y-1.5">
                <div className="text-[10px] font-bold text-cyan-700 uppercase">Warehouse & Zone</div>
                <div>Warehouse: <strong>{viewRack.wh}</strong></div>
                <div>Zone: <strong>{viewRack.zone}</strong></div>
                <div>Temp Class: <strong>{viewRack.temp}</strong></div>
              </div>

              <div className="p-3 bg-cyan-50/50 rounded-xl space-y-1.5">
                <div className="text-[10px] font-bold text-cyan-700 uppercase">Dimensions & Capacity</div>
                <div>Levels: <strong>{viewRack.shelves} Shelves</strong></div>
                <div>Max Weight: <strong>{viewRack.weight} kg</strong></div>
                <div>Shelf Volume: <strong className="font-mono-code text-emerald-800">{viewRack.length * viewRack.breadth * viewRack.height} cm³ (AUTO)</strong></div>
                <div>Max Volume: <strong className="font-mono-code text-emerald-800">{viewRack.shelves * viewRack.length * viewRack.breadth * viewRack.height} cm³ (AUTO)</strong></div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setViewRack(null)}
                className="px-5 py-2 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
