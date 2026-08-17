import { useState } from 'react';
import { useGRN } from '../../context/GRNContext';

export const StockOverview = () => {
  const { stock, setPage } = useGRN();
  const [search, setSearch] = useState('');
  const [selectedStockHistory, setSelectedStockHistory] = useState(null);

  const totalStockUnits = stock.reduce((sum, item) => sum + Number(item.availableQty || 0), 0);
  const totalReserved = stock.reduce((sum, item) => sum + Number(item.reservedQty || 0), 0);
  const availableStock = totalStockUnits - totalReserved;

  const filteredStock = stock.filter((st) => {
    const q = search.toLowerCase();
    return (
      st.productName.toLowerCase().includes(q) ||
      st.sku.toLowerCase().includes(q) ||
      st.warehouse.toLowerCase().includes(q) ||
      st.batchNo.toLowerCase().includes(q) ||
      st.grnRef.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4">
      {/* Top Banner & KPIs */}
      <div className="bg-linear-to-r from-purple-950 via-purple-900 to-slate-900 rounded-2xl p-5 text-white shadow-md border border-purple-700/40">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-pulse"></span>
              <span className="text-[10px] font-extrabold tracking-widest text-purple-300 uppercase">Inventory Command Center</span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight mt-0.5">Stock Reflection & Inventory Overview</h1>
            <p className="text-xs text-purple-200/80 mt-1 max-w-xl">
              Live reflection of inward GRN stock receipts across warehouse zones, racks, shelf bins, and batch allocations.
            </p>
          </div>

          <button
            onClick={() => setPage('grn')}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-colors"
          >
            ← Back to GRN Dashboard
          </button>
        </div>

        {/* Stock KPI Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-purple-700/50">
          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-xl border border-white/15">
            <div className="text-[10px] font-bold uppercase tracking-wider text-purple-200">Total Stock Units</div>
            <div className="text-xl font-black text-white mt-0.5">{totalStockUnits.toLocaleString()}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-xl border border-white/15">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">Available Stock</div>
            <div className="text-xl font-black text-emerald-300 mt-0.5">{availableStock.toLocaleString()}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-xl border border-white/15">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-200">Reserved Units</div>
            <div className="text-xl font-black text-amber-300 mt-0.5">{totalReserved.toLocaleString()}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-xl border border-white/15">
            <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-200">Inward GRN Records</div>
            <div className="text-xl font-black text-cyan-300 mt-0.5">{stock.length}</div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-xs font-bold text-slate-800">
          Showing <span className="text-purple-700">{filteredStock.length}</span> Stock SKU Entries
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search SKU, Product, Warehouse, Batch, GRN..."
          className="w-full sm:w-72 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:outline-hidden focus:border-purple-500"
        />
      </div>

      {/* Stock Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-purple-50/70 border-b border-purple-100 text-[10px] font-extrabold uppercase text-purple-950 tracking-wider">
              <th className="p-3">SKU & Product Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Warehouse & Zone</th>
              <th className="p-3">Rack & Bin Location</th>
              <th className="p-3 text-center">Available Qty</th>
              <th className="p-3">Batch / Lot</th>
              <th className="p-3">Inward Date</th>
              <th className="p-3 font-mono-code">GRN Ref</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {filteredStock.map((st) => (
              <tr key={st.id} className="hover:bg-purple-50/20 transition-colors">
                <td className="p-3">
                  <div className="font-bold text-slate-900">{st.productName}</div>
                  <div className="font-mono-code text-[10px] text-purple-700 font-bold">{st.sku}</div>
                </td>
                <td className="p-3 text-slate-500">{st.category}</td>
                <td className="p-3">
                  <div className="font-bold text-slate-800">{st.warehouse}</div>
                  <div className="text-[10px] text-slate-500">{st.zone}</div>
                </td>
                <td className="p-3 font-mono-code font-bold text-cyan-800">{st.location}</td>
                <td className="p-3 text-center font-black text-emerald-700 text-sm">{st.availableQty}</td>
                <td className="p-3 font-mono-code text-[11px]">
                  <div>B: {st.batchNo}</div>
                  <div className="text-slate-400">L: {st.lotNo}</div>
                </td>
                <td className="p-3 text-slate-500">{st.inwardDate}</td>
                <td className="p-3 font-mono-code font-bold text-cyan-800">{st.grnRef}</td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => setSelectedStockHistory(st)}
                    className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold text-[11px] rounded-md border border-purple-200 transition-colors"
                  >
                    GRN History
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Stock GRN History Modal */}
      {selectedStockHistory && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 anim-fadeIn">
          <div className="bg-white w-[550px] max-w-full rounded-2xl shadow-2xl overflow-hidden p-6 border border-purple-200 space-y-4 anim-modal">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">{selectedStockHistory.productName}</h3>
                <p className="text-xs text-purple-700 font-mono-code mt-0.5">{selectedStockHistory.sku}</p>
              </div>
              <button
                onClick={() => setSelectedStockHistory(null)}
                className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-base flex items-center justify-center"
              >
                ×
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-700">
              <div className="p-3 bg-purple-50 rounded-xl space-y-1">
                <div>GRN Reference: <strong className="font-mono-code text-purple-900">{selectedStockHistory.grnRef}</strong></div>
                <div>Inward Date: <strong>{selectedStockHistory.inwardDate}</strong></div>
                <div>Available Quantity: <strong className="text-emerald-700">{selectedStockHistory.availableQty} units</strong></div>
                <div>Storage Location: <strong className="font-mono-code text-cyan-800">{selectedStockHistory.location}</strong></div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedStockHistory(null)}
                className="px-4 py-2 bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs rounded-xl transition-colors"
              >
                Close Log
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
