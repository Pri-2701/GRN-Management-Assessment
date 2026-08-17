import { useState } from 'react';
import { useGRN } from '../../context/GRNContext';

export const GRNModal = () => {
  const {
    isCreateModalOpen,
    modalStep,
    setModalStep,
    selectedMainScenario,
    handleCloseCreateModal,
    handleSelectMainScenario,
    handleSelectSubScenario,
    shipments,
    selectedShipment,
    setSelectedShipment,
    handleStartGRNFromShipment
  } = useGRN();

  const [modalSearch, setModalSearch] = useState('');

  if (!isCreateModalOpen) return null;

  const filteredShipments = shipments.filter((s) => {
    const q = modalSearch.toLowerCase();
    return (
      s.id.toLowerCase().includes(q) ||
      s.buyer.toLowerCase().includes(q) ||
      s.consignee.toLowerCase().includes(q) ||
      s.poNo.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 anim-fadeIn">
      <div className="bg-white w-[880px] max-w-full rounded-2xl shadow-2xl overflow-hidden border border-cyan-200 flex flex-col anim-modal">
        {/* Modal Header Banner (Teal Gradient - Images 2, 3, 4) */}
        <div className="bg-linear-to-r from-teal-900 via-cyan-900 to-slate-900 text-white p-5 flex items-start justify-between flex-shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-300 font-black text-xs flex items-center justify-center border border-cyan-400/30">
                📦
              </span>
              <h2 className="text-lg font-extrabold tracking-tight">Add GRN — Select Inward Scenario</h2>
            </div>
            <p className="text-xs text-cyan-200/80 mt-1 max-w-2xl">
              Choose how you want to create the GRN — against a Shipment ID or for direct/extra inventory stock.
            </p>
          </div>

          <button
            onClick={handleCloseCreateModal}
            className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-lg flex items-center justify-center transition-colors"
          >
            ×
          </button>
        </div>

        {/* STEP 1: Main Scenario Selection (Image 2) */}
        {modalStep === 1 && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Card 1: With Shipment ID */}
              <div
                onClick={() => handleSelectMainScenario('with_shipment')}
                className="p-6 rounded-2xl border-2 border-cyan-100 bg-linear-to-b from-cyan-50/40 to-white hover:border-cyan-500 hover:shadow-xl cursor-pointer transition-all group flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-cyan-600 text-white flex items-center justify-center font-black text-lg mb-3 shadow-md group-hover:scale-105 transition-transform">
                    🚛
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">With Shipment ID</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Use when shipment ID, dispatch details, and PI/VTI references are available.
                  </p>
                </div>
                <div className="pt-3 border-t border-cyan-100 flex items-center justify-between text-xs font-bold text-cyan-700">
                  <span>• Shipment + VTI Scenarios</span>
                  <span>Select →</span>
                </div>
              </div>

              {/* Card 2: Without Shipment ID */}
              <div
                onClick={() => handleSelectMainScenario('without_shipment')}
                className="p-6 rounded-2xl border-2 border-cyan-100 bg-linear-to-b from-cyan-50/40 to-white hover:border-cyan-500 hover:shadow-xl cursor-pointer transition-all group flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-black text-lg mb-3 shadow-md group-hover:scale-105 transition-transform">
                    📦
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">Without Shipment ID</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Use when GRN is created directly against PO or VTI without shipment ID.
                  </p>
                </div>
                <div className="pt-3 border-t border-teal-100 flex items-center justify-between text-xs font-bold text-teal-700">
                  <span>• Direct PO / Direct VTI Scenarios</span>
                  <span>Select →</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Sub-Scenario Selection (Image 3) */}
        {modalStep === 2 && (
          <div className="p-6 space-y-5">
            {/* Top Bar with Selected Main Scenario */}
            <div className="p-3 bg-cyan-50 rounded-xl border border-cyan-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-600"></span>
                <span className="text-xs font-extrabold uppercase text-cyan-900 tracking-wider">
                  SELECTED MAIN SCENARIO: <strong>{selectedMainScenario === 'with_shipment' ? 'WITH SHIPMENT ID' : 'WITHOUT SHIPMENT ID'}</strong>
                </span>
              </div>
              <button
                onClick={() => setModalStep(1)}
                className="text-xs text-cyan-700 hover:text-cyan-900 font-bold px-3 py-1 bg-white border border-cyan-300 rounded-lg shadow-2xs"
              >
                ‹ Back to Scenarios
              </button>
            </div>

            {/* Sub-Scenario Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selectedMainScenario === 'with_shipment' ? (
                <>
                  {/* Scenario 1: WITH SHIPMENT ID + PO + VTI + PI */}
                  <div className="p-5 rounded-2xl border-2 border-cyan-200 bg-white hover:border-cyan-600 hover:shadow-lg transition-all flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[9.5px] font-extrabold uppercase px-2 py-0.5 rounded bg-cyan-100 text-cyan-800 font-mono-code">
                        SCENARIO 1
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900 mt-2">With PO + VTI + PI (3-Way Match)</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Use when Shipment ID, PI, PO, and VTI references are all available.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1 text-[10px] font-bold">
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">✓ Shipment</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">✓ PO</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">✓ VTI</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">✓ PI</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectSubScenario('po_vti')}
                      className="w-full py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      Continue to Select Shipment ›
                    </button>
                  </div>

                  {/* Scenario 2: WITH SHIPMENT ID + VTI + PI */}
                  <div className="p-5 rounded-2xl border-2 border-cyan-200 bg-white hover:border-cyan-600 hover:shadow-lg transition-all flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[9.5px] font-extrabold uppercase px-2 py-0.5 rounded bg-cyan-100 text-cyan-800 font-mono-code">
                        SCENARIO 2
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900 mt-2">With VTI + PI (Direct VTI Match — No PO)</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Use when GRN is created against Shipment ID, VTI, and PI without PO creation.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1 text-[10px] font-bold">
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">✓ Shipment</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-400 border">× No PO</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">✓ VTI</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">✓ PI</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectSubScenario('direct_vti')}
                      className="w-full py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      Continue to Select Shipment ›
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* Scenario 3: WITHOUT SHIPMENT ID + PO + VTI */}
                  <div className="p-5 rounded-2xl border-2 border-cyan-200 bg-white hover:border-cyan-600 hover:shadow-lg transition-all flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[9.5px] font-extrabold uppercase px-2 py-0.5 rounded bg-teal-100 text-teal-800 font-mono-code">
                        SCENARIO 3
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900 mt-2">With PO + VTI (Direct PO without Shipment)</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Use when PO and VTI are available, but no Shipment ID or PI exists.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1 text-[10px] font-bold">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-400 border">× No Shipment</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">✓ PO</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">✓ VTI</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-400 border">× No PI</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectSubScenario('without_shipment_po')}
                      className="w-full py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      Start GRN Directly ›
                    </button>
                  </div>

                  {/* Scenario 4: WITHOUT SHIPMENT ID + VTI ONLY */}
                  <div className="p-5 rounded-2xl border-2 border-cyan-200 bg-white hover:border-cyan-600 hover:shadow-lg transition-all flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[9.5px] font-extrabold uppercase px-2 py-0.5 rounded bg-teal-100 text-teal-800 font-mono-code">
                        SCENARIO 4
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900 mt-2">With VTI Only (Direct VTI without Shipment)</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Use when GRN is created purely against VTI with no Shipment, PO, or PI.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1 text-[10px] font-bold">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-400 border">× No Shipment</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-400 border">× No PO</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">✓ VTI Only</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-400 border">× No PI</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectSubScenario('without_shipment_vti')}
                      className="w-full py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      Start GRN Directly ›
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: Select Shipment Grid (Image 4) */}
        {modalStep === 3 && (
          <div className="p-6 space-y-4">
            {/* Search & Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Select Shipment <span className="text-xs text-cyan-700 font-mono-code">({filteredShipments.length} available)</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Select a shipment to initialize Goods Receipt Note (GRN)
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  placeholder="Search by Shipment ID..."
                  value={modalSearch}
                  onChange={(e) => setModalSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:border-cyan-500 outline-none"
                />
                <span className="absolute left-2.5 top-2 text-slate-400 text-xs">🔍</span>
              </div>
            </div>

            {/* Shipment Cards Grid (Image 4) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-1">
              {filteredShipments.map((s) => {
                const isSelected = selectedShipment?.id === s.id;
                return (
                  <div
                    key={s.id}
                    onClick={() => setSelectedShipment(s)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-cyan-600 bg-cyan-50/50 shadow-md ring-2 ring-cyan-500/20'
                        : 'border-slate-200 bg-white hover:border-cyan-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-code font-bold text-xs text-cyan-800">{s.id}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{s.date}</span>
                    </div>

                    <div className="text-xs font-bold text-slate-900 mt-2 truncate">{s.buyer}</div>

                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10.5px]">
                      <span className="text-slate-500">
                        PI: <strong className="text-slate-700">{s.poNo}</strong>
                      </span>
                      <span className="text-cyan-700 font-bold">{s.vtis?.length || 3} VTI Invoices</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => setModalStep(2)}
                className="px-4 py-2 border border-slate-200 bg-white text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-50"
              >
                ‹ Back to Sub-Scenarios
              </button>

              <button
                onClick={handleStartGRNFromShipment}
                className="px-6 py-2.5 bg-cyan-700 hover:bg-cyan-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
              >
                <span>Start GRN</span>
                <span>›</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
