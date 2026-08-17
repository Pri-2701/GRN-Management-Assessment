import { useState } from 'react';

export const PQRStage2 = ({ onNext, onPrev }) => {
  const [docs, setDocs] = useState([
    { name: 'Proforma Invoice.pdf', type: 'PI', ref: 'PI-8801', amt: '₹1,82,000', date: '15 Feb 2026', status: 'Verified' },
    { name: 'Purchase Order.pdf', type: 'PO', ref: 'PO-IGC-0001', amt: '₹4,50,000', date: '15 Feb 2026', status: 'Verified' },
    { name: 'Vendor Tax Invoice.pdf', type: 'VTI', ref: 'VTI-001', amt: '₹1,82,000', date: '16 Feb 2026', status: 'Verified' },
    { name: 'Bill of Lading / Airway Bill.pdf', type: 'BL', ref: 'BL-90412', amt: '—', date: '16 Feb 2026', status: 'Verified' },
    { name: 'Weight & Measurement Certificate.pdf', type: 'WM', ref: 'WM-002', amt: '—', date: '17 Feb 2026', status: 'Pending Review' }
  ]);

  const [docType, setDocType] = useState('Proforma Invoice');

  const handleStatusToggle = (idx) => {
    const updated = [...docs];
    updated[idx].status = updated[idx].status === 'Verified' ? 'Flagged for Review' : 'Verified';
    setDocs(updated);
  };

  const handleAddDocument = () => {
    const newDoc = {
      name: `${docType.replace(/\s+/g, '_')}_${Date.now().toString().slice(-4)}.pdf`,
      type: docType.slice(0, 3).toUpperCase(),
      ref: `REF-${Math.floor(1000 + Math.random() * 9000)}`,
      amt: '—',
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'Verified'
    };
    setDocs([...docs, newDoc]);
  };

  return (
    <div className="space-y-4">
      <div className="bg-cyan-50 p-4 rounded-xl border border-cyan-200">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-cyan-900 mb-1">Stage 2 — Regulatory & Commercial Document Verification</h3>
        <p className="text-xs text-slate-600">Inspect commercial invoices, purchase orders, airway bills, and weight slips. Verify authenticity before box inspection.</p>
      </div>

      {/* Upload Document Control */}
      <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <label className="font-bold text-slate-700 whitespace-nowrap">Upload New Document:</label>
          <select
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-semibold focus:outline-hidden"
          >
            <option value="Proforma Invoice">Proforma Invoice (PI)</option>
            <option value="Bill of Lading">Bill of Lading / Airway Bill (BL)</option>
            <option value="Weight Slip">Weight & Measurement Slip</option>
            <option value="Customs Clearance Certificate">Customs Clearance Certificate</option>
          </select>
        </div>

        <button
          onClick={handleAddDocument}
          className="w-full sm:w-auto px-4 py-1.5 bg-cyan-700 hover:bg-cyan-800 text-white font-bold rounded-lg shadow-xs transition-colors"
        >
          + Upload & Verify Document
        </button>
      </div>

      {/* Documents List Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold uppercase text-slate-600 tracking-wider">
              <th className="p-3">Document Name</th>
              <th className="p-3">Type</th>
              <th className="p-3">Reference No</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Upload Date</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {docs.map((d, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="p-3 font-bold text-slate-800 flex items-center gap-2">
                  <svg className="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span>{d.name}</span>
                </td>
                <td className="p-3 font-mono-code font-bold text-cyan-800">{d.type}</td>
                <td className="p-3 font-mono-code text-slate-600">{d.ref}</td>
                <td className="p-3 font-bold text-emerald-700">{d.amt}</td>
                <td className="p-3 text-slate-500">{d.date}</td>
                <td className="p-3 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${d.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                    {d.status}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => handleStatusToggle(idx)}
                    className="text-[11px] font-bold text-cyan-700 hover:text-cyan-900 underline"
                  >
                    Toggle Status
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between pt-2">
        <button
          onClick={onPrev}
          className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-100 font-bold text-xs rounded-xl text-slate-700 transition-colors"
        >
          ← Back to Stage 1
        </button>
        <button
          onClick={onNext}
          className="px-5 py-2 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
        >
          Proceed to Stage 3: Box Inspection →
        </button>
      </div>
    </div>
  );
};
