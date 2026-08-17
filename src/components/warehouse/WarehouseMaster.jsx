import { useState } from 'react';
import { useGRN } from '../../context/GRNContext';

export const WarehouseMaster = () => {
  const { warehouses, handleAddWarehouse, zones, handleAddZone, page, setPage } = useGRN();

  const [activeTab, setActiveTab] = useState(page === 'zone' ? 'zone' : 'warehouse'); // 'warehouse' | 'zone'
  const [isWhModalOpen, setIsWhModalOpen] = useState(false);
  const [isZoneModalOpen, setIsZoneModalOpen] = useState(false);

  // Form states for Add Warehouse
  const [whName, setWhName] = useState('');
  const [whType, setWhType] = useState('Own Warehouse');
  const [whLocation, setWhLocation] = useState('');

  // Form states for Add Zone
  const [zoneName, setZoneName] = useState('');
  const [zoneWhId, setZoneWhId] = useState(warehouses[0]?.id || 'WH-001');
  const [tempClass, setTempClass] = useState('Ambient');

  const handleSaveWh = (e) => {
    e.preventDefault();
    if (!whName.trim()) return;
    const newWh = {
      id: `WH-00${warehouses.length + 1}`,
      name: whName,
      type: whType,
      location: whLocation || 'Industrial Zone',
      zoneCount: 0,
      status: 'Active'
    };
    handleAddWarehouse(newWh);
    setIsWhModalOpen(false);
    setWhName('');
  };

  const handleSaveZone = (e) => {
    e.preventDefault();
    if (!zoneName.trim()) return;
    const whObj = warehouses.find((w) => w.id === zoneWhId);
    const newZone = {
      id: `ZN-00${zones.length + 1}`,
      name: zoneName,
      whId: zoneWhId,
      whName: whObj?.name || 'Warehouse',
      tempClass,
      rackCount: 0,
      status: 'Active'
    };
    handleAddZone(newZone);
    setIsZoneModalOpen(false);
    setZoneName('');
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-linear-to-r from-cyan-900 via-cyan-800 to-slate-900 rounded-2xl p-5 text-white shadow-md border border-cyan-700/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
            <span className="text-[10px] font-extrabold tracking-widest text-cyan-300 uppercase">Infrastructure Master Setup</span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight mt-0.5">Warehouse & Zone Infrastructure Master</h1>
          <p className="text-xs text-cyan-200/80 mt-1 max-w-xl">
            Register and manage physical warehouse facilities, storage zones, temperature classes, and location hierarchy.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage('rack')}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
          >
            Manage Racks →
          </button>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('warehouse')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'warehouse' ? 'bg-cyan-700 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            Warehouse Facilities ({warehouses.length})
          </button>
          <button
            onClick={() => setActiveTab('zone')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'zone' ? 'bg-cyan-700 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            Storage Zones ({zones.length})
          </button>
        </div>

        {activeTab === 'warehouse' ? (
          <button
            onClick={() => setIsWhModalOpen(true)}
            className="px-3.5 py-1.5 bg-cyan-700 hover:bg-cyan-800 text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
          >
            + Add Warehouse
          </button>
        ) : (
          <button
            onClick={() => setIsZoneModalOpen(true)}
            className="px-3.5 py-1.5 bg-cyan-700 hover:bg-cyan-800 text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
          >
            + Add Storage Zone
          </button>
        )}
      </div>

      {/* Warehouse Facilities List */}
      {activeTab === 'warehouse' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-cyan-50/70 border-b border-cyan-100 text-[10px] font-extrabold uppercase text-cyan-900 tracking-wider">
                <th className="p-3">Warehouse ID</th>
                <th className="p-3">Facility Name</th>
                <th className="p-3">Type</th>
                <th className="p-3">Location / Address</th>
                <th className="p-3 text-center">Zones Count</th>
                <th className="p-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {warehouses.map((wh) => (
                <tr key={wh.id} className="hover:bg-cyan-50/20 transition-colors">
                  <td className="p-3 font-mono-code font-bold text-cyan-800">{wh.id}</td>
                  <td className="p-3 font-bold text-slate-900">{wh.name}</td>
                  <td className="p-3 text-slate-600">{wh.type}</td>
                  <td className="p-3 text-slate-500">{wh.location}</td>
                  <td className="p-3 text-center font-bold text-slate-800">{wh.zoneCount}</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${wh.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
                      {wh.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Storage Zones List */}
      {activeTab === 'zone' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-cyan-50/70 border-b border-cyan-100 text-[10px] font-extrabold uppercase text-cyan-900 tracking-wider">
                <th className="p-3">Zone Code</th>
                <th className="p-3">Zone Name</th>
                <th className="p-3">Parent Warehouse</th>
                <th className="p-3">Temperature Class</th>
                <th className="p-3 text-center">Racks Assigned</th>
                <th className="p-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {zones.map((z) => (
                <tr key={z.id} className="hover:bg-cyan-50/20 transition-colors">
                  <td className="p-3 font-mono-code font-bold text-cyan-800">{z.id}</td>
                  <td className="p-3 font-bold text-slate-900">{z.name}</td>
                  <td className="p-3 text-slate-600">{z.whName}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-cyan-100 text-cyan-800 border border-cyan-200">
                      {z.tempClass}
                    </span>
                  </td>
                  <td className="p-3 text-center font-bold text-slate-800">{z.rackCount}</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${z.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
                      {z.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Warehouse Modal */}
      {isWhModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 anim-fadeIn">
          <form onSubmit={handleSaveWh} className="bg-white w-[500px] max-w-full rounded-2xl shadow-2xl overflow-hidden p-6 border border-cyan-200 space-y-4 anim-modal">
            <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-2">Register New Warehouse Facility</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Facility Name *</label>
                <input
                  type="text"
                  required
                  value={whName}
                  onChange={(e) => setWhName(e.target.value)}
                  placeholder="e.g. Pune Regional Logistics Hub"
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-hidden"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Warehouse Type *</label>
                <select
                  value={whType}
                  onChange={(e) => setWhType(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-hidden"
                >
                  <option value="Own Warehouse">Own Warehouse</option>
                  <option value="Third Party Warehouse">Third Party Warehouse</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Location / Address</label>
                <input
                  type="text"
                  value={whLocation}
                  onChange={(e) => setWhLocation(e.target.value)}
                  placeholder="e.g. Chakan Industrial Area, Pune"
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-semibold text-slate-800 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsWhModalOpen(false)}
                className="px-4 py-2 border border-slate-200 bg-white text-slate-700 font-bold text-xs rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Save Warehouse
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Zone Modal */}
      {isZoneModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 anim-fadeIn">
          <form onSubmit={handleSaveZone} className="bg-white w-[500px] max-w-full rounded-2xl shadow-2xl overflow-hidden p-6 border border-cyan-200 space-y-4 anim-modal">
            <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-2">Create Storage Zone</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Zone Name *</label>
                <input
                  type="text"
                  required
                  value={zoneName}
                  onChange={(e) => setZoneName(e.target.value)}
                  placeholder="e.g. Cold Vault Zone F"
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-hidden"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Parent Warehouse *</label>
                <select
                  value={zoneWhId}
                  onChange={(e) => setZoneWhId(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-hidden"
                >
                  {warehouses.map((w) => (
                    <option key={w.id} value={w.id}>{w.id} — {w.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Temperature Class *</label>
                <select
                  value={tempClass}
                  onChange={(e) => setTempClass(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-hidden"
                >
                  <option value="Ambient">Ambient</option>
                  <option value="Cold Chain">Cold Chain (2-8°C)</option>
                  <option value="Hazardous Controlled">Hazardous Controlled</option>
                  <option value="Room Temperature">Room Temperature</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsZoneModalOpen(false)}
                className="px-4 py-2 border border-slate-200 bg-white text-slate-700 font-bold text-xs rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Save Zone
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
