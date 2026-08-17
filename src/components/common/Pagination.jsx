
export const Pagination = ({ currentPage, totalItems, itemsPerPage, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 bg-cyan-50/60 border-t border-cyan-100/80 text-xs text-slate-700">
      <div className="font-medium text-cyan-900">
        Showing <span className="font-bold">{startItem}</span> – <span className="font-bold">{endItem}</span> of <span className="font-bold">{totalItems}</span> records
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-600 font-semibold hover:bg-cyan-100 hover:text-cyan-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={`w-7 h-7 rounded-md font-bold text-xs flex items-center justify-center transition-all ${
              pageNum === currentPage
                ? 'bg-linear-to-r from-cyan-600 to-cyan-700 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-cyan-50 hover:border-cyan-300'
            }`}
          >
            {pageNum}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-600 font-semibold hover:bg-cyan-100 hover:text-cyan-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
};
