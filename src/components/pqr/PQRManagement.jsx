import { useGRN } from '../../context/GRNContext';
import { PQRStage1 } from './PQRStage1';
import { PQRStage2 } from './PQRStage2';
import { PQRStage3 } from './PQRStage3';
import { PQRStage4 } from './PQRStage4';

export const PQRManagement = () => {
  const { pqrActiveGRN, pqrCurrentStage, setPqrCurrentStage, setPage } = useGRN();

  const stages = [
    { num: 1, title: '1. Overview & Verification' },
    { num: 2, title: '2. Document Inspection' },
    { num: 3, title: '3. Box Inspection & Decisions' },
    { num: 4, title: '4. Putaway & Rack Allocation' }
  ];

  return (
    <div className="space-y-5">
      {/* Top Banner */}
      <div className="bg-linear-to-r from-cyan-900 via-cyan-800 to-slate-900 rounded-2xl p-5 text-white shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-cyan-700/40">
        <div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage('grn')}
              className="text-xs text-cyan-300 hover:text-white font-bold flex items-center gap-1"
            >
              ← Back to GRN Management
            </button>
            <span className="text-cyan-400">•</span>
            <span className="text-[10px] font-extrabold tracking-widest text-cyan-300 uppercase">Quality Inspection Module</span>
          </div>
          <h1 className="text-lg font-extrabold tracking-tight mt-1">Product Quality & Receipt Inspection (PQR)</h1>
          <p className="text-xs text-cyan-200/80 mt-0.5">
            Active GRN: <span className="font-mono-code font-bold text-white">{pqrActiveGRN?.id || 'GRN-2026-001'}</span> • PO: <span className="font-mono-code font-bold text-white">{pqrActiveGRN?.poNo || 'PO-IGC-0001'}</span>
          </p>
        </div>

        <button
          onClick={() => setPage('grn')}
          className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-colors"
        >
          Exit Inspection
        </button>
      </div>

      {/* Stepper Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-2xs">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {stages.map((st) => {
            const isActive = pqrCurrentStage === st.num;
            const isCompleted = pqrCurrentStage > st.num;
            return (
              <button
                key={st.num}
                onClick={() => setPqrCurrentStage(st.num)}
                className={`p-2.5 rounded-lg text-xs font-bold transition-all text-left flex items-center gap-2 ${
                  isActive
                    ? 'bg-cyan-700 text-white shadow-xs'
                    : isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-black ${isActive ? 'bg-white text-cyan-800' : isCompleted ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                  {isCompleted ? '✓' : st.num}
                </span>
                <span className="truncate">{st.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Stage Body */}
      {pqrCurrentStage === 1 && (
        <PQRStage1 grn={pqrActiveGRN} onNext={() => setPqrCurrentStage(2)} />
      )}
      {pqrCurrentStage === 2 && (
        <PQRStage2 onNext={() => setPqrCurrentStage(3)} onPrev={() => setPqrCurrentStage(1)} />
      )}
      {pqrCurrentStage === 3 && (
        <PQRStage3 onNext={() => setPqrCurrentStage(4)} onPrev={() => setPqrCurrentStage(2)} />
      )}
      {pqrCurrentStage === 4 && (
        <PQRStage4 onPrev={() => setPqrCurrentStage(3)} />
      )}
    </div>
  );
};
