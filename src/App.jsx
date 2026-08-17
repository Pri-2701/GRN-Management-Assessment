import { GRNProvider, useGRN } from './context/GRNContext';
import { HeaderNav } from './components/common/HeaderNav';
import { Toast } from './components/common/Toast';
import { GRNManagement } from './components/grn/GRNManagement';
import { GRNModal } from './components/grn/GRNModal';
import { GRNDetailModal } from './components/grn/GRNDetailModal';
import { GRNCreationStepper } from './components/grn/GRNCreationStepper';
import { PQRManagement } from './components/pqr/PQRManagement';
import { StockOverview } from './components/stock/StockOverview';
import { WarehouseMaster } from './components/warehouse/WarehouseMaster';
import { RackManagement } from './components/warehouse/RackManagement';

const AppContent = () => {
  const { page, activeCreationFlow } = useGRN();

  const renderActiveView = () => {
    // If active creation flow is open (Stage 01 - Image 5)
    if (activeCreationFlow) {
      return <GRNCreationStepper />;
    }

    // Main Module Navigation
    switch (page) {
      case 'grn':
        return <GRNManagement />;
      case 'qa':
        return <PQRManagement />;
      case 'stock':
        return <StockOverview />;
      case 'warehouse':
      case 'zone':
        return <WarehouseMaster />;
      case 'rack':
      case 'shelf':
        return <RackManagement />;
      default:
        return <GRNManagement />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 font-sans pb-10">
      <HeaderNav />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
        {renderActiveView()}
      </main>

      {/* Global Modals & Toasts */}
      <GRNModal />
      <GRNDetailModal />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <GRNProvider>
      <AppContent />
    </GRNProvider>
  );
}