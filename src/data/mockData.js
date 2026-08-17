// Mock Data precisely matching the reference HTML and assessment video screenshots

export const INITIAL_SHIPMENTS = [
  {
    id: 'SHP-001',
    date: '15 Mar 2026',
    oppId: 'OPP-2026-0181',
    oppDate: '03 Mar 2026',
    buyer: 'TechnoSteel Industries Ltd',
    consignee: 'Gulf Industrial WH LLC',
    incoterm: 'CIF',
    freightType: 'Sea Freight',
    status: 'Ready', // 'Ready' | 'Pending'
    poNo: 'PI / 2026-27 / 001',
    poDate: '08 Mar 2026',
    supplier: 'ABC Suppliers Ltd',
    poValue: '₹1,82,000',
    toe: '₹1,820',
    vtis: [
      { id: 'VTI/2026-27/001', date: '12 Mar 2026', amount: '₹82,000', balance: '₹57,000', productsCount: 5, status: 'Active' },
      { id: 'VTI/2026-27/002', date: '04 Mar 2026', amount: '₹91,500', balance: '₹70,500', productsCount: 3, status: 'Active' },
      { id: 'VTI/2026-27/003', date: '07 Mar 2026', amount: '₹71,500', balance: '₹51,500', productsCount: 4, status: 'Active' }
    ]
  },
  {
    id: 'SHP-2026-0848',
    date: '14 Mar 2026',
    oppId: 'OPP-2026-0182',
    oppDate: '07 Mar 2026',
    buyer: 'Global Auto Parts Ltd',
    consignee: 'Frankfurt Logistics GmbH',
    incoterm: 'FOB',
    freightType: 'Air Freight',
    status: 'Pending',
    poNo: 'PI / 2026-27 / 002',
    poDate: '07 Mar 2026',
    supplier: 'XYZ Enterprises',
    poValue: '₹2,05,500',
    toe: '₹2,055',
    vtis: [
      { id: 'VTI/2026-27/004', date: '11 Mar 2026', amount: '₹2,05,500', balance: '₹0', productsCount: 3, status: 'Active' }
    ]
  },
  {
    id: 'SHP-2026-0849',
    date: '13 Mar 2026',
    oppId: 'OPP-2026-0183',
    oppDate: '06 Mar 2026',
    buyer: 'Pharma Solutions Pvt Ltd',
    consignee: 'Muscat Medical Stores LLC',
    incoterm: 'CIF',
    freightType: 'Sea Freight',
    status: 'Ready',
    poNo: 'PI / 2026-27 / 003',
    poDate: '05 Mar 2026',
    supplier: 'TechnoSteel Industries',
    poValue: '₹1,02,000',
    toe: '₹1,020',
    vtis: [
      { id: 'VTI/2026-27/005', date: '10 Mar 2026', amount: '₹1,02,000', balance: '₹0', productsCount: 4, status: 'Active' }
    ]
  },
  {
    id: 'SHP-2026-0850',
    date: '12 Mar 2026',
    oppId: 'OPP-2026-0184',
    oppDate: '05 Mar 2026',
    buyer: 'Electronics Hub Corp',
    consignee: 'US Distribution Center Inc',
    incoterm: 'EXW',
    freightType: 'Road',
    status: 'Pending',
    poNo: 'PI / 2026-27 / 004',
    poDate: '04 Mar 2026',
    supplier: 'MerTrade FZCO',
    poValue: '₹2,05,500',
    toe: '₹2,055',
    vtis: [
      { id: 'VTI/2026-27/006', date: '09 Mar 2026', amount: '₹2,05,500', balance: '₹0', productsCount: 2, status: 'Active' }
    ]
  }
];

