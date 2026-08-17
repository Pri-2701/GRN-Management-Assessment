import { useState } from 'react';
import { useGRN } from '../../context/GRNContext';

export const HeaderNav = () => {
  const { page, setPage } = useGRN();
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (menuName) => {
    setActiveDropdown((prev) => (prev === menuName ? null : menuName));
  };

  const closeDropdown = () => setActiveDropdown(null);

  return (
    <nav className="h-14 bg-white border-b border-slate-200 shadow-2xs px-6 flex items-center justify-between sticky top-0 z-50">
      {/* Brand & System Title (Matching Screenshot Image 1) */}
      <div className="flex items-center gap-3">
        <div
          onClick={() => { setPage('grn'); closeDropdown(); }}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-extrabold text-xs shadow-xs group-hover:bg-indigo-700 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m3 0h1m-1-4h.01M9 16h.01M9 12h.01M9 8h.01M15 16h.01M15 12h.01M15 8h.01" />
            </svg>
          </div>
          <div>
            <span className="font-extrabold text-sm text-slate-900 tracking-tight block leading-none">
              IDIMS
            </span>
            <span className="text-[10px] text-slate-400 font-medium block mt-0.5">
              Inventory Management System
            </span>
          </div>
        </div>

        <div className="h-4 w-[1px] bg-slate-200 mx-2"></div>

        {/* Inventory Command Center Dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('inventory')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              ['stock', 'qa'].includes(page)
                ? 'bg-purple-50 text-purple-700 border border-purple-200'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span>Inventory Command Center</span>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {activeDropdown === 'inventory' && (
            <div className="absolute left-0 mt-1 w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50">
              <button
                onClick={() => { setPage('stock'); closeDropdown(); }}
                className="w-full text-left px-3 py-2 text-xs hover:bg-purple-50 hover:text-purple-700 font-semibold text-slate-800"
              >
                Stock Reflection & Overview
              </button>
              <button
                onClick={() => { setPage('qa'); closeDropdown(); }}
                className="w-full text-left px-3 py-2 text-xs hover:bg-purple-50 hover:text-purple-700 font-semibold text-slate-800"
              >
                Quality Inspection (PQR)
              </button>
            </div>
          )}
        </div>

        {/* Procurement Dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('procurement')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              page === 'grn' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span>Procurement & GRN</span>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {activeDropdown === 'procurement' && (
            <div className="absolute left-0 mt-1 w-52 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50">
              <button
                onClick={() => { setPage('grn'); closeDropdown(); }}
                className="w-full text-left px-3 py-2 text-xs hover:bg-indigo-50 hover:text-indigo-700 font-semibold text-slate-800"
              >
                GRN Management Dashboard
              </button>
            </div>
          )}
        </div>

        {/* Warehouse Master Dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('warehouse')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              ['warehouse', 'zone', 'rack'].includes(page) ? 'bg-cyan-50 text-cyan-700 border border-cyan-200' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span>Warehouse Master</span>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {activeDropdown === 'warehouse' && (
            <div className="absolute left-0 mt-1 w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50">
              <button
                onClick={() => { setPage('warehouse'); closeDropdown(); }}
                className="w-full text-left px-3 py-2 text-xs hover:bg-cyan-50 hover:text-cyan-700 font-semibold text-slate-800"
              >
                Warehouse Facilities
              </button>
              <button
                onClick={() => { setPage('zone'); closeDropdown(); }}
                className="w-full text-left px-3 py-2 text-xs hover:bg-cyan-50 hover:text-cyan-700 font-semibold text-slate-800"
              >
                Storage Zones
              </button>
              <button
                onClick={() => { setPage('rack'); closeDropdown(); }}
                className="w-full text-left px-3 py-2 text-xs hover:bg-cyan-50 hover:text-cyan-700 font-semibold text-slate-800"
              >
                Rack & Location Master
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right User Profile Pill (Rahul - Image 1) */}
      <div className="flex items-center gap-2">
        <button className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
        <div className="flex items-center gap-1.5 pl-2 border-l border-slate-200">
          <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 font-extrabold text-xs flex items-center justify-center">
            R
          </div>
          <span className="text-xs font-bold text-slate-800">Rahul</span>
        </div>
      </div>
    </nav>
  );
};
