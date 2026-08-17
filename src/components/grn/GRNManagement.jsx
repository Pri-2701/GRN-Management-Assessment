import { useGRN } from '../../context/GRNContext';
import { BrefBanner } from '../common/BrefBanner';
import { Pagination } from '../common/Pagination';

export const GRNManagement = () => {
  const {
    grns,
    shipmentTab,
    setShipmentTab,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    handleOpenCreateModal,
    handleViewGRNDetails
  } = useGRN();

  // Filter GRNs by tab & search query
  const filteredGRNs = grns.filter((g) => {
    const matchesTab = shipmentTab === 'with_shipment' ? g.hasShipment !== false : g.hasShipment === false;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      g.grnId.toLowerCase().includes(q) ||
      g.shipmentId.toLowerCase().includes(q) ||
      g.poNo.toLowerCase().includes(q) ||
      g.supplier.toLowerCase().includes(q) ||
      g.buyer.toLowerCase().includes(q) ||
      g.vtiNo.toLowerCase().includes(q);

    return matchesTab && matchesSearch;
  });

  const pageSize = 5;
  const totalItems = filteredGRNs.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const startIdx = (currentPage - 1) * pageSize;
  const displayedGRNs = filteredGRNs.slice(startIdx, startIdx + pageSize);

  const withShipmentCount = grns.filter((g) => g.hasShipment !== false).length;
  const withoutShipmentCount = grns.filter((g) => g.hasShipment === false).length;

  return (
    <div className="space-y-4 anim-fadeIn">
      {/* Top Banner Header (Image 1) */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center">
              📦
            </span>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">GRN Management</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            GRN (Goods Receipt Note) is used to record and verify received stock before moving it into inventory.
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="px-5 py-2.5 bg-linear-to-r from-indigo-600 via-indigo-700 to-purple-700 hover:from-indigo-500 hover:to-purple-600 text-white rounded-xl text-xs font-black shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <span>+ Create GRN</span>
        </button>
      </div>

      {/* Process Banner (6 Steps - Image 1) */}
      <BrefBanner />

      {/* Main Tabs Bar & Search (Image 1) */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => { setShipmentTab('with_shipment'); setCurrentPage(1); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              shipmentTab === 'with_shipment'
                ? 'bg-purple-700 text-white shadow-sm ring-2 ring-purple-600/20'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>With Shipment ID GRN's</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${shipmentTab === 'with_shipment' ? 'bg-purple-900 text-purple-100' : 'bg-slate-200 text-slate-700'}`}>
              {withShipmentCount}
            </span>
          </button>

          <button
            onClick={() => { setShipmentTab('without_shipment'); setCurrentPage(1); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              shipmentTab === 'without_shipment'
                ? 'bg-purple-700 text-white shadow-sm ring-2 ring-purple-600/20'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>Without Shipment ID GRN's</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${shipmentTab === 'without_shipment' ? 'bg-purple-900 text-purple-100' : 'bg-slate-200 text-slate-700'}`}>
              {withoutShipmentCount}
            </span>
          </button>
        </div>

        {/* Search Field */}
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search GRN ID, Shipment, PO, VTI..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-hidden focus:border-purple-600"
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Main Table (Matching Image 1 Exact Column Headers) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead>
              <tr className="bg-purple-50/70 border-b border-purple-100 text-[10px] font-extrabold uppercase text-purple-950 tracking-wider">
                <th className="p-3">GRN ID</th>
                <th className="p-3">GRN DATE</th>
                <th className="p-3">SHIPMENT ID</th>
                <th className="p-3">SHIPMENT DATE</th>
                <th className="p-3">OPP. ID</th>
                <th className="p-3">PI NO.</th>
                <th className="p-3">PI DATE</th>
                <th className="p-3">BUYER</th>
                <th className="p-3">CONSIGNEE</th>
                <th className="p-3">SUPPLIER</th>
                <th className="p-3">PO NO.</th>
                <th className="p-3">PO DATE</th>
                <th className="p-3">PO VALUE</th>
                <th className="p-3">TOE</th>
                <th className="p-3">VTI NO.</th>
                <th className="p-3">VTI DATE</th>
                <th className="p-3 text-center">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {displayedGRNs.map((g) => (
                <tr key={g.grnId} className="hover:bg-purple-50/20 transition-colors">
                  <td className="p-3 font-mono-code font-bold text-indigo-700">{g.grnId}</td>
                  <td className="p-3 text-slate-600 whitespace-nowrap">{g.grnDate}</td>
                  <td className="p-3 font-mono-code font-bold text-slate-900">{g.shipmentId}</td>
                  <td className="p-3 text-slate-500 whitespace-nowrap">{g.shipmentDate}</td>
                  <td className="p-3 font-mono-code text-slate-600">{g.oppId}</td>
                  <td className="p-3 font-mono-code text-slate-600 whitespace-nowrap">{g.piNo}</td>
                  <td className="p-3 text-slate-500 whitespace-nowrap">{g.piDate}</td>
                  <td className="p-3 font-bold text-slate-900 whitespace-nowrap">{g.buyer}</td>
                  <td className="p-3 text-slate-600 whitespace-nowrap">{g.consignee}</td>
                  <td className="p-3 text-slate-600 whitespace-nowrap">{g.supplier}</td>
                  <td className="p-3 font-mono-code text-indigo-800 whitespace-nowrap">{g.poNo}</td>
                  <td className="p-3 text-slate-500 whitespace-nowrap">{g.poDate}</td>
                  <td className="p-3 font-bold text-slate-900 whitespace-nowrap">{g.poValue}</td>
                  <td className="p-3 text-slate-500 whitespace-nowrap">{g.toe}</td>
                  <td className="p-3 font-mono-code text-indigo-800 whitespace-nowrap">{g.vtiNo}</td>
                  <td className="p-3 text-slate-500 whitespace-nowrap">{g.vtiDate}</td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleViewGRNDetails(g)}
                      className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold text-[10.5px] rounded-lg border border-purple-200 transition-colors"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {displayedGRNs.length === 0 && (
                <tr>
                  <td colSpan="17" className="p-8 text-center text-slate-400 font-medium">
                    No GRN records found for the selected tab or search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(p) => setCurrentPage(p)}
          totalItems={totalItems}
          pageSize={pageSize}
        />
      </div>
    </div>
  );
};
