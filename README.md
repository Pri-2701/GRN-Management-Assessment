# IDIMS — Complete Full GRN Management Module

A production-ready, fully functional **Goods Receipt Note (GRN) Management Module** built for the React JS technical assessment. This application strictly reproduces all functional requirements, visual layouts, business rules, calculations, quality inspection workflows, and warehouse location management features specified in the assessment reference materials.

---

## 🚀 Technologies Used

- **Framework**: React 19 (Pure JavaScript, Zero TypeScript)
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4
- **Typography**: Google Fonts (`DM Sans`, `Geist Mono`)
- **State Management**: Centralized React Context Store (`GRNContext.jsx`)

---

## 📦 Features & Capabilities

### 1. Main GRN Management Center
- **Live Metric KPIs**: Real-time counters for Total GRNs, Active GRNs, Pending Inspection, Putaway Completed, and Quality Mismatch.
- **Process Explanation Banner**: Collapsible 4-step workflow guide ("What We Are Doing Here").
- **Status Filter Tabs**: Filter GRN records by All, In Progress, Completed, and Quality Mismatch / Held.
- **Live Search & Pagination**: Search by GRN Code, PO Number, Supplier, Shipment ID, or VTI Invoice. Functional pagination (5 records/page).
- **Expandable Row Cards**: Expand any GRN row to inspect inward locations, storage types, product matching previews, and putaway status.

### 2. All 4 GRN Creation Scenarios
- **Scenario 1: PO-Based Flow with Shipment ID** (`po_shipment`)
  - Full inward flow linked to Purchase Order & active Shipment ID.
- **Scenario 2: Direct PO-Based Flow without Shipment ID** (`po_noshipment`)
  - Direct inward receipt linked to Purchase Order with **Shipment ID explicitly omitted**.
- **Scenario 3: VTI PO-Based Flow with Shipment ID** (`vti_shipment`)
  - Inward receipt with Vendor Tax Invoice (VTI), VTI Date, Vendor GSTIN, Invoice file upload, and Shipment tracking.
- **Scenario 4: Direct VTI No-Shipment Flow** (`vti_noshipment`)
  - Direct VTI receipt without prior Shipment ID.

### 3. Quantity Matching & Mismatch Handling
- Compare PO/VTI expected quantities against actual physical received quantities.
- Highlight match status (`Match Verified` vs `Quantity Mismatch`).
- Discrepancy reason selector: Shortage (-10 PCS), Excess (+), Damaged, Wrong SKU.

### 4. Box Management & Volumetric Calculations
- Add/remove dynamic box packaging cards.
- Assign products, packed quantities, batch numbers, lot numbers, serial numbers, and box conditions (Perfect, Minor, Major, Severe damage).
- **Automatic Volumetric Weight Calculation**:
  $$\text{Volumetric Weight (kg)} = \frac{\text{Length (cm)} \times \text{Width (cm)} \times \text{Height (cm)}}{5000}$$
- Product Flags toggles: Hazardous Material, Regulated Item, Cold Chain (2-8°C).

### 5. Product Quality & Receipt Inspection (PQR 4-Stage Stepper)
- **Stage 1**: Overview & Initial Quantity Verification.
- **Stage 2**: Commercial & Regulatory Document Verification (PI, PO, VTI, Bill of Lading, Weight Slip upload & status toggles).
- **Stage 3**: Physical Box Inspection & Pass/Hold/Reject Decisions.
- **Stage 4**: Guided Putaway Workflow:
  1. Pick Box
  2. Select Warehouse Location
  3. Visual Rack Grid Map selection
  4. Handheld Barcode Scanner Simulation
  5. Putaway Confirmation & Success Feedback

### 6. Stock Reflection & Inventory Overview
- Live reflection of completed GRN receipts into available inventory stock.
- KPI cards for Total Stock Units, Available Stock, Reserved Units, and Inward GRN Records.
- Filterable stock table with SKU, Category, Warehouse, Zone, Location, Batch/Lot, and GRN reference logs.

### 7. Warehouse Infrastructure & Rack Auto-Calculations
- Warehouse Facility Master & Storage Zone Master registration modals.
- Rack & Location Master with **Auto Volume Calculations**:
  - $\text{Shelf Volume (cm}^3\text{)} = \text{Length} \times \text{Breadth} \times \text{Height}$
  - $\text{Max Volume (cm}^3\text{)} = \text{Shelves} \times \text{Shelf Volume}$
- Detailed 2-column Rack View Popup Modal showing complete specs and `AUTO` calculation badges matching reference material.

---

## 🛠️ How to Install & Run

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Local Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173`.

3. **Lint Check**:
   ```bash
   npm run lint
   ```

4. **Build Production Bundle**:
   ```bash
   npm run build
   ```

---

## 📝 Mock Data & API Note

This application is built with a self-contained, realistic mock dataset located in `src/data/mockData.js` and managed via React Context (`src/context/GRNContext.jsx`). All state updates (creating GRNs, adding boxes, uploading invoice files, simulating barcode scans, adding racks, updating inventory) operate dynamically in memory.
