# Document Domain Flows

## Overview

The **document** domain encompasses all flows related to document management, audit logging, compliance tracking, and hardware receiving processes. These flows enable comprehensive tracking of system activities, compliance documentation, document viewing/annotation, and physical inventory receiving workflows.

This domain is critical for:
- Maintaining audit trails and system accountability
- Managing compliance documentation and certifications
- Viewing and annotating business documents
- Tracking hardware receiving and inventory intake
- Supporting regulatory requirements (GDPR, SOX, HIPAA, PCI DSS)
- Exporting and filtering audit data for analysis

---

## Table of Contents

1. [AuditLogsDetailFlow](#auditlogsdetailflow)
2. [AuditLogsExportFlow](#auditlogsexportflow)
3. [AuditLogsFilterFlow](#auditlogsfilterflow)
4. [AuditLogsFlow](#auditlogsflow)
5. [ComplianceDocumentFlow](#compliancedocumentflow)
6. [DocumentViewerFlow](#documentviewerflow)
7. [HardwareReceivingFlow](#hardwarereceivingflow)
8. [Domain Summary](#domain-summary)

---

## AuditLogsDetailFlow

### Purpose
Provides a comprehensive detailed view of individual audit log entries with multi-tab organization for overview, security analysis, technical details, related events, and investigation tools.

### Location
`src/components/flows/document/AuditLogsDetailFlow.tsx`

### Props
```typescript
interface AuditLogsDetailFlowProps {
  onBack: () => void;          // Navigate back to previous view
  onClose: () => void;         // Close the detail view
  currentRole: UserRole;       // Current user's role for permission control
  logData?: AuditLogData;      // Optional audit log data to display
}
```

### User Interactions
- **Navigation**: Back button, close button, tab switching (5 tabs)
- **Actions**:
  - Copy log ID to clipboard
  - Export log as JSON file
  - Share log summary
  - Flag for security review
  - Create alerts for similar activities
  - Save investigation notes
  - Block IP address (super-admin only)
  - Suspend user (super-admin only)
  - Enable investigation mode (super-admin only)
  - Collect evidence (raw logs, related events, system context)

### State Management
- `activeTab`: Current tab view ('overview' | 'security' | 'technical' | 'related' | 'investigation')
- `investigationMode`: Boolean for investigation mode status
- `alertsEnabled`: Boolean for alert notifications
- `saving`: Boolean for save operation status
- `expandedSections`: Array of expanded section identifiers

### Related Flows
- Called by: **AuditLogsFlow** (when user clicks "Details" on a log entry)
- Calls: None (leaf component)

### Key Features
- **5 Comprehensive Tabs**:
  1. **Overview**: Main log details, user info, changes made, impact assessment
  2. **Security**: Risk analysis, threat indicators, compliance checks, security actions
  3. **Technical**: API details, performance metrics, request headers, geolocation
  4. **Related**: Activity timeline, related resources, user activity patterns
  5. **Investigation**: Investigation tools, notes, evidence collection, case management

- **Security Analysis**:
  - Risk scoring (0-10 scale)
  - Threat indicators (IP, user agent, login patterns, location)
  - Compliance checks (GDPR, SOX, HIPAA, PCI DSS)

- **Performance Metrics**:
  - Response time, database queries, cache hits/misses
  - Memory/CPU usage, network latency, error rate

- **Evidence Collection**:
  - Raw log data (JSON)
  - Related events (CSV)
  - System context (PDF)

---

## AuditLogsExportFlow

### Purpose
Enables users to configure and export audit logs in multiple formats with comprehensive filtering, field selection, and customization options.

### Location
`src/components/flows/document/AuditLogsExportFlow.tsx`

### Props
```typescript
interface AuditLogsExportFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Export Configuration**:
  - Select export format (CSV, JSON, XLSX, PDF)
  - Choose date range (preset or custom)
  - Apply filters (severity, actions, users, modules)
  - Select fields to include
  - Enable compression (ZIP)
  - Split large files
  - Set maximum record limit

- **Export Process**:
  - Start export button
  - Progress indicator during export
  - Download file when complete
  - Export again or close

### State Management
- `currentStep`: Export workflow step ('configure' | 'exporting' | 'complete')
- `isExporting`: Boolean for export process status
- `exportProgress`: Number (0-100) for progress tracking
- `exportConfig`: Object containing all export settings
  - `format`: 'csv' | 'json' | 'xlsx' | 'pdf'
  - `dateRange`: { from: Date | null, to: Date | null }
  - `presetRange`: String (e.g., 'last-7-days')
  - `includeFields`: Object mapping field names to boolean
  - `filters`: Object with severity, actions, users, modules arrays
  - `compression`: Boolean
  - `splitFiles`: Boolean
  - `maxRecords`: String ('all' | '1000' | '5000' | '10000')

### Related Flows
- Called by: **AuditLogsFlow** (when user clicks "Export" button)
- Calls: None

### Key Features
- **4 Export Formats**:
  - CSV: Best for Excel/data analysis (~2.4 MB)
  - JSON: Best for programmatic processing (~3.8 MB)
  - XLSX: Best for business reporting (~2.1 MB)
  - PDF: Best for archival/compliance (~5.2 MB)

- **Date Range Presets**:
  - Today, Yesterday, Last 7 days, Last 30 days, This month, Last month, Custom range

- **Advanced Filters**:
  - Severity levels (info, warning, high, critical)
  - Actions (order_updated, user_login, inventory_adjustment, etc.)
  - Users (individual users or system)
  - Modules (authentication, order-management, inventory, etc.)

- **Field Selection**:
  - Timestamp, User, Action, Resource, Description
  - IP Address, User Agent, Severity, Location, Changes

- **Export Options**:
  - Compression (ZIP format)
  - Split files (1000 records per file)
  - Maximum records limit

---

## AuditLogsFilterFlow

### Purpose
Provides an advanced filtering interface for audit logs with quick filters, date ranges, search capabilities, and category-based filtering.

### Location
`src/components/flows/document/AuditLogsFilterFlow.tsx`

### Props
```typescript
interface AuditLogsFilterFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  onApplyFilters: (filters: AuditLogFilters) => void;
}

interface AuditLogFilters {
  severity: string[];
  actions: string[];
  users: string[];
  modules: string[];
  dateRange: { from: Date | null; to: Date | null };
  presetRange: string;
  ipAddress: string;
  resourceTypes: string[];
  locations: string[];
}
```

### User Interactions
- **Quick Filters**: One-click filter buttons for common scenarios
  - Critical events
  - Failed logins
  - System events
  - Today only

- **Date Range Selection**: Preset or custom date range picker

- **IP Address Search**: Text input for IP address filtering

- **Category Filtering** (with checkboxes and counts):
  - Severity levels (info, warning, high, critical)
  - Actions (order_updated, user_login, etc.)
  - Users (individual users and system)
  - Modules (authentication, order-management, etc.)
  - Resource types (orders, inventory, devices, users)
  - Locations (San Francisco, New York, Chicago, etc.)

- **Filter Management**:
  - Clear all filters
  - Active filter count display
  - Apply filters
  - Cancel

### State Management
- `filters`: Object containing all filter settings (AuditLogFilters)
- `activeFiltersCount`: Number of active filters

### Related Flows
- Called by: **AuditLogsFlow** (when user clicks "Filter" button)
- Calls back: Passes filters to parent via `onApplyFilters` callback

### Key Features
- **8 Filter Categories**:
  1. Date Range (7 presets + custom)
  2. IP Address (free text search)
  3. Severity Levels (4 options with counts)
  4. Actions (8 common actions with counts)
  5. Users (5 users including system)
  6. Modules (6 system modules)
  7. Resource Types (5 types)
  8. Locations (5 locations)

- **Dynamic Counts**: Each filter option shows the number of matching records

- **Quick Filters**: Pre-configured filter combinations for common scenarios

- **Active Filter Summary**: Visual indicator of applied filters with clear all option

---

## AuditLogsFlow

### Purpose
Main audit log listing view with search, filtering, and summary statistics. Entry point for viewing audit trail data.

### Location
`src/components/flows/document/AuditLogsFlow.tsx`

### Props
```typescript
interface AuditLogsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Search**: Text input for searching audit logs
- **Date Filter**: Dropdown (Today, This Week, This Month)
- **Export**: Button to trigger export flow
- **Log Cards**: Clickable cards showing:
  - Action type with severity badge
  - Description
  - Timestamp, user, IP address, module
  - "Details" button to view full log entry

### State Management
- `searchTerm`: String for search query
- `dateFilter`: String ('today' | 'week' | 'month')
- `actionFilter`: String (action type or 'all')
- `userFilter`: String (user identifier or 'all')

### Related Flows
- Calls:
  - **AuditLogsDetailFlow** (when "Details" clicked)
  - **AuditLogsExportFlow** (when "Export" clicked)
  - **AuditLogsFilterFlow** (when "Filter" clicked)

### Key Features
- **Summary Statistics Cards**:
  - Total Events count (1,234)
  - Warnings count (23)
  - Critical count (3)

- **Log Entry Display**:
  - Activity icon
  - Action name with severity badge (INFO, WARNING, CRITICAL)
  - Description text
  - Metadata: timestamp, user email, IP address, module

- **Mock Data Includes**:
  - User login (authentication module)
  - Order priority changes (order management)
  - Item scans (inventory)

---

## ComplianceDocumentFlow

### Purpose
Comprehensive document management flow for uploading, viewing, editing, and managing compliance documents with metadata, version control, and expiry tracking.

### Location
`src/components/flows/document/ComplianceDocumentFlow.tsx`

### Props
```typescript
interface ComplianceDocumentFlowProps {
  open: boolean;                    // Dialog open state
  onOpenChange: (open: boolean) => void;
  document?: ComplianceDocument;    // Optional document for view/edit mode
  mode?: "view" | "upload" | "edit"; // Operation mode
}

interface ComplianceDocument {
  id: string;
  name: string;
  type: string;                    // policy, procedure, certification, etc.
  description: string;
  uploadDate: string;
  expiryDate: string;
  status: string;                  // active, expiring, expired
  uploadedBy: string;
  size: string;
  lastModified: string;
  version: string;
  complianceLevel: string;         // standard, critical, high, medium
  tags: string[];
  category: string;
  viewCount?: number;
  downloadCount?: number;
  notificationDays?: string;
}
```

### User Interactions
- **View Mode**:
  - View all document details and metadata
  - Download document
  - Preview document
  - Edit document
  - Delete document
  - See expiry warnings

- **Upload Mode** (3-step wizard):
  1. **Document Information**: Name, type, compliance level, expiry date, description
  2. **Upload & Metadata**: File upload, category, tags
  3. **Review & Confirm**: Review all details before final upload

- **Edit Mode**:
  - Modify document information
  - Update metadata
  - Save changes

### State Management
- `currentStep`: Upload wizard step (1-3)
- `documentData`: Object containing all document fields
  - `name`, `type`, `description`, `expiryDate`
  - `tags`, `category`, `complianceLevel`
  - `notificationDays`
  - `file`: File object for upload

### Related Flows
- Called by: Document management screens
- Calls: None (uses UnifiedDialog component)

### Key Features
- **6 Document Types**:
  1. Policy Document
  2. Procedure Manual
  3. Certification
  4. Training Material
  5. Audit Report
  6. Regulatory Document

- **4 Compliance Levels**:
  - Standard (blue)
  - Critical (red)
  - High (orange)
  - Medium (yellow)

- **Document Statuses**:
  - Active (green)
  - Expiring (yellow)
  - Expired (red)

- **Expiry Management**:
  - Expiry date tracking
  - Notification days before expiry
  - Visual warnings for expiring/expired documents
  - Automatic status updates

- **Metadata Tracking**:
  - Upload date and user
  - Last modified date
  - Version number
  - File size
  - View and download counts
  - Tags and categories

- **File Support**:
  - PDF, DOC, DOCX, TXT, XLS, XLSX
  - Maximum 10MB file size

---

## DocumentViewerFlow

### Purpose
Advanced document viewer with zoom, rotation, annotations, search, and collaboration features. Supports multi-page documents with thumbnail navigation.

### Location
`src/components/flows/document/DocumentViewerFlow.tsx`

### Props
```typescript
interface DocumentViewerFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  documentData?: DocumentData;
  isFullscreen?: boolean;
  onFullscreenChange?: (fullscreen: boolean) => void;
}

interface DocumentData {
  id?: string;
  fileName?: string;
  merchant?: string;
  category?: string;
  fileSize?: string;
  uploadDate?: string;
  totalPages?: number;
  currentVersion?: string;
}
```

### User Interactions
- **Navigation**:
  - Previous/next page buttons
  - Direct page input
  - Page thumbnails (clickable)

- **Zoom Controls**:
  - Zoom in/out buttons
  - Zoom level display (25%-200%)
  - Rotate document (90° increments)

- **View Modes**:
  - Single page
  - Continuous scroll
  - Spread (two-page)

- **Annotation Tools** (non-fulfillment staff only):
  - Highlight text
  - Add comments
  - Flag sections
  - Toggle annotation visibility
  - Add, edit, delete, resolve annotations

- **Actions**:
  - Download document
  - Print document
  - Share document
  - Toggle sidebar
  - Fullscreen mode

### State Management
- `zoomLevel`: Number (25-200, default 100)
- `currentPage`: Number (1 to totalPages)
- `rotation`: Number (0, 90, 180, 270)
- `viewMode`: 'single' | 'continuous' | 'spread'
- `showAnnotations`: Boolean
- `isAnnotating`: Boolean
- `annotationType`: 'highlight' | 'comment' | 'flag'
- `annotations`: Array of annotation objects
- `selectedAnnotation`: String (annotation ID) or null
- `searchTerm`: String
- `searchResults`: Array of search result objects
- `showSidebar`: Boolean
- `isEditing`: Boolean
- `newComment`: String

### Related Flows
- Called by: Document management screens, compliance flows
- Calls: None

### Key Features
- **Comprehensive Toolbar**:
  - Page navigation (previous, current/total, next)
  - Zoom controls (out, level display, in)
  - View controls (rotate, fullscreen)
  - View mode toggle (single, continuous, spread)
  - Annotation tools (highlight, comment, flag, show/hide)
  - Action buttons (download, print, share)
  - Sidebar toggle

- **Annotation System**:
  - 3 annotation types (highlight, comment, flag)
  - Position-based overlay on document
  - Author and timestamp tracking
  - Resolved/unresolved status
  - Per-page annotation display
  - Annotation list in sidebar
  - Direct navigation to annotations

- **Sidebar Features**:
  - Document information (file name, size, pages, version)
  - Annotations list with filters
  - Page thumbnails for quick navigation
  - Click-to-jump navigation

- **Document Display**:
  - A4 aspect ratio (595x842px)
  - Scalable with zoom
  - Rotatable view
  - Mock business license content
  - Page-specific content rendering

- **Permissions**:
  - Annotation tools restricted to non-fulfillment staff
  - All users can view annotations
  - Role-based action controls

---

## HardwareReceivingFlow

### Purpose
Comprehensive multi-step workflow for receiving hardware inventory with barcode scanning, quality inspection, location assignment, and digital signature confirmation.

### Location
`src/components/flows/document/HardwareReceivingFlow.tsx`

### Props
```typescript
interface HardwareReceivingFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions

**7-Step Workflow**:

1. **Shipment Information**:
   - Enter PO/reference number
   - Select supplier
   - Set expected delivery date
   - Upload packing slip (optional)
   - Upload invoice (optional)

2. **Scan Items** (3 scan modes):
   - **Barcode**: Scan with barcode scanner
   - **Manual**: Search by SKU or name
   - **Bulk CSV**: Upload CSV file or paste data

3. **Verify Item Details**:
   - Review scanned item
   - Confirm/adjust received quantity
   - Enter serial numbers (for trackable items)
   - View merchant information
   - Check for quantity discrepancies

4. **Quality Inspection**:
   - Select condition (New, Damaged)
   - For damaged items:
     - Describe damage
     - Capture photos
     - Choose: Return to supplier or Continue with damage report

5. **Location Assignment**:
   - Select warehouse location
   - View location details (zone, capacity)
   - Assign item to storage location

6. **Confirmation**:
   - Review receiving summary
   - Add optional notes
   - Provide digital signature
   - Confirm receiving

7. **Complete**:
   - View processed item summary
   - Session summary (all received items)
   - Export session report (CSV)
   - Receive another item or finish

### State Management
- `currentStep`: FlowStep ('shipment' | 'scan' | 'verify' | 'condition' | 'location' | 'confirm' | 'complete')
- `scanMode`: 'barcode' | 'manual' | 'camera' | 'bulk'
- `isScanning`: Boolean
- `currentItem`: ReceivingItem object or null
- `receivingSession`: Array of processed ReceivingItem objects
- `searchQuery`: String
- `notes`: String
- `selectedLocation`: String
- `shipmentInfo`: Object with referenceNumber, supplier, expectedDate, files
- `serialNumberInput`: String
- `photoCaptures`: Array of photo URLs
- `signature`: String (base64 data URL)
- `isDrawingSignature`: Boolean
- `bulkItems`: String (CSV content)
- `pendingItems`: Array of expected ReceivingItem objects

### Related Flows
- Called by: Inventory management screens
- Calls: None (standalone workflow)

### Key Features
- **3 Scanning Modes**:
  1. **Barcode**: Automated scanning with visual feedback
  2. **Manual**: Search by SKU or item name with autocomplete
  3. **Bulk CSV**: Mass import with template download

- **Quality Control**:
  - Condition assessment (New, Damaged)
  - Photo capture for damage documentation
  - Damage description required
  - Return to supplier option

- **Serial Number Tracking**:
  - Optional for all items
  - Required for POS terminals
  - Add/remove serial numbers
  - Badge display of captured serials

- **Location Management**:
  - 5 warehouse locations
  - Zone and capacity information
  - Visual selection with details

- **Digital Signature**:
  - Canvas-based signature capture
  - Touch and mouse support
  - Clear and redraw capability
  - Required for confirmation

- **Session Management**:
  - Track all items received in session
  - Session summary with export
  - CSV report generation
  - Receive multiple items in one session

- **File Handling**:
  - Packing slip upload (PDF, JPG, PNG)
  - Invoice upload (PDF, JPG, PNG)
  - CSV bulk import
  - Template download
  - Photo capture for damage

- **Progress Tracking**:
  - 7-step progress bar
  - Step indicators
  - Clear workflow visualization

- **Mock Data**:
  - 3 receiving items (Card Reader, POS Terminal, Stand)
  - Multiple merchants
  - Status tracking (pending, partial, completed)

---

## Domain Summary

### Purpose and Scope
The **document** domain is the comprehensive system for:
- **Audit Logging**: Complete system activity tracking and analysis
- **Compliance Management**: Document lifecycle and expiry tracking
- **Document Viewing**: Advanced viewing with annotations and collaboration
- **Inventory Receiving**: Physical hardware intake and quality control

### User Roles and Access
- **Super Admin**: Full access to all features including investigation tools, IP blocking, user suspension
- **Warehouse Manager**: Access to most features, limited security actions
- **Fulfillment Staff**: View-only access to audit logs, no annotation tools, basic receiving

### Common Patterns

**Export Capabilities**:
- Multiple formats (CSV, JSON, XLSX, PDF)
- Comprehensive filtering
- Field selection
- Progress tracking

**Filtering**:
- Date ranges (preset and custom)
- Multi-category filters
- Active filter counts
- Quick filter presets

**Document Operations**:
- View, edit, upload, download
- Version tracking
- Metadata management
- Expiry notifications

**Workflow Management**:
- Multi-step wizards
- Progress indicators
- Step validation
- Save/cancel at each step

### Integration Points
- **Inventory System**: Receiving flow updates inventory
- **User Management**: Audit logs track user actions
- **Order Management**: Audit logs track order changes
- **Compliance System**: Document management supports regulatory requirements

### Data Models

**AuditLog**:
- Core fields: id, timestamp, user, action, resource
- Security: ipAddress, userAgent, sessionId, severity
- Technical: apiEndpoint, method, statusCode, responseTime
- Context: location, deviceInfo, geolocation, metadata

**ComplianceDocument**:
- Core: id, name, type, category, status
- Lifecycle: uploadDate, expiryDate, lastModified, version
- Metadata: complianceLevel, tags, description
- Usage: viewCount, downloadCount, uploadedBy

**ReceivingItem**:
- Product: sku, name, category
- Quantities: expectedQuantity, receivedQuantity
- Quality: condition, damageDescription, photos
- Location: warehouseLocation
- Tracking: serialNumbers, merchantId, orderNumber, status

### Security Features
- **Audit Trail**: Comprehensive logging of all actions
- **Compliance Checks**: GDPR, SOX, HIPAA, PCI DSS validation
- **Risk Scoring**: Automated threat assessment
- **Investigation Tools**: Evidence collection, case management
- **Role-Based Access**: Different capabilities per user role
- **Digital Signatures**: Non-repudiation for receiving confirmations

### Reporting and Analytics
- **Audit Log Export**: Multiple formats for analysis
- **Session Reports**: Receiving activity summaries
- **Compliance Reports**: Document status and expiry tracking
- **Security Analysis**: Threat indicators and risk assessments
- **Performance Metrics**: API response times, system health

### Best Practices
1. **Always capture signatures** for receiving confirmations
2. **Photograph damage** before accepting damaged items
3. **Track serial numbers** for high-value items
4. **Set expiry notifications** for compliance documents
5. **Regular audit log reviews** for security monitoring
6. **Export audit logs** regularly for backup
7. **Document annotations** for collaboration and review
8. **Use bulk import** for large receiving operations

---

**Last Updated**: 2025-01-15
**Documentation Version**: 1.0
**Total Flows Documented**: 7
