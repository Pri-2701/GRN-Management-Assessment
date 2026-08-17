/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';
import {
  INITIAL_SHIPMENTS,
  INITIAL_GRNS_TABLE,
  INITIAL_WAREHOUSES,
  INITIAL_ZONES,
  INITIAL_RACKS,
  INITIAL_STOCK
} from '../data/mockData';

const GRNContext = createContext();

export const GRNProvider = ({ children }) => {
  // Navigation
  const [page, setPage] = useState('grn');
  const [shipmentTab, setShipmentTab] = useState('with_shipment'); // 'with_shipment' | 'without_shipment'
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Master & Transactional Collections
  const [shipments] = useState(INITIAL_SHIPMENTS);
  const [grns, setGrns] = useState(INITIAL_GRNS_TABLE);
  const [warehouses, setWarehouses] = useState(INITIAL_WAREHOUSES);
  const [zones, setZones] = useState(INITIAL_ZONES);
  const [racks, setRacks] = useState(INITIAL_RACKS);
  const [stock, setStock] = useState(INITIAL_STOCK);

  // Create GRN Modal Step Management (Images 2, 3, 4)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState(1); // 1: Main Scenario, 2: Sub Scenario, 3: Select Shipment
  const [selectedMainScenario, setSelectedMainScenario] = useState('with_shipment'); // 'with_shipment' | 'without_shipment'
  const [selectedSubScenario, setSelectedSubScenario] = useState('po_vti'); // 'po_vti' | 'direct_vti' | 'without_shipment_po' | 'without_shipment_vti'
  const [selectedShipment, setSelectedShipment] = useState(INITIAL_SHIPMENTS[0]);

  // Active Creation Stepper State (Image 5)
  const [activeCreationFlow, setActiveCreationFlow] = useState(null); // 'po_vti' | 'direct_vti' | 'without_shipment_po' | 'without_shipment_vti'

  // Viewer & PQR State
  const [selectedGRNForView, setSelectedGRNForView] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [pqrActiveGRN, setPqrActiveGRN] = useState(null);
  const [pqrCurrentStage, setPqrCurrentStage] = useState(1);

  // Toast
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Modal Navigation
  const handleOpenCreateModal = () => {
    setModalStep(1);
    setIsCreateModalOpen(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleSelectMainScenario = (scenarioKey) => {
    setSelectedMainScenario(scenarioKey);
    setModalStep(2); // Go to Sub-Scenario Picker for both Main Scenarios
  };

  const handleSelectSubScenario = (subKey) => {
    setSelectedSubScenario(subKey);
    if (selectedMainScenario === 'with_shipment') {
      setModalStep(3); // Go to Select Shipment Grid for With Shipment scenarios
    } else {
      // Direct launch for Without Shipment scenarios (Scenarios 3 & 4)
      setIsCreateModalOpen(false);
      setActiveCreationFlow(subKey);
    }
  };

  const handleStartGRNFromShipment = () => {
    setIsCreateModalOpen(false);
    setActiveCreationFlow(selectedSubScenario || 'po_vti'); // Launches Stepper (Image 5)
  };

  const handleCancelCreation = () => {
    setActiveCreationFlow(null);
  };

  const handleSaveGRN = (newGRN) => {
    setGrns((prev) => [newGRN, ...prev]);
    setActiveCreationFlow(null);
    showToast(`GRN ${newGRN.grnId || newGRN.id} created & initialized successfully!`);

    // Reflect into stock if completed
    if (newGRN.status === 'Completed') {
      const newStock = {
        id: `STK-${Date.now()}`,
        sku: 'SKU-ST-001',
        productName: 'Industrial Steel Pipe 2" x 6m',
        category: 'Inward Goods',
        warehouse: newGRN.warehouse || 'Mumbai Central',
        zone: newGRN.zone || 'Dry Storage Zone B',
        location: 'RC-001 / Shelf 1 / Bin 1',
        availableQty: 100,
        reservedQty: 0,
        batchNo: 'BAT-2026-90',
        lotNo: 'LOT-552',
        inwardDate: newGRN.grnDate || '15 Mar 2026',
        grnRef: newGRN.grnId || 'GRN-001'
      };
      setStock((prev) => [newStock, ...prev]);
    }
  };

  const handleViewGRNDetails = (grn) => {
    setSelectedGRNForView(grn);
    setIsDetailModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
  };

  const handleOpenPQR = (grn) => {
    setPqrActiveGRN(grn);
    setPqrCurrentStage(1);
    setPage('pqr');
  };

  const handleBackFromPQR = () => {
    setPqrActiveGRN(null);
    setPage('grn');
  };

  return (
    <GRNContext.Provider
      value={{
        page,
        setPage,
        shipmentTab,
        setShipmentTab,
        searchQuery,
        setSearchQuery,
        currentPage,
        setCurrentPage,
        shipments,
        grns,
        warehouses,
        setWarehouses,
        zones,
        setZones,
        racks,
        setRacks,
        stock,
        setStock,
        isCreateModalOpen,
        modalStep,
        setModalStep,
        selectedMainScenario,
        selectedSubScenario,
        selectedShipment,
        setSelectedShipment,
        activeCreationFlow,
        selectedGRNForView,
        isDetailModalOpen,
        pqrActiveGRN,
        pqrCurrentStage,
        setPqrCurrentStage,
        toast,
        showToast,
        handleOpenCreateModal,
        handleCloseCreateModal,
        handleSelectMainScenario,
        handleSelectSubScenario,
        handleStartGRNFromShipment,
        handleCancelCreation,
        handleSaveGRN,
        handleViewGRNDetails,
        handleCloseDetailModal,
        handleOpenPQR,
        handleBackFromPQR
      }}
    >
      {children}
    </GRNContext.Provider>
  );
};

export const useGRN = () => {
  const context = useContext(GRNContext);
  if (!context) {
    throw new Error('useGRN must be used within a GRNProvider');
  }
  return context;
};
