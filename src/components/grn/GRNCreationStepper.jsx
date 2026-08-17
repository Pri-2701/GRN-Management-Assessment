import { useState } from 'react';
import { useGRN } from '../../context/GRNContext';

export const GRNCreationStepper = () => {
  const { selectedShipment, selectedMainScenario, selectedSubScenario, handleCancelCreation, handleSaveGRN, warehouses, zones } = useGRN();

  const hasShipment = selectedMainScenario === 'with_shipment';
  const hasPO = selectedSubScenario === 'po_vti' || selectedSubScenario === 'without_shipment_po';
  const hasPI = selectedSubScenario === 'po_vti' || selectedSubScenario === 'direct_vti';

  const shp = selectedShipment || {
    id: 'SHP-001',
    date: '15 Mar 2026',
    buyer: 'TechnoSteel Industries Ltd',
    consignee: 'Gulf Industrial WH LLC',
    poNo: 'PI / 2026-27 / 001',
    vtis: [
      { id: 'VTI/2026-27/001', date: '2024.03.01', amount: '₹82,000', balance: '₹57,000', productsCount: 5, status: 'Active' },
      { id: 'VTI/2026-27/002', date: '2024.03.04', amount: '₹91,500', balance: '₹70,500', productsCount: 3, status: 'Active' },
      { id: 'VTI/2026-27/003', date: '2024.03.07', amount: '₹71,500', balance: '₹51,500', productsCount: 4, status: 'Active' }
    ]
  };

  // Stepper State (Stages 1 to 5)
  const [currentStage, setCurrentStage] = useState(1);

  // Stage 1 State & Storage Selection Modal (Images 6, 7, 8)
  const [activeVTI, setActiveVTI] = useState(shp.vtis[0]);
  const [isStorageModalOpen, setIsStorageModalOpen] = useState(false);
  const [storageModalStep, setStorageModalStep] = useState(1);
  const [selectedStorageType, setSelectedStorageType] = useState('Our Warehouse');
  const [selectedWhObj, setSelectedWhObj] = useState(warehouses[0] || { id: 'WH-001', name: 'Jambhe Warehouse — Pune', location: 'MIDC, Pune • 5 Zones • 24 Racks' });
  const [isStage1Initialized, setIsStage1Initialized] = useState(false);

  // Stage 2 State: Items (Images 9 & 10)
  const [items, setItems] = useState([
    { id: 1, piProduct: 'Heavy Duty Multi-Crop Seed Drill', vtiProduct: 'Multi-Crop Seed Drill HD', hsn: '8432', poQty: 10, totalPO: 10, totalVTI: 10, missing: '-', extra: '-', isVerified: false },
    { id: 2, piProduct: 'Agricultural Cultivator', vtiProduct: 'Agricultural Cultivator', hsn: '8281', poQty: 3, totalPO: 3, totalVTI: 3, missing: '-', extra: '-', isVerified: false },
    { id: 3, piProduct: 'Drip Irrigation Kit 2L/hr', vtiProduct: 'Drip Irrigation Kit', hsn: '8424', poQty: 15, totalPO: 15, totalVTI: 12, missing: '3', extra: '-', isVerified: false },
    { id: 4, piProduct: 'Sprinkler Irrigation System', vtiProduct: 'Sprinkler Irrigation System', hsn: '8424', poQty: 8, totalPO: 8, totalVTI: 10, missing: '-', extra: '+2', isVerified: false },
    { id: 5, piProduct: 'Farm Disc Harrow', vtiProduct: 'Farm Disc Harrow', hsn: '8432', poQty: 4, totalPO: 4, totalVTI: 5, missing: '-', extra: '+1', isVerified: false }
  ]);
  const [itemTab, setItemTab] = useState('vti');

  // Stage 3 State: Box Packaging (Images 11, 12, 13, 14)
  const [selectedScenario, setSelectedScenario] = useState('S2');
  const [activeExpandedProduct, setActiveExpandedProduct] = useState(1);
  const [subBoxCounts, setSubBoxCounts] = useState({ 1: 3, 2: 1, 3: 2, 4: 2, 5: 1 });
  const [activeBoxTab, setActiveBoxTab] = useState(1);
  const [boxDimensions, setBoxDimensions] = useState({
    length: 120,
    width: 30,
    height: 30,
    netWeight: 15.0,
    grossWeight: 16.5,
    isHazardous: false,
    isRegulated: true,
    isColdChain: false,
    condition: 'Perfect'
  });
  const [isStickerModalOpen, setIsStickerModalOpen] = useState(false);
  const [stickerBoxData, setStickerBoxData] = useState(null);

  // Stage 4 State: Putaway & Rack Allocation (Images 15, 16, 17, 18, 19)
  const [selectedPutawayBox, setSelectedPutawayBox] = useState({
    id: 'B-001',
    name: 'Steel Pipes / Heavy Duty Seed Drill',
    qty: 15,
    type: 'Standard Dispatch'
  });
  const [putawaySubStep, setPutawaySubStep] = useState(1); // 1: Box Selected, 2: Rack Suggestion, 3: Scan QR, 4: Loc Scan, 5: Confirmed
  const [selectedSuggestedRack, setSelectedSuggestedRack] = useState('ZN-001 / RC-001 / SH-001');
  const [scannedRackQR, setScannedRackQR] = useState(false);
  const [scannedShelfQR, setScannedShelfQR] = useState(false);
  const [isPutawayConfirmed, setIsPutawayConfirmed] = useState(false);

  // Stage 1 Handlers (Images 6 & 7)
  const handleOpenStorageModal = (vti) => {
    setActiveVTI(vti);
    setStorageModalStep(1);
    setIsStorageModalOpen(true);
  };

  const handleConfirmStorageInit = () => {
    setIsStorageModalOpen(false);
    setIsStage1Initialized(true);
  };

  // Stage 2 Handlers (Images 9 & 10)
  const displayedItems = itemTab === 'vti'
    ? items.filter((it) => [1, 2, 3].includes(it.id))
    : items;

  const handleVerifyItem = (id) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, isVerified: !it.isVerified } : it))
    );
  };

  const handleVerifyAll = () => {
    const displayedIds = displayedItems.map((it) => it.id);
    setItems((prev) =>
      prev.map((it) => (displayedIds.includes(it.id) ? { ...it, isVerified: true } : it))
    );
  };

  const allItemsVerified = displayedItems.length > 0 && displayedItems.every((it) => it.isVerified);

  // Stage 3 Handlers (Images 11, 12, 13, 14)
  const handleApplySubBoxCount = (prodId) => {
    setActiveExpandedProduct(prodId);
    setActiveBoxTab(1);
  };

  const handleOpenBoxStickerModal = (prod, boxIndex) => {
    setStickerBoxData({
      shipmentId: shp.id,
      boxId: `B-00${boxIndex}`,
      productName: prod.piProduct,
      sku: `SKU-100${prod.id}`,
      qty: Math.round(prod.poQty / (subBoxCounts[prod.id] || 1)),
      date: '17 Aug 2026',
      scenario: 'S2 — Split Carton',
      condition: boxDimensions.condition
    });
    setIsStickerModalOpen(true);
  };

  // Stage 4 Putaway Handlers (Images 16, 17, 18, 19)
  const handleSimulateRackScan = () => {
    setScannedRackQR(true);
    if (scannedShelfQR) {
      setPutawaySubStep(5);
      setIsPutawayConfirmed(true);
    }
  };

  const handleSimulateShelfScan = () => {
    setScannedShelfQR(true);
    setPutawaySubStep(5);
    setIsPutawayConfirmed(true);
  };

  const handleFinishGRN = () => {
    const newGRN = {
      grnId: `GRN-00${Math.floor(10 + Math.random() * 89)}`,
      grnDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      shipmentId: shp.id,
      shipmentDate: shp.date,
      oppId: shp.oppId || 'OPP-001',
      piNo: shp.poNo,
      piDate: '08 Mar 2026',
      buyer: shp.buyer,
      consignee: shp.consignee,
      supplier: shp.supplier || 'ABC Suppliers Ltd',
      poNo: 'PO / 2026-27 / 001',
      poDate: '06 Mar 2026',
      poValue: shp.poValue || '₹1,82,000',
      toe: '₹1,820',
      vtiNo: activeVTI.id,
      vtiDate: activeVTI.date,
      hasShipment: true,
      status: 'Completed',
      boxCount: 7,
      warehouse: selectedWhObj.name,
      zone: zones[0]?.name || 'Cold Storage Zone A',
      rack: selectedSuggestedRack
    };

    handleSaveGRN(newGRN);
  };

  return (
    <div className="space-y-4 anim-fadeIn">
      {/* Top Banner Header (Image 5) */}
      <div className="bg-linear-to-r from-teal-900 via-cyan-900 to-slate-900 rounded-2xl p-5 text-white shadow-md border border-cyan-700/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
            <span className="text-[10px] font-extrabold tracking-widest text-cyan-300 uppercase">
              Inward Receipt Workflow
            </span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight mt-0.5">Create GRN</h1>
          <p className="text-xs text-cyan-200/80 mt-1 max-w-xl">
            Goods Receipt Note — verify and record inward inventory against the selected shipment.
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-3 text-[11px] font-bold">
            {hasShipment ? (
              <>
                <span className="bg-cyan-950/80 text-cyan-300 border border-cyan-700/50 px-2.5 py-0.5 rounded-full">
                  SHIPMENT ID: {shp.id}
                </span>
                <span className="bg-cyan-950/80 text-cyan-200 border border-cyan-700/50 px-2.5 py-0.5 rounded-full">
                  DATE: {shp.date}
                </span>
              </>
            ) : (
              <span className="bg-teal-950/80 text-teal-300 border border-teal-700/50 px-2.5 py-0.5 rounded-full">
                MODE: Direct Inventory Receipt (No Shipment ID)
              </span>
            )}
            {hasPO && (
              <span className="bg-cyan-950/80 text-cyan-200 border border-cyan-700/50 px-2.5 py-0.5 rounded-full">
                PO NO: {shp.poNo}
              </span>
            )}
            {hasPI && (
              <span className="bg-cyan-950/80 text-cyan-200 border border-cyan-700/50 px-2.5 py-0.5 rounded-full">
                PI NO: PI / 2026-27 / 001
              </span>
            )}
            <span className="bg-cyan-950/80 text-cyan-200 border border-cyan-700/50 px-2.5 py-0.5 rounded-full">
              BUYER: {shp.buyer}
            </span>
            <span className="bg-cyan-950/80 text-cyan-200 border border-cyan-700/50 px-2.5 py-0.5 rounded-full">
              CONSIGNEE: {shp.consignee}
            </span>
          </div>
        </div>

        <button
          onClick={handleCancelCreation}
          className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-colors"
        >
          Close
        </button>
      </div>

      {/* 5 STAGE STEPPER BAR */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-2xs">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {[
            { stage: 1, pct: isStage1Initialized ? '100%' : '75%', title: 'STAGE 01', subtitle: 'Business References' },
            { stage: 2, pct: allItemsVerified ? '100%' : '40%', title: 'STAGE 02', subtitle: 'Item Match Check' },
            { stage: 3, pct: currentStage >= 3 ? '100%' : '0%', title: 'STAGE 03', subtitle: 'Box Packaging' },
            { stage: 4, pct: isPutawayConfirmed ? '100%' : currentStage >= 4 ? '50%' : '0%', title: 'STAGE 04', subtitle: 'Putaway & Rack' },
            { stage: 5, pct: currentStage === 5 ? '100%' : '0%', title: 'STAGE 05', subtitle: 'GRN Summary' }
          ].map((st) => {
            const isActive = currentStage === st.stage;
            const isDone = currentStage > st.stage || (st.stage === 1 && isStage1Initialized) || (st.stage === 4 && isPutawayConfirmed);
            return (
              <button
                key={st.stage}
                onClick={() => {
                  if (st.stage === 1 || isStage1Initialized) setCurrentStage(st.stage);
                }}
                className={`p-3 rounded-xl text-left border transition-all ${
                  isActive
                    ? 'bg-cyan-700 text-white border-cyan-600 shadow-md ring-2 ring-cyan-500/20'
                    : isDone
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-slate-50 text-slate-500 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-black uppercase opacity-90 mb-1">
                  <span>{st.title}</span>
                  <span className="px-1.5 py-0.2 rounded bg-black/10 font-mono-code">{st.pct}</span>
                </div>
                <div className="text-xs font-extrabold truncate">{st.subtitle}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* STAGE 01: Business References (Images 5 & 8) */}
      {currentStage === 1 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-5">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 text-[10px] font-bold">
            {['1. PO-VTI Mapping', '2. Commercial Verification', '3. Shipment Configuration', '4. Warehouse Assignment', '5. Invoice-Based GRN Setup', '6. Inventory Preparation', '7. Ready for Next Workflow'].map((p, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-900 border border-cyan-200 whitespace-nowrap">{p}</span>
            ))}
          </div>

          <div className="p-4 bg-cyan-50/60 border border-cyan-200 rounded-2xl space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-cyan-950">Your Invoices — Select one to start GRN</h3>
                <p className="text-xs text-cyan-800 mt-0.5">1 Invoice = 1 GRN • Pick any invoice below, assign warehouse, then process it.</p>
              </div>
              <span className="text-[10px] font-extrabold px-3 py-1 bg-cyan-100 text-cyan-900 rounded-full border border-cyan-300">1 Invoice • 3 POs • 6 Invoices • GRN Pending</span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-cyan-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-600"></span>
                <span className="font-bold text-slate-900">PO-2024-001 (2024.02.20)</span>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-bold text-slate-700">
                <span>Value: <strong>₹2,45,000</strong></span>
                <span>Advance: <strong>₹40,000</strong></span>
                <span>Balance: <strong className="text-cyan-700">₹2,05,000</strong></span>
              </div>
            </div>

            <div className="space-y-2">
              {shp.vtis.map((v) => {
                const isSel = activeVTI?.id === v.id;
                return (
                  <div key={v.id} className={`p-3.5 rounded-xl border-2 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white ${isSel && isStage1Initialized ? 'border-emerald-500 bg-emerald-50/40 ring-2 ring-emerald-500/20' : isSel ? 'border-cyan-600 ring-2 ring-cyan-500/20 shadow-xs' : 'border-slate-200 hover:border-cyan-300'}`}>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-code font-bold text-xs text-cyan-800">{v.id}</span>
                        <span className="text-[10px] text-slate-500">({v.date} - {v.productsCount} products)</span>
                        <span className="text-[10px] font-extrabold px-2 py-0.2 rounded-full bg-emerald-100 text-emerald-800">{v.status}</span>
                      </div>
                      <div className="text-xs font-bold text-slate-800 mt-1">Amount: {v.amount} • Balance: {v.balance}</div>
                    </div>
                    <button type="button" onClick={() => handleOpenStorageModal(v)} className={`px-4 py-1.5 rounded-xl text-xs font-extrabold shadow-xs transition-colors ${isSel && isStage1Initialized ? 'bg-emerald-600 text-white' : 'bg-cyan-700 hover:bg-cyan-800 text-white'}`}>
                      {isSel && isStage1Initialized ? '✓ Storage Confirmed' : 'Start GRN ›'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-center pt-3 border-t border-slate-100">
            <button onClick={handleCancelCreation} className="px-4 py-2 border border-slate-200 bg-white font-bold text-xs rounded-xl">‹ Previous</button>
            {isStage1Initialized && (
              <button onClick={() => setCurrentStage(2)} className="px-6 py-2.5 bg-cyan-700 text-white font-black text-xs rounded-xl shadow-md">Continue to Stage 02 ›</button>
            )}
          </div>
        </div>
      )}

      {/* STAGE 02: Item Match Check (Images 9 & 10) */}
      {currentStage === 2 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-5">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 text-[10px] font-bold">
            {['1. Product Match', '2. Quantity Check', '3. Rate Validation', '4. OCR Validation & Auto Detection', '5. Mismatch Detection', '6. Extra Stock Identification'].map((p, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-900 border border-cyan-200 whitespace-nowrap">{p}</span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-cyan-50/50 rounded-xl border border-cyan-100 text-xs">
            <div>
              <h3 className="font-extrabold text-cyan-950">Product • Quantity • Rate Match</h3>
              <p className="text-[11px] text-slate-500">
                {hasPO ? 'Click any row to expand PO & VTI breakup — Click checkmark to verify' : 'Direct VTI Verification — Click checkmark to verify items (No PO Required)'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setItemTab('vti')} className={`px-3 py-1 rounded-lg font-bold text-xs ${itemTab === 'vti' ? 'bg-cyan-700 text-white' : 'bg-white text-slate-700 border'}`}>Current VTI</button>
              <button onClick={() => setItemTab('all')} className={`px-3 py-1 rounded-lg font-bold text-xs ${itemTab === 'all' ? 'bg-cyan-700 text-white' : 'bg-white text-slate-700 border'}`}>All Products</button>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-x-auto text-[11px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold uppercase text-slate-600">
                  <th className="p-3">SR</th>
                  <th className="p-3">PRODUCT (PI)</th>
                  <th className="p-3">PRODUCT (VTI)</th>
                  <th className="p-3 text-center">HSN</th>
                  {hasPO && itemTab === 'all' && <th className="p-3 text-center">QTY (PO)</th>}
                  {hasPO && itemTab === 'all' && <th className="p-3 text-center">TOTAL PO</th>}
                  <th className="p-3 text-center">TOTAL VTI</th>
                  <th className="p-3 text-center">MISSING</th>
                  <th className="p-3 text-center">EXTRA</th>
                  <th className="p-3 text-center">VERIFIED?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {displayedItems.map((it) => (
                  <tr key={it.id} className="hover:bg-cyan-50/20 transition-colors">
                    <td className="p-3 font-bold text-slate-400">{it.id}</td>
                    <td className="p-3 font-bold text-slate-900">{it.piProduct}</td>
                    <td className="p-3 text-slate-700">{it.vtiProduct}</td>
                    <td className="p-3 text-center font-mono-code text-slate-500">{it.hsn}</td>
                    {hasPO && itemTab === 'all' && <td className="p-3 text-center font-bold">{it.poQty}</td>}
                    {hasPO && itemTab === 'all' && <td className="p-3 text-center font-bold">{it.totalPO}</td>}
                    <td className="p-3 text-center font-bold text-cyan-800">{it.totalVTI}</td>
                    <td className="p-3 text-center font-bold text-rose-600">{it.missing}</td>
                    <td className="p-3 text-center font-bold text-emerald-600">{it.extra}</td>
                    <td className="p-3 text-center">
                      <button type="button" onClick={() => handleVerifyItem(it.id)} className={`w-6 h-6 rounded-full flex items-center justify-center mx-auto ${it.isVerified ? 'bg-cyan-600 text-white font-black' : 'bg-slate-200 text-slate-400'}`}>✓</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-between items-center pt-3 border-t border-slate-100">
            <button onClick={() => setCurrentStage(1)} className="px-4 py-2 border border-slate-200 bg-white font-bold text-xs rounded-xl">‹ Previous</button>
            <div className="flex items-center gap-3">
              <button type="button" onClick={handleVerifyAll} className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl">
                Verify All ({displayedItems.filter((it) => it.isVerified).length}/{displayedItems.length})
              </button>
              {allItemsVerified && (
                <button onClick={() => setCurrentStage(3)} className="px-6 py-2.5 bg-cyan-700 text-white font-black text-xs rounded-xl shadow-md">Continue to Stage 03 ›</button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STAGE 03: Box Packaging (Images 11, 12, 13, 14) */}
      {currentStage === 3 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-5">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 text-[10px] font-bold">
            {['1. Choose Box Type', '2. Enter Quantity', '3. Dimensions & Weight', '4. Take Box Photos', '5. Shipment Decision', '6. Mark Product Flags', '7. Print Box Sticker', '8. Open Checklist'].map((p, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-900 border border-cyan-200 whitespace-nowrap">{p}</span>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div onClick={() => setSelectedScenario('S1')} className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedScenario === 'S1' ? 'border-cyan-600 bg-cyan-50/50 ring-2 ring-cyan-500/20' : 'border-slate-200 bg-slate-50'}`}>
              <span className="text-[9px] font-extrabold uppercase bg-cyan-100 text-cyan-800 px-2 py-0.5 rounded font-mono-code">• STANDARD</span>
              <h4 className="text-xs font-extrabold text-slate-900 mt-2">1 Product — 1 Box</h4>
              <p className="text-[10.5px] text-slate-500 mt-1">All units of a single product go into one box. Simplest flow.</p>
            </div>
            <div onClick={() => setSelectedScenario('S2')} className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedScenario === 'S2' ? 'border-cyan-600 bg-cyan-50/50 ring-2 ring-cyan-500/20' : 'border-slate-200 bg-slate-50'}`}>
              <span className="text-[9px] font-extrabold uppercase bg-cyan-100 text-cyan-800 px-2 py-0.5 rounded font-mono-code">• SPLIT CARTON</span>
              <h4 className="text-xs font-extrabold text-slate-900 mt-2">1 Product — Multiple Boxes</h4>
              <p className="text-[10.5px] text-slate-500 mt-1">Same product split across multiple boxes. Each box gets its own label.</p>
            </div>
            <div onClick={() => setSelectedScenario('S3')} className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedScenario === 'S3' ? 'border-cyan-600 bg-cyan-50/50 ring-2 ring-cyan-500/20' : 'border-slate-200 bg-slate-50'}`}>
              <span className="text-[9px] font-extrabold uppercase bg-cyan-100 text-cyan-800 px-2 py-0.5 rounded font-mono-code">• MIXED CARTON</span>
              <h4 className="text-xs font-extrabold text-slate-900 mt-2">Multiple Products — 1 Box</h4>
              <p className="text-[10.5px] text-slate-500 mt-1">Different products packed in one master carton.</p>
            </div>
          </div>

          <div className="p-4 bg-cyan-50/50 rounded-2xl border border-cyan-200 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-extrabold text-cyan-950">VTI Box Generation System</h4>
                <p className="text-[10.5px] text-slate-500">Products — {activeVTI.id} • Create boxes with dimensions & stickers</p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-extrabold">
                <span className="px-2.5 py-1 bg-white border rounded-full text-slate-700">0 Boxed</span>
                <span className="px-2.5 py-1 bg-amber-100 border border-amber-300 rounded-full text-amber-900">7 Pending</span>
                <span className="px-2.5 py-1 bg-cyan-100 border border-cyan-300 rounded-full text-cyan-950">0 Total Boxes</span>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl bg-white overflow-x-auto text-[11px]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold uppercase text-slate-600">
                    <th className="p-3">PRODUCT</th><th className="p-3">CODE</th><th className="p-3 text-center">VTI QTY</th><th className="p-3 text-center">EXTRA</th><th className="p-3 text-center">MODE</th><th className="p-3 text-center">SUB-BOX COUNT</th><th className="p-3 text-center">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {items.map((prod) => {
                    const isExpanded = activeExpandedProduct === prod.id;
                    const boxCount = subBoxCounts[prod.id] || 3;
                    const boxTabs = Array.from({ length: boxCount }, (_, i) => i + 1);

                    return (
                      <tbody key={prod.id} className="divide-y divide-slate-100">
                        <tr className={`hover:bg-cyan-50/20 ${isExpanded ? 'bg-cyan-50/40 font-bold' : ''}`}>
                          <td className="p-3 font-bold text-slate-900">{prod.piProduct}</td>
                          <td className="p-3 font-mono-code text-cyan-800">AGR-SD-00{prod.id}</td>
                          <td className="p-3 text-center font-bold">{prod.poQty}</td>
                          <td className="p-3 text-center text-slate-400">{prod.extra}</td>
                          <td className="p-3 text-center font-bold text-slate-500">Auto</td>
                          <td className="p-3 text-center">
                            <input
                              type="number"
                              min="1"
                              max="10"
                              value={subBoxCounts[prod.id] || 3}
                              onChange={(e) => setSubBoxCounts({ ...subBoxCounts, [prod.id]: Math.max(1, Number(e.target.value)) })}
                              className="w-16 px-2 py-1 border border-slate-300 rounded text-center font-bold"
                            />
                          </td>
                          <td className="p-3 text-center">
                            <button
                              type="button"
                              onClick={() => handleApplySubBoxCount(prod.id)}
                              className={`px-3 py-1 text-white font-extrabold rounded-lg text-[10.5px] shadow-xs transition-colors ${isExpanded ? 'bg-cyan-900 ring-2 ring-cyan-500/20' : 'bg-cyan-700 hover:bg-cyan-800'}`}
                            >
                              {isExpanded ? `✓ ${boxCount} Boxes` : 'Apply'}
                            </button>
                          </td>
                        </tr>

                        {isExpanded && (
                          <tr>
                            <td colSpan="7" className="p-4 bg-slate-900 text-white rounded-xl border border-cyan-600/40">
                              <div className="space-y-4 text-xs anim-fadeIn">
                                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                                  <div className="flex items-center gap-2">
                                    {boxTabs.map((bNum) => (
                                      <button key={bNum} type="button" onClick={() => setActiveBoxTab(bNum)} className={`px-3 py-1.5 rounded-lg font-bold transition-all ${activeBoxTab === bNum ? 'bg-cyan-500 text-slate-950 font-black' : 'bg-slate-800 text-slate-300'}`}>
                                        Box {bNum} ({Math.round(prod.poQty / boxCount)}u)
                                      </button>
                                    ))}
                                  </div>
                                  <button type="button" onClick={() => handleOpenBoxStickerModal(prod, activeBoxTab)} className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg text-xs">🏷️ Box Sticker</button>
                                </div>

                                <div className="flex items-center justify-between text-[11px] font-mono-code text-cyan-300 bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                                  <span>BOX ID: B-00{activeBoxTab}</span><span>SCENARIO: 1 Product — Multiple Boxes</span><span>PRODUCT: {prod.piProduct}</span><span>QUANTITY: {Math.round(prod.poQty / boxCount)} Units</span>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                                  <div><label className="text-[9.5px] font-bold text-slate-400 block mb-1">LENGTH (CM)</label><input type="number" value={boxDimensions.length} onChange={(e) => setBoxDimensions({ ...boxDimensions, length: Number(e.target.value) })} className="w-full px-2.5 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-white font-bold" /></div>
                                  <div><label className="text-[9.5px] font-bold text-slate-400 block mb-1">WIDTH (CM)</label><input type="number" value={boxDimensions.width} onChange={(e) => setBoxDimensions({ ...boxDimensions, width: Number(e.target.value) })} className="w-full px-2.5 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-white font-bold" /></div>
                                  <div><label className="text-[9.5px] font-bold text-slate-400 block mb-1">HEIGHT (CM)</label><input type="number" value={boxDimensions.height} onChange={(e) => setBoxDimensions({ ...boxDimensions, height: Number(e.target.value) })} className="w-full px-2.5 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-white font-bold" /></div>
                                  <div><label className="text-[9.5px] font-bold text-slate-400 block mb-1">NET WEIGHT (KG)</label><input type="number" value={boxDimensions.netWeight} onChange={(e) => setBoxDimensions({ ...boxDimensions, netWeight: Number(e.target.value) })} className="w-full px-2.5 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-white font-bold" /></div>
                                  <div><label className="text-[9.5px] font-bold text-slate-400 block mb-1">GROSS WEIGHT (KG)</label><input type="number" value={boxDimensions.grossWeight} onChange={(e) => setBoxDimensions({ ...boxDimensions, grossWeight: Number(e.target.value) })} className="w-full px-2.5 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-white font-bold" /></div>
                                  <div className="bg-emerald-950 p-2 rounded-lg border border-emerald-700"><label className="text-[9px] font-bold uppercase text-emerald-400 block">VOL. WEIGHT (KG)</label><div className="font-mono-code font-bold text-xs text-emerald-300 mt-0.5">{((boxDimensions.length * boxDimensions.width * boxDimensions.height) / 5000).toFixed(2)} kg</div></div>
                                </div>

                                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-slate-800">
                                  <div className="flex items-center gap-3">
                                    <span className="text-[10px] font-bold text-slate-400">PRODUCT FLAGS:</span>
                                    <label className="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={boxDimensions.isHazardous} onChange={(e) => setBoxDimensions({ ...boxDimensions, isHazardous: e.target.checked })} /><span className="text-amber-400 font-bold text-xs">Hazardous</span></label>
                                    <label className="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={boxDimensions.isRegulated} onChange={(e) => setBoxDimensions({ ...boxDimensions, isRegulated: e.target.checked })} /><span className="text-purple-300 font-bold text-xs">Regulated</span></label>
                                    <label className="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={boxDimensions.isColdChain} onChange={(e) => setBoxDimensions({ ...boxDimensions, isColdChain: e.target.checked })} /><span className="text-cyan-300 font-bold text-xs">Cold Chain</span></label>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-bold text-slate-400">CONDITION:</span>
                                    {['Perfect', 'Minor', 'Major', 'Severe'].map((c) => (
                                      <button key={c} type="button" onClick={() => setBoxDimensions({ ...boxDimensions, condition: c })} className={`px-2.5 py-1 rounded text-[10.5px] font-bold ${boxDimensions.condition === c ? 'bg-emerald-500 text-slate-950 font-black' : 'bg-slate-800 text-slate-300'}`}>{c}</button>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs space-y-1">
              <div className="font-extrabold text-amber-900 text-[10.5px] uppercase">EXTRA STOCK PRODUCTS — RECEIVED BEYOND PO REQUIREMENT</div>
              <div className="flex items-center justify-between text-[11px] text-amber-800">
                <span>(P-004) Sprinkler Irrigation System (+2 extra)</span>
                <button type="button" onClick={() => handleApplySubBoxCount(4)} className="px-3 py-1 bg-amber-700 text-white font-bold rounded-lg text-[10px]">Apply Extra Stock</button>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-3 border-t border-slate-100">
            <button onClick={() => setCurrentStage(2)} className="px-4 py-2 border border-slate-200 bg-white font-bold text-xs rounded-xl">‹ Stage 02</button>
            <button onClick={() => setCurrentStage(4)} className="px-6 py-2.5 bg-cyan-700 text-white font-black text-xs rounded-xl shadow-md">Continue to Stage 04 ›</button>
          </div>
        </div>
      )}

      {/* STAGE 04: Putaway & Rack Allocation (Images 15, 16, 17, 18, 19) */}
      {currentStage === 4 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-5">
          {/* Sub-stepper 4 Pills (Image 15 & 16) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 text-[10px] font-bold">
            {[
              '1. Pick Box',
              '2. Get Rack Suggestion',
              '3. Scan & Confirm Placement',
              '4. Complete Allocation'
            ].map((p, idx) => (
              <span key={idx} className={`px-2.5 py-1 rounded-lg border whitespace-nowrap ${putawaySubStep === idx + 1 ? 'bg-cyan-700 text-white border-cyan-600' : 'bg-cyan-50 text-cyan-900 border-cyan-200'}`}>
                {p}
              </span>
            ))}
          </div>

          {/* 6 Metric Cards (Image 15 & 16) */}
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200"><div className="font-extrabold text-slate-900 text-base">12</div><div className="text-[10px] text-slate-500 font-bold">ALL TYPES</div></div>
            <div className="p-3 bg-cyan-50 rounded-xl border border-cyan-200"><div className="font-extrabold text-cyan-900 text-base">8</div><div className="text-[10px] text-cyan-700 font-bold">SHIPMENT</div></div>
            <div className="p-3 bg-purple-50 rounded-xl border border-purple-200"><div className="font-extrabold text-purple-900 text-base">3</div><div className="text-[10px] text-purple-700 font-bold">INVENTORY</div></div>
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200"><div className="font-extrabold text-amber-900 text-base">1</div><div className="text-[10px] text-amber-700 font-bold">DAMAGED</div></div>
            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200"><div className="font-extrabold text-emerald-900 text-base">24</div><div className="text-[10px] text-emerald-700 font-bold">AVAILABLE</div></div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200"><div className="font-extrabold text-slate-400 text-base">0</div><div className="text-[10px] text-slate-400 font-bold">MISSING</div></div>
          </div>

          {/* 3-Column Putaway Layout (Images 16, 17, 18, 19) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Column 1: Pick a Box (3 cols) */}
            <div className="lg:col-span-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2 text-xs">
              <div className="font-extrabold text-slate-900 uppercase text-[11px] pb-1 border-b border-slate-200">Pick a Box (16 Boxes)</div>
              {['B-001 • Steel Pipes', 'B-002 • Agricultural Cultivator', 'B-003 • Heavy Duty Seed Drill', 'B-004 • Drip Irrigation Kit', 'B-005 • Sprinkler System Pack'].map((b, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedPutawayBox({ id: `B-00${idx + 1}`, name: b, qty: 15, type: 'Standard Dispatch' });
                    setPutawaySubStep(1);
                  }}
                  className={`p-2.5 rounded-lg border cursor-pointer font-bold ${selectedPutawayBox.id === `B-00${idx + 1}` ? 'bg-cyan-700 text-white border-cyan-600 shadow-xs' : 'bg-white text-slate-800 border-slate-200'}`}
                >
                  {b}
                </div>
              ))}
            </div>

            {/* Column 2: 5-Sub-step Placement Panel (6 cols - Images 17, 18, 19) */}
            <div className="lg:col-span-6 bg-cyan-950 text-white p-4 rounded-xl space-y-4 text-xs">
              <div className="font-extrabold uppercase text-cyan-300 text-[11px]">Putaway & Rack Allocation</div>

              {/* 5 Sub-step Indicators */}
              <div className="grid grid-cols-5 gap-1 text-center font-mono-code font-bold text-[9px]">
                <div className={`p-2 rounded ${putawaySubStep >= 1 ? 'bg-cyan-500 text-slate-950 font-black' : 'bg-slate-900 text-cyan-400'}`}>01 BOX</div>
                <div className={`p-2 rounded ${putawaySubStep >= 2 ? 'bg-cyan-500 text-slate-950 font-black' : 'bg-slate-900 text-cyan-400'}`}>02 RACK</div>
                <div className={`p-2 rounded ${putawaySubStep >= 3 ? 'bg-cyan-500 text-slate-950 font-black' : 'bg-slate-900 text-cyan-400'}`}>03 SCAN QR</div>
                <div className={`p-2 rounded ${putawaySubStep >= 4 ? 'bg-cyan-500 text-slate-950 font-black' : 'bg-slate-900 text-cyan-400'}`}>04 LOC SCAN</div>
                <div className={`p-2 rounded ${putawaySubStep === 5 ? 'bg-emerald-500 text-slate-950 font-black' : 'bg-slate-900 text-cyan-400'}`}>05 CONFIRM</div>
              </div>

              {/* Sub-Step 01: Box Selected (Image 17) */}
              {putawaySubStep === 1 && (
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-3">
                  <div className="text-[11px] font-mono-code text-cyan-300">
                    Box Selected: <strong className="text-white">{selectedPutawayBox.id} ({selectedPutawayBox.name})</strong>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300">
                    <div>Quantity: <strong>{selectedPutawayBox.qty} units</strong></div>
                    <div>Destination: <strong>{selectedPutawayBox.type}</strong></div>
                    <div>Category: <strong>Industrial / Metal</strong></div>
                    <div>Inward Date: <strong>15 Mar 2026</strong></div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPutawaySubStep(2)}
                    className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg shadow-xs"
                  >
                    Next: Get Rack Suggestion ›
                  </button>
                </div>
              )}

              {/* Sub-Step 02: System Suggested Locations (Image 18) */}
              {putawaySubStep === 2 && (
                <div className="space-y-3">
                  <div className="text-[11px] font-mono-code text-cyan-300">
                    System Suggested Location — Select best rack placement for this box
                  </div>

                  {/* Best Suggested Location (Green Card - Image 18) */}
                  <div
                    onClick={() => setSelectedSuggestedRack('ZN-001 / RC-001 / SH-001')}
                    className={`p-3.5 rounded-xl border-2 cursor-pointer ${
                      selectedSuggestedRack === 'ZN-001 / RC-001 / SH-001' ? 'border-emerald-400 bg-emerald-950/60' : 'border-slate-800 bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-emerald-300 font-mono-code">ZN-001 • RC-001 • SH-001</span>
                      <span className="px-2 py-0.5 bg-emerald-500 text-slate-950 rounded text-[9.5px] font-black">82% MATCH</span>
                    </div>
                    <div className="text-xs font-bold text-white mt-1">Dry Storage Zone B • Main Pallet Bay A • Pharma Cold Shelf A</div>
                    <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-between">
                      <span>Max Weight: 2,000 kg</span>
                      <span>Temp Class: Ambient</span>
                      <span>11% Occupied</span>
                    </div>
                  </div>

                  {/* Other Available Locations */}
                  <div className="space-y-1.5">
                    {[
                      { code: 'ZN-001 / RC-001 / SH-002', name: 'Dry Storage Zone A • Main Pallet Bay B', match: '82%' },
                      { code: 'ZN-002 / RC-004 / SH-001', name: 'Cold Storage Zone A • Cold Rack 01', match: '78%' }
                    ].map((loc) => (
                      <div
                        key={loc.code}
                        onClick={() => setSelectedSuggestedRack(loc.code)}
                        className={`p-2.5 rounded-lg border text-[11px] cursor-pointer ${
                          selectedSuggestedRack === loc.code ? 'border-cyan-400 bg-cyan-900/60' : 'border-slate-800 bg-slate-900 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold">
                          <span>{loc.code}</span>
                          <span className="text-cyan-400">{loc.match} Match</span>
                        </div>
                        <div className="text-[10px] text-slate-400">{loc.name}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button type="button" onClick={() => setPutawaySubStep(1)} className="px-3 py-1.5 bg-slate-800 text-slate-300 font-bold rounded-lg">‹ Back</button>
                    <button type="button" onClick={() => setPutawaySubStep(3)} className="flex-1 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg shadow-xs">
                      Next: Scan Box QR ›
                    </button>
                  </div>
                </div>
              )}

              {/* Sub-Steps 03 & 04: Scan QR Code & Location Tag (Image 19) */}
              {(putawaySubStep === 3 || putawaySubStep === 4 || putawaySubStep === 5) && (
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-3">
                  <div className="text-[11px] font-mono-code text-cyan-300">
                    Scan Location QR — Scan Rack QR & Shelf QR to confirm placement
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[11px]">
                    <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 space-y-2">
                      <span className="text-[10px] text-slate-400 block font-bold">STEP 1 OF 2</span>
                      <span className="font-bold text-white block">Scan Rack QR Code</span>
                      <button
                        type="button"
                        onClick={handleSimulateRackScan}
                        className={`w-full py-1.5 rounded font-bold text-xs transition-colors ${
                          scannedRackQR ? 'bg-emerald-600 text-white' : 'bg-cyan-600 hover:bg-cyan-500 text-white'
                        }`}
                      >
                        {scannedRackQR ? '✓ Rack Scanned' : '⚡ Simulate Scan'}
                      </button>
                    </div>

                    <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 space-y-2">
                      <span className="text-[10px] text-slate-400 block font-bold">STEP 2 OF 2</span>
                      <span className="font-bold text-white block">Scan Shelf QR Code</span>
                      <button
                        type="button"
                        onClick={handleSimulateShelfScan}
                        className={`w-full py-1.5 rounded font-bold text-xs transition-colors ${
                          scannedShelfQR ? 'bg-emerald-600 text-white' : 'bg-cyan-600 hover:bg-cyan-500 text-white'
                        }`}
                      >
                        {scannedShelfQR ? '✓ Shelf Scanned' : '⚡ Simulate Scan'}
                      </button>
                    </div>
                  </div>

                  {isPutawayConfirmed && (
                    <div className="p-3 bg-emerald-950 border border-emerald-700 rounded-xl text-center text-emerald-300 font-bold text-xs">
                      ✓ Putaway Placement Confirmed to {selectedSuggestedRack}!
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Column 3: Warehouse Map Grid (Image 16, 17, 18, 19) */}
            <div className="lg:col-span-3 bg-slate-900 text-white p-3.5 rounded-xl space-y-2 text-xs font-mono-code">
              <div className="font-bold text-cyan-400 text-[11px] border-b border-slate-800 pb-1">
                Warehouse Map — Gulf Industrial WH
              </div>
              <div className="text-[10px] text-cyan-300 font-bold">ZONE A — GENERAL STORAGE</div>
              <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
                {['A-R1-S1 (Free)', 'A-R1-S2 (Occ)', 'A-R2-S1 (Free)', 'A-R2-S2 (Occ)'].map((loc) => (
                  <div key={loc} className="p-2.5 bg-slate-800 border border-slate-700 rounded text-emerald-400 font-bold cursor-pointer hover:bg-slate-700">
                    {loc}
                  </div>
                ))}
              </div>

              <div className="text-[10px] text-cyan-300 font-bold pt-2">ZONE B — COLD CHAIN</div>
              <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
                {['B-R1-S1', 'B-R1-S2'].map((loc) => (
                  <div key={loc} className="p-2 bg-slate-800 border border-slate-700 rounded text-cyan-300 font-bold">
                    {loc}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-3 border-t border-slate-100">
            <button onClick={() => setCurrentStage(3)} className="px-4 py-2 border border-slate-200 bg-white font-bold text-xs rounded-xl">‹ Stage 03</button>
            <button onClick={() => setCurrentStage(5)} className="px-6 py-2.5 bg-cyan-700 text-white font-black text-xs rounded-xl shadow-md">Continue to Stage 05 ›</button>
          </div>
        </div>
      )}

      {/* STAGE 05: GRN Summary & Completion (Image 20) */}
      {currentStage === 5 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-5">
          {/* Issue Discrepancy Alert Banner (Image 20) */}
          <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-300 text-xs space-y-1">
            <div className="flex items-center justify-between font-extrabold text-amber-950">
              <span className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-[10px] flex items-center justify-center font-black">!</span>
                1 Issue Detected — GRN-001 Can Proceed with Discrepancy Note
              </span>
              <span className="px-2 py-0.5 bg-amber-200 text-amber-900 rounded text-[9.5px]">Non-Critical</span>
            </div>
            <p className="text-amber-800 text-[11px]">
              Stage 02 — Item Match Check: Quantity Shortfall on 1 of 5 SKUs — Click to expand
            </p>
          </div>

          {/* 6 Summary Metric Cards (Image 20) */}
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-500 font-bold uppercase">TOTAL SKUs</div>
              <div className="font-extrabold text-slate-900 text-base mt-0.5">5 SKUs</div>
            </div>
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200">
              <div className="text-[10px] text-amber-800 font-bold uppercase">UNITS RECEIVED</div>
              <div className="font-extrabold text-amber-900 text-base mt-0.5">32 / 35</div>
            </div>
            <div className="p-3 bg-cyan-50 rounded-xl border border-cyan-200">
              <div className="text-[10px] text-cyan-800 font-bold uppercase">TOTAL BOXES</div>
              <div className="font-extrabold text-cyan-900 text-base mt-0.5">7 Boxes</div>
            </div>
            <div className="p-3 bg-purple-50 rounded-xl border border-purple-200">
              <div className="text-[10px] text-purple-800 font-bold uppercase">RACKS ALLOCATED</div>
              <div className="font-extrabold text-purple-900 text-base mt-0.5">1 / 7</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-500 font-bold uppercase">INVOICE VALUE</div>
              <div className="font-extrabold text-slate-900 text-base mt-0.5">₹2,45,000</div>
            </div>
            <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-200">
              <div className="text-[10px] text-indigo-800 font-bold uppercase">VTI AMOUNT</div>
              <div className="font-extrabold text-indigo-900 text-base mt-0.5">₹82,000</div>
            </div>
          </div>

          {/* Business References & Item Breakdown Cards (Image 20) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
            {/* Card 1: Business References */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <div className="font-extrabold text-slate-900 uppercase text-[11px] border-b border-slate-200 pb-1">
                Business References (Stage 01)
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                {hasShipment && <div>Shipment ID: <strong className="font-mono-code">{shp.id}</strong></div>}
                {hasPO && <div>PO Number: <strong className="font-mono-code text-cyan-800">PO-2024-001</strong></div>}
                {hasPO && <div>PO Date: <strong>20 Feb 2024</strong></div>}
                {hasPI && <div>PI Ref: <strong className="font-mono-code">PI / 2026-27 / 001</strong></div>}
                <div>VTI Ref: <strong className="font-mono-code text-cyan-800">{activeVTI.id}</strong></div>
                <div>Supplier: <strong>Global Suppliers Inc</strong></div>
              </div>
            </div>

            {/* Card 2: Item Match Check Summary */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <div className="font-extrabold text-slate-900 uppercase text-[11px] border-b border-slate-200 pb-1">
                Item Match Check Summary (Stage 02)
              </div>
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between font-bold">
                  <span>Heavy Duty Seed Drill</span>
                  <span className="text-emerald-700 font-mono-code">10 / 10 (✓ Match)</span>
                </div>
                <div className="flex items-center justify-between font-bold">
                  <span>Agricultural Cultivator</span>
                  <span className="text-emerald-700 font-mono-code">3 / 3 (✓ Match)</span>
                </div>
                <div className="flex items-center justify-between font-bold text-amber-800">
                  <span>Drip Irrigation Kit</span>
                  <span className="font-mono-code">12 / 15 (Shortfall 3)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Finish Button (Image 20) */}
          <div className="flex justify-between items-center pt-3 border-t border-slate-100">
            <button onClick={() => setCurrentStage(4)} className="px-4 py-2 border border-slate-200 bg-white font-bold text-xs rounded-xl">‹ Previous</button>
            <button onClick={handleFinishGRN} className="px-6 py-2.5 bg-cyan-700 hover:bg-cyan-800 text-white font-black text-xs rounded-xl shadow-lg transition-all flex items-center gap-1.5 cursor-pointer">
              <span>Finish ✓</span>
            </button>
          </div>
        </div>
      )}

      {/* STORAGE SELECTION POPUP MODAL (Images 6 & 7) */}
      {isStorageModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 anim-fadeIn">
          <div className="bg-white w-[600px] max-w-full rounded-2xl shadow-2xl overflow-hidden border border-cyan-200 flex flex-col anim-modal">
            <div className="bg-linear-to-r from-teal-900 to-cyan-900 text-white p-5 flex items-start justify-between">
              <div>
                <h3 className="text-base font-extrabold">Storage Selection</h3>
                <p className="text-xs text-cyan-200 mt-0.5">Choose where this GRN will be stored</p>
              </div>
              <button onClick={() => setIsStorageModalOpen(false)} className="w-7 h-7 rounded-lg bg-white/10 text-white font-bold flex items-center justify-center">×</button>
            </div>

            <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs font-extrabold text-slate-600">
              <span className={storageModalStep === 1 ? 'text-cyan-700 font-black' : ''}>1. Storage Type</span>
              <span>→</span>
              <span className={storageModalStep === 2 ? 'text-cyan-700 font-black' : ''}>2. Select Warehouse</span>
              <span>→</span>
              <span className={storageModalStep === 3 ? 'text-cyan-700 font-black' : ''}>3. Confirm</span>
            </div>

            <div className="p-6 space-y-4 text-xs">
              {storageModalStep === 1 && (
                <div className="space-y-4">
                  <h4 className="font-extrabold text-slate-900">Where will this GRN be stored?</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div onClick={() => setSelectedStorageType('Our Warehouse')} className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedStorageType === 'Our Warehouse' ? 'border-cyan-600 bg-cyan-50/60 ring-2 ring-cyan-500/20' : 'border-slate-200 bg-slate-50'}`}>
                      <div className="font-bold text-slate-900 mb-1">Our Warehouse</div>
                      <p className="text-[11px] text-slate-600">Full GRN flow with Digital Warehouse & live rack tracking.</p>
                    </div>
                    <div onClick={() => setSelectedStorageType('Third Party Warehouse')} className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedStorageType === 'Third Party Warehouse' ? 'border-cyan-600 bg-cyan-50/60 ring-2 ring-cyan-500/20' : 'border-slate-200 bg-slate-50'}`}>
                      <div className="font-bold text-slate-900 mb-1">Third Party Warehouse</div>
                      <p className="text-[11px] text-slate-600">External logistics partner (3PL). Summary-only view.</p>
                    </div>
                  </div>
                </div>
              )}

              {storageModalStep === 2 && (
                <div className="space-y-4">
                  <h4 className="font-extrabold text-slate-900">Select Warehouse</h4>
                  <div className="space-y-2">
                    {[
                      { id: 'WH-001', name: 'Jambhe Warehouse — Pune', location: 'MIDC, Pune • 5 Zones • 24 Racks', status: 'Active' },
                      { id: 'WH-002', name: 'Mumbai Central Warehouse', location: 'Andheri East • 4 Zones • 18 Racks', status: 'Active' },
                      { id: 'WH-003', name: 'Delhi NCR Warehouse', location: 'Noida Sector 63 • 3 Zones • 12 Racks', status: 'Maintenance' }
                    ].map((w) => (
                      <div key={w.id} onClick={() => setSelectedWhObj(w)} className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${selectedWhObj.name === w.name ? 'border-cyan-600 bg-cyan-50/60 ring-2 ring-cyan-500/20' : 'border-slate-200 bg-slate-50'}`}>
                        <div><div className="font-bold text-slate-900">{w.name}</div><div className="text-[10.5px] text-slate-500">{w.location}</div></div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${w.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{w.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {storageModalStep === 3 && (
                <div className="space-y-4 text-center py-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xl font-black mx-auto">✓</div>
                  <h4 className="font-extrabold text-slate-900 text-base">Ready to Initialize GRN</h4>
                  <p className="text-slate-600 text-xs">Storage type: <strong>{selectedStorageType}</strong><br />Target facility: <strong>{selectedWhObj.name}</strong></p>
                </div>
              )}
            </div>

            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <button type="button" onClick={() => setIsStorageModalOpen(false)} className="px-4 py-2 border border-slate-200 bg-white text-slate-700 font-bold text-xs rounded-xl">Cancel</button>
              <div className="flex items-center gap-2">
                {storageModalStep > 1 && <button type="button" onClick={() => setStorageModalStep((prev) => prev - 1)} className="px-4 py-2 border border-slate-200 bg-white text-slate-700 font-bold text-xs rounded-xl">‹ Back</button>}
                {storageModalStep < 3 ? (
                  <button type="button" onClick={() => setStorageModalStep((prev) => prev + 1)} className="px-5 py-2 bg-cyan-700 text-white font-bold text-xs rounded-xl shadow-xs">Next ›</button>
                ) : (
                  <button type="button" onClick={handleConfirmStorageInit} className="px-5 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md">Confirm & Initialize GRN ✓</button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BOX STICKER & SCANNER POPUP MODAL (Image 14) */}
      {isStickerModalOpen && stickerBoxData && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 anim-fadeIn">
          <div className="bg-white w-[480px] max-w-full rounded-2xl shadow-2xl overflow-hidden border border-cyan-200 flex flex-col anim-modal">
            <div className="bg-linear-to-r from-teal-900 to-cyan-900 text-white p-4 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-extrabold">Box Sticker & Scanner</h3>
                <p className="text-[11px] text-cyan-200">{stickerBoxData.boxId} • Single • Verified</p>
              </div>
              <button onClick={() => setIsStickerModalOpen(false)} className="w-7 h-7 rounded-lg bg-white/10 text-white font-bold flex items-center justify-center">×</button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between font-mono-code font-bold text-cyan-800 text-[11px]">
                  <span>SHIPMENT ID: {stickerBoxData.shipmentId}</span>
                  <span>BOX ID: {stickerBoxData.boxId}</span>
                </div>

                <div className="font-extrabold text-slate-900 text-sm">{stickerBoxData.productName}</div>

                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <span className="px-2 py-0.5 bg-cyan-100 text-cyan-800 rounded font-mono-code">P-001</span>
                  <span className="px-2 py-0.5 bg-purple-100 text-purple-800 rounded font-mono-code">Single Box</span>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-mono-code">✓ Perfect</span>
                </div>

                <div className="p-4 bg-white border border-slate-300 rounded-xl text-center space-y-2">
                  <div className="w-24 h-24 bg-slate-900 text-white flex items-center justify-center font-mono-code font-bold text-xs mx-auto rounded-lg">
                    [ QR CODE ]
                  </div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">SCAN TO VERIFY</div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono-code">
                  <div>SKU: <strong>{stickerBoxData.sku}</strong></div>
                  <div>QUANTITY: <strong>{stickerBoxData.qty} Units</strong></div>
                  <div>DATE: <strong>{stickerBoxData.date}</strong></div>
                  <div>SCENARIO: <strong>{stickerBoxData.scenario}</strong></div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2 text-xs">
              <button type="button" className="px-4 py-2 border border-slate-200 bg-white font-bold rounded-xl">Download PDF</button>
              <button type="button" onClick={() => setIsStickerModalOpen(false)} className="px-5 py-2 bg-cyan-700 text-white font-bold rounded-xl shadow-xs">Print Label ✓</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
