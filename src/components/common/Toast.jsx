import { useGRN } from '../../context/GRNContext';

export const Toast = () => {
  const { toast } = useGRN();

  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900 text-white font-semibold text-xs shadow-2xl border border-slate-700 anim-fadeUp">
      {isSuccess ? (
        <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
          ✓
        </div>
      ) : (
        <div className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center flex-shrink-0">
          !
        </div>
      )}
      <span>{toast.message}</span>
    </div>
  );
};
