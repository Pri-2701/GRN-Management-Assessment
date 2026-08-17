import { useState } from 'react';

export const BrefBanner = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const steps = [
    { num: '1', title: 'Select GRN Type', desc: 'Choose GRN with Shipment ID or without Shipment ID.' },
    { num: '2', title: 'Select Warehouse & Inward Location', desc: 'Assign warehouse, zone, and inward location.' },
    { num: '3', title: 'Verify PO, Shipment & Product', desc: 'Validate PO, shipment, SKU, quantity, and vendor details.' },
    { num: '4', title: 'Verify Box Packing & Labels', desc: 'Check box count, barcode, labels, batch, and serial details.' },
    { num: '5', title: 'Allocate Rack & Storage', desc: 'Assign rack, shelf, bin, or storage location.' },
    { num: '6', title: 'Save GRN & Move to Inventory', desc: 'Create GRN and move stock into inventory.' }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-xs rounded-2xl border border-indigo-100 shadow-2xs overflow-hidden mb-4">
      {/* Header Bar */}
      <div
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="px-4 py-2.5 bg-linear-to-r from-purple-50 via-indigo-50/40 to-white border-b border-indigo-100 flex items-center justify-between cursor-pointer select-none hover:bg-purple-100/30 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center text-white text-xs shadow-2xs font-bold">
            📋
          </div>
          <span className="text-xs font-black text-indigo-950 uppercase tracking-tight">
            GRN — What We Are Doing Here:
          </span>
        </div>

        <button className="text-indigo-600 hover:text-indigo-900 transition-transform text-xs font-bold">
          {isCollapsed ? 'Show Process ▾' : 'Hide Process ▴'}
        </button>
      </div>

      {/* 6 Step Cards matching Image 1 */}
      {!isCollapsed && (
        <div className="p-3 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-2 bg-purple-50/20">
          {steps.map((s) => (
            <div
              key={s.num}
              className="bg-white p-2.5 rounded-xl border border-indigo-100 shadow-2xs flex flex-col justify-between hover:border-indigo-300 transition-colors"
            >
              <div className="flex items-start gap-2 mb-1">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-black text-[10px] flex items-center justify-center flex-shrink-0">
                  {s.num}
                </span>
                <div className="text-[11px] font-extrabold text-indigo-950 leading-tight">
                  {s.title}
                </div>
              </div>
              <div className="text-[10px] text-slate-500 leading-snug mt-1">{s.desc}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