export const INITIAL_GRNS_TABLE = [
  {
    grnId: 'GRN-001',
    grnDate: '15 Mar 2026',
    shipmentId: 'SHP-001',
    shipmentDate: '10 Mar 2026',
    oppId: 'OPP-001',
    piNo: 'PI / 2026-27 / 001',
    piDate: '08 Mar 2026',
    buyer: 'TechCorp Inc',
    consignee: 'Gulf WH FZCO',
    supplier: 'ABC Suppliers Ltd',
    poNo: 'PO / 2026-27 / 001',
    poDate: '06 Mar 2026',
    poValue: '₹1,82,000',
    toe: '₹1,820',
    vtiNo: 'VTI / 2026-27 / 001',
    vtiDate: '12 Mar 2026',
    hasShipment: true,
    status: 'In Progress',
    boxCount: 3
  },
  {
    grnId: 'GRN-002',
    grnDate: '14 Mar 2026',
    shipmentId: 'SHP-002',
    shipmentDate: '09 Mar 2026',
    oppId: 'OPP-002',
    piNo: 'PI / 2026-27 / 002',
    piDate: '07 Mar 2026',
    buyer: 'Nexus Corp',
    consignee: 'Sharjah Logistics WH',
    supplier: 'XYZ Enterprises',
    poNo: 'PO / 2026-27 / 002',
    poDate: '04 Mar 2026',
    poValue: '₹2,05,500',
    toe: '₹2,055',
    vtiNo: 'VTI / 2026-27 / 002',
    vtiDate: '11 Mar 2026',
    hasShipment: true,
    status: 'Completed',
    boxCount: 5
  },
  {
    grnId: 'GRN-003',
    grnDate: '12 Mar 2026',
    shipmentId: 'SHP-003',
    shipmentDate: '07 Mar 2026',
    oppId: 'OPP-003',
    piNo: 'PI / 2026-27 / 003',
    piDate: '05 Mar 2026',
    buyer: 'SteelMart Ltd',
    consignee: 'Lanka Industrial WH',
    supplier: 'TechnoSteel Industries',
    poNo: 'PO / 2026-27 / 003',
    poDate: '02 Mar 2026',
    poValue: '₹1,02,000',
    toe: '₹1,020',
    vtiNo: 'VTI / 2026-27 / 003',
    vtiDate: '10 Mar 2026',
    hasShipment: true,
    status: 'In Progress',
    boxCount: 2
  },
  {
    grnId: 'GRN-004',
    grnDate: '11 Mar 2026',
    shipmentId: 'SHP-004',
    shipmentDate: '06 Mar 2026',
    oppId: 'OPP-004',
    piNo: 'PI / 2026-27 / 004',
    piDate: '04 Mar 2026',
    buyer: 'MerTrade FZCO',
    consignee: 'Bandar Abbas Port',
    supplier: 'Meridian Exports Pvt',
    poNo: 'PO / 2026-27 / 004',
    poDate: '01 Mar 2026',
    poValue: '₹2,05,500',
    toe: '₹2,055',
    vtiNo: 'VTI / 2026-27 / 004',
    vtiDate: '09 Mar 2026',
    hasShipment: true,
    status: 'Completed',
    boxCount: 4
  },
  {
    grnId: 'GRN-005',
    grnDate: '10 Mar 2026',
    shipmentId: 'N/A (Direct)',
    shipmentDate: '—',
    oppId: 'OPP-005',
    piNo: 'PI / 2026-27 / 005',
    piDate: '03 Mar 2026',
    buyer: 'GlobalMart Ltd',
    consignee: 'Dubai WH FZCO',
    supplier: 'Agro Exports Ltd',
    poNo: 'PO / 2026-27 / 005',
    poDate: '28 Feb 2026',
    poValue: '₹3,12,000',
    toe: '₹3,120',
    vtiNo: 'VTI / 2026-27 / 005',
    vtiDate: '08 Mar 2026',
    hasShipment: false,
    status: 'Completed',
    boxCount: 6
  }
];

export const INITIAL_WAREHOUSES = [
  { id: 'WH-001', name: 'Mumbai Central Logistics Hub', type: 'Our Warehouse', location: 'Bhiwandi, Mumbai', zoneCount: 5, status: 'Active' },
  { id: 'WH-002', name: 'Delhi NCR Fulfillment Center', type: 'Our Warehouse', location: 'Gurugram, Haryana', zoneCount: 4, status: 'Active' },
  { id: 'WH-003', name: 'Bangalore South Distribution Vault', type: 'Third Party Warehouse', location: 'Hosur Road, Bangalore', zoneCount: 3, status: 'Active' }
];

export const INITIAL_ZONES = [
  { id: 'ZN-001', name: 'Cold Storage Zone A', whId: 'WH-001', whName: 'Mumbai Central Hub', tempClass: 'Cold Chain', rackCount: 4, status: 'Active' },
  { id: 'ZN-002', name: 'Dry Storage Zone B', whId: 'WH-001', whName: 'Mumbai Central Hub', tempClass: 'Ambient', rackCount: 8, status: 'Active' }
];

export const INITIAL_RACKS = [
  { id: 'RC-001', name: 'Main Pallet Bay A', whId: 'WH-001', wh: 'Mumbai Central', zone: 'Dry Storage Zone B', type: 'Pallet Rack', status: 'active', temp: 'Ambient', shelves: 4, weight: 2000, length: 120, breadth: 60, height: 200, createdBy: 'Super Admin', date: '11-May-2026' },
  { id: 'RC-002', name: 'Hazmat Storage Bay', whId: 'WH-002', wh: 'Delhi NCR', zone: 'Hazmat Zone C', type: 'Hazardous Rack', status: 'active', temp: 'Hazardous Controlled', shelves: 2, weight: 500, length: 100, breadth: 50, height: 180, createdBy: 'Super Admin', date: '11-May-2026' }
];

export const INITIAL_STOCK = [
  { id: 'STK-001', sku: 'SKU-ST-001', productName: 'Industrial Steel Pipe 2" x 6m', category: 'Raw Metals', warehouse: 'Mumbai Central', zone: 'Dry Storage Zone B', location: 'RC-001 / Shelf 2 / Bin 4', availableQty: 350, reservedQty: 50, batchNo: 'BAT-2026-90', lotNo: 'LOT-552', inwardDate: '15 Mar 2026', grnRef: 'GRN-001' }
];
