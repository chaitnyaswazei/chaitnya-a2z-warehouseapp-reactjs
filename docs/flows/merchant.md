# Merchant Flows Documentation

## Overview

The Merchant Flows domain encompasses all document management, monitoring, and review workflows for merchant onboarding and ongoing document management within the A2Z POS Warehouse Application. This domain handles the complete lifecycle of merchant documents from upload through categorization, review, monitoring, and final approval or rejection.

**Domain Scope**: Document management, merchant onboarding, compliance verification, and real-time monitoring of document processing workflows.

**Primary Users**: Super Admins, Warehouse Managers, Merchant Managers, Fulfillment Staff

---

## Table of Contents

1. [MerchantCategoriesFlow](#merchantcategoriesflow)
2. [MerchantFilterFlow](#merchantfilterflow)
3. [MerchantMonitorFlow](#merchantmonitorflow)
4. [MerchantReviewDocumentFlow](#merchantreviewdocumentflow)
5. [MerchantUploadDocumentFlow](#merchantuploaddocumentflow)
6. [MerchantUploadsFlow](#merchantuploadsflow)
7. [MerchantViewDocumentFlow](#merchantviewdocumentflow)
8. [Domain Summary](#domain-summary)

---

## MerchantCategoriesFlow

### Purpose
Provides comprehensive management of document categories and subcategories, allowing administrators to configure, monitor, and analyze document classification systems for merchant onboarding and ongoing operations.

### Location
`src/components/flows/merchant/MerchantCategoriesFlow.tsx`

### Props

```typescript
interface MerchantCategoriesFlowProps {
  onBack: () => void;        // Navigation callback to previous screen
  onClose: () => void;       // Callback to close the flow
  currentRole: UserRole;     // Current user's role for permission control
}
```

### User Interactions

#### Tab Navigation
- **Overview Tab**: Browse categories in grid or list view with search, filter, and sort capabilities
- **Details Tab**: View and edit detailed category configuration and subcategories
- **Analytics Tab**: Monitor category performance metrics and approval rates

#### Category Management
1. **Viewing Categories**
   - Grid view: Visual cards with icons, colors, and key metrics
   - List view: Compact table format with essential information
   - Search: Filter by category name or description
   - Status filter: Filter by active/inactive status
   - Sort: Alphabetical ascending/descending

2. **Category Selection**
   - Click any category card to view detailed information
   - Automatic transition to Details tab with full category configuration

3. **Editing Categories** (Admin roles only)
   - Toggle edit mode to modify category settings
   - Update name, description, file size limits
   - Configure allowed file formats
   - Enable/disable auto-approval
   - Set review requirements
   - Manage subcategories (add, edit, delete)

4. **Category Statistics**
   - Total categories, active categories count
   - Total documents across all categories
   - Average approval rate
   - Per-category metrics: document count, approval rate, processing time

### State Management

```typescript
// View and filtering state
const [activeTab, setActiveTab] = useState<"overview" | "details" | "analytics">("overview");
const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
const [searchTerm, setSearchTerm] = useState("");
const [statusFilter, setStatusFilter] = useState("all");
const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

// Selection and editing state
const [selectedCategory, setSelectedCategory] = useState<any>(null);
const [editing, setEditing] = useState(false);
const [saving, setSaving] = useState(false);
```

### Category Data Structure

```typescript
interface Category {
  id: string;                     // Unique identifier (e.g., "CAT-001")
  name: string;                   // Display name
  description: string;            // Purpose description
  documentCount: number;          // Total documents in category
  subcategories: string[];        // Array of subcategory names
  status: "active" | "inactive";  // Category status
  averageProcessingTime: string;  // e.g., "2.4 hours"
  approvalRate: number;           // Percentage (0-100)
  lastUpdated: string;            // ISO date string
  color: string;                  // UI color scheme identifier
  requiredForOnboarding: boolean; // If true, required for merchant setup
  autoApprovalEnabled: boolean;   // If true, auto-approve qualifying documents
  maxFileSize: string;            // e.g., "10 MB"
  allowedFormats: string[];       // e.g., ["PDF", "DOC", "DOCX"]
  reviewRequired: boolean;        // If true, requires manual review
}
```

### Related Flows

- **MerchantUploadDocumentFlow**: Uses categories for document classification
- **MerchantFilterFlow**: Filters by category
- **MerchantViewDocumentFlow**: Displays category information
- **MerchantReviewDocumentFlow**: Categories determine review requirements

---

## MerchantFilterFlow

### Purpose
Provides advanced filtering capabilities for documents and uploads, allowing users to narrow down large datasets based on multiple criteria including status, category, priority, date ranges, file types, and uploaders.

### Location
`src/components/flows/merchant/MerchantFilterFlow.tsx`

### Props

```typescript
interface MerchantFilterFlowProps {
  onBack: () => void;                          // Navigation callback
  onClose: () => void;                         // Close callback
  currentRole: UserRole;                       // User role for permissions
  onApplyFilters: (filters: FilterState) => void; // Callback with selected filters
}
```

### User Interactions

#### Quick Filters
- Pre-configured filter buttons for common scenarios:
  - Pending Review documents
  - High Priority documents
  - Business Documents category
- Single-click activation/deactivation

#### Advanced Filters

1. **Status Filter**
   - Pending Review (with count)
   - Processing (with count)
   - Approved (with count)
   - Rejected (with count)
   - Multi-select checkboxes

2. **Category Filter**
   - Business Documents
   - Tax Documents
   - Store Images
   - Insurance Documents
   - Product Images
   - Legal Documents
   - Financial Records
   - Multi-select with document counts

3. **Priority Filter**
   - High (red badge with count)
   - Medium (orange badge with count)
   - Low (green badge with count)
   - Multi-select checkboxes

4. **Merchant Selection**
   - Dropdown selector with all available merchants
   - Single merchant selection

5. **Date Range Filter**
   - Start date picker
   - End date picker
   - Filter by upload date range

6. **File Type Filter**
   - Documents (PDF, DOC) with count
   - Images (JPG, PNG) with count
   - Archives (ZIP, RAR) with count
   - Multi-select checkboxes

7. **Uploaded By Filter**
   - List of system users
   - Multi-select with upload counts per user

#### Filter Management
- **Active Filters Summary**: Displays count of active filters with clear all option
- **Clear All**: Reset all filters to default state
- **Apply Filters**: Execute filter and close dialog, passing FilterState to parent

### State Management

```typescript
interface FilterState {
  status: string[];          // Array of selected statuses
  category: string[];        // Array of selected categories
  priority: string[];        // Array of selected priorities
  merchant: string;          // Single merchant ID or empty string
  dateRange: {
    start: string | null;    // ISO date string or null
    end: string | null;      // ISO date string or null
  };
  fileType: string[];        // Array of selected file types
  uploadedBy: string[];      // Array of uploader user IDs
  reviewedBy: string[];      // Array of reviewer user IDs
}

const [filters, setFilters] = useState<FilterState>({ /* default values */ });
const [activeFiltersCount, setActiveFiltersCount] = useState(0);
```

### Related Flows

- **MerchantUploadsFlow**: Receives and applies filter results
- **MerchantMonitorFlow**: Can filter real-time monitoring data
- **MerchantCategoriesFlow**: Categories inform filter options

---

## MerchantMonitorFlow

### Purpose
Real-time monitoring dashboard for document processing pipelines, system health metrics, alerts management, and performance analytics. Provides visibility into the entire document processing system with live updates and alert resolution capabilities.

### Location
`src/components/flows/merchant/MerchantMonitorFlow.tsx`

### Props

```typescript
interface MerchantMonitorFlowProps {
  onBack: () => void;           // Navigation callback
  onClose: () => void;          // Close callback
  currentRole: UserRole;        // User role for permissions
  uploadData?: UploadData;      // Optional upload context data
}
```

### User Interactions

#### Real-time Tab

1. **System Status Overview**
   - Active Processes count with trend
   - Queue Length indicator
   - Throughput metrics (docs/min)
   - Error Rate percentage

2. **Processing Queue**
   - Live list of documents being processed
   - Per-document information:
     - File name, merchant, size
     - Current status (processing, queued, completed)
     - Processing stage (virus-scan, extraction, etc.)
     - Progress percentage with estimated completion time
     - Queue position number
   - Real-time progress bars
   - Auto-refresh with live badge indicator

3. **Live Event Stream**
   - Chronological feed of processing events
   - Event types: processing, upload, completion, error
   - Color-coded severity: info (blue), success (green), error (red)
   - Timestamp and detailed description for each event

4. **Monitoring Controls**
   - Pause/Resume live monitoring
   - Manual refresh button
   - Live status indicator

#### System Health Tab

1. **System Metrics**
   - CPU Usage with progress bar
   - Memory Usage with progress bar
   - Storage Usage with progress bar (alerts at 78%+)
   - Network I/O with progress bar

2. **Service Status**
   - Upload Service (uptime percentage)
   - Processing Engine (uptime percentage)
   - Virus Scanner (uptime percentage)
   - Document Parser (uptime percentage)
   - Review Queue (uptime percentage)
   - Notification Service (uptime percentage)
   - Status badges: healthy (green), degraded (yellow), down (red)

3. **Performance Metrics**
   - System Uptime percentage
   - Average Processing Time
   - Current Throughput
   - 24-hour Error Rate
   - Queue Backlog size

#### Alerts Tab

1. **Alert Settings**
   - Toggle real-time alerts
   - Enable/disable email notifications
   - Enable/disable SMS alerts for critical issues

2. **Active Alerts**
   - High-priority system alerts requiring attention
   - Alert information:
     - Title and description
     - Severity level (info, warning, error)
     - System affected
     - Recommended action
     - Timestamp
   - Alert Actions:
     - Mark Resolved: Opens AlertResolutionFlow
     - Contact Support: Opens AlertSupportFlow

3. **Alert History**
   - Complete list of past alerts with resolved status
   - Filter by resolved/active status

#### Analytics Tab

1. **Processing Trends**
   - Visual chart placeholder for processing trends over time
   - Today's processing count
   - Success rate percentage

2. **Performance Goals**
   - Daily Processing Target with progress (e.g., 67/85)
   - SLA Compliance percentage
   - Error Rate Goal tracking
   - Throughput Goal monitoring
   - Progress bars for each metric

3. **System Analytics**
   - Documents Processed Today
   - Average Processing Time
   - Overall Success Rate

### State Management

```typescript
const [activeTab, setActiveTab] = useState<"realtime" | "health" | "alerts" | "analytics">("realtime");
const [monitoringActive, setMonitoringActive] = useState(true);
const [refreshing, setRefreshing] = useState(false);
const [alertsEnabled, setAlertsEnabled] = useState(true);
const [currentFlow, setCurrentFlow] = useState<FlowStep>('monitor');
const [selectedAlert, setSelectedAlert] = useState<AlertData | null>(null);

// Flow navigation
type FlowStep = 'monitor' | 'alert-resolution' | 'alert-support';
```

### Alert Data Structure

```typescript
interface AlertData {
  id: number;
  timestamp: string;
  title: string;
  description: string;
  severity: "info" | "warning" | "error";
  resolved: boolean;
  action: string;                    // Recommended action
  systemAffected: string;            // Which system/service
  priority: "low" | "medium" | "high";
  category: string;                  // Performance, Storage, Processing, etc.
  occurrenceCount: number;           // How many times occurred
  lastOccurrence: string;
  firstOccurrence: string;
  affectedUsers: number;
  estimatedImpact: string;           // Low, Medium, High
  relatedMetrics: Record<string, string | number>;
}
```

### Related Flows

- **AlertResolutionFlow**: Launched when marking alert as resolved
- **AlertSupportFlow**: Launched when contacting support about alert
- **MerchantUploadDocumentFlow**: Monitors upload processing
- **MerchantCategoriesFlow**: Category performance analytics

---

## MerchantReviewDocumentFlow

### Purpose
Multi-step workflow for reviewing uploaded documents, allowing authorized users to preview documents, make approval/rejection decisions, and submit reviews with notes. Includes document viewer integration and completion confirmation.

### Location
`src/components/flows/merchant/MerchantReviewDocumentFlow.tsx`

### Props

```typescript
interface MerchantReviewDocumentFlowProps {
  onBack: () => void;           // Navigation callback
  onClose: () => void;          // Close callback
  currentRole: UserRole;        // User role for permissions
  uploadData?: UploadData;      // Optional upload document data
}
```

### User Interactions

#### Step 1: Document Preview

1. **Document Information Card**
   - File name with file type icon
   - Status badge (Pending Review)
   - Priority badge (High/Medium/Low)
   - Category and file size
   - Upload details: uploader name, date, merchant
   - Description text
   - Upload notes (if any, highlighted in blue)

2. **Document Actions**
   - Download button: Download document file
   - View Document button: Opens DocumentViewerFlow for detailed examination

#### Step 2: Review Form

1. **Review Decision Selection**
   - **Approve Button** (green):
     - Large button with checkmark icon
     - Optional review notes
   - **Reject Button** (red):
     - Large button with X icon
     - Required review notes (validated)

2. **Review Notes**
   - Text area for reviewer comments
   - Required when rejecting (validation enforced)
   - Optional when approving
   - Contextual placeholder text based on decision

3. **Rejection Warning**
   - Alert shown when reject is selected
   - Explains merchant will be notified
   - Can resubmit with corrections

4. **Document Summary**
   - File information recap
   - Merchant and category display
   - Priority badge

#### Step 3: Review Complete

1. **Success Confirmation**
   - Large success/rejection icon (green checkmark or red X)
   - Confirmation message with file name
   - Outcome description
   - Next steps list:
     - Merchant notification sent
     - Review notes saved
     - Document availability (approved) or resubmission option (rejected)

2. **Review Summary Card**
   - Decision badge (Approved/Rejected)
   - Reviewer name (based on role)
   - Review notes display

### State Management

```typescript
type ReviewStep = 'document-preview' | 'review-form' | 'review-complete' | 'document-viewer' | 'fullscreen-viewer';

const [currentStep, setCurrentStep] = useState<ReviewStep>('document-preview');
const [reviewDecision, setReviewDecision] = useState<'approve' | 'reject' | null>(null);
const [reviewNotes, setReviewNotes] = useState("");
const [isSubmitting, setIsSubmitting] = useState(false);
const [isFullscreenViewer, setIsFullscreenViewer] = useState(false);
```

### Upload Data Structure

```typescript
interface UploadData {
  id: string;                  // Upload ID
  merchant: string;            // Merchant name
  fileName: string;            // Original file name
  fileType: string;            // document, image, archive
  fileSize: string;            // e.g., "2.4 MB"
  uploadedBy: string;          // Uploader name
  uploadDate: string;          // Relative or absolute date
  status: string;              // pending-review, approved, rejected
  category: string;            // Document category
  description: string;         // Purpose description
  priority: string;            // high, medium, low
  merchantId: string;          // Merchant identifier
  uploadNotes?: string;        // Optional notes from uploader
}
```

### Validation Rules

- Approval decision must be selected before proceeding to review form
- Rejection requires non-empty review notes
- Submit button disabled until all requirements met
- Submission includes 2-second API simulation

### Related Flows

- **DocumentViewerFlow**: Integrated for document examination
- **MerchantViewDocumentFlow**: Full document details view
- **MerchantUploadsFlow**: Lists documents pending review
- **MerchantMonitorFlow**: Monitors review processing

---

## MerchantUploadDocumentFlow

### Purpose
Six-step guided workflow for uploading merchant documents with category assignment, metadata entry, and progress tracking. Ensures all required information is collected before upload begins.

### Location
`src/components/flows/merchant/MerchantUploadDocumentFlow.tsx`

### Props

```typescript
interface MerchantUploadDocumentFlowProps {
  onBack: () => void;           // Navigation callback
  onClose: () => void;          // Close callback
  currentRole: UserRole;        // User role for permissions
}
```

### User Interactions

#### Step 1: Select Merchant

1. **Merchant Dropdown**
   - Searchable list of all merchants
   - Display merchant name and status badge
   - Status indicators: active (green), pending (yellow)
   - Selection confirmation alert with merchant name

#### Step 2: File Upload

1. **Drag-and-Drop Zone**
   - Large dropzone with upload icon
   - Drag files or click to browse
   - Accepted formats: PDF, DOC, DOCX, JPG, PNG, ZIP, RAR
   - Maximum file size: 50MB
   - Multiple file selection supported

2. **Selected Files List**
   - Display all selected files with:
     - File type icon (document, image, archive)
     - File name
     - File size
     - Remove button (red trash icon)
   - File count display: "Selected Files (N)"

#### Step 3: Document Details

1. **Per-File Configuration**
   - Each file gets own configuration card
   - File information header with icon and name

2. **Required Fields (per file)**
   - **Category Dropdown**:
     - Business Documents
     - Tax Documents
     - Insurance Documents
     - Store Images
     - Product Images
     - Legal Documents
     - Financial Records
     - Other
   - **Priority Dropdown**:
     - Low
     - Medium
     - High
   - **Description Text Area**:
     - Multi-line text input
     - Describe document content and purpose
     - Required for all files

3. **Validation**
   - Cannot proceed unless all files have category and description

#### Step 4: Review & Submit

1. **Upload Summary**
   - Selected merchant name
   - File count: "Files to Upload (N)"
   - List of files with:
     - File type icon
     - File name
     - Category and priority display

2. **Upload Notes (Optional)**
   - Text area for additional context
   - Applies to entire upload batch

3. **Final Warning**
   - Alert message: Files will be processed immediately after upload

#### Step 5: Upload Progress

1. **Per-File Progress**
   - Individual progress bar for each file
   - File information: name, size
   - Status indicator: uploading, completed
   - Percentage completion
   - Completion icon (green checkmark) when done

2. **Real-time Updates**
   - Progress bars animate during upload
   - Status changes reflected immediately

#### Step 6: Upload Complete

1. **Success Message**
   - Large green checkmark icon
   - Success headline
   - File count confirmation with merchant name
   - Next steps information:
     - Documents in review queue
     - Notification promise
     - Average review time estimate

2. **Uploaded Files List**
   - Summary of all uploaded files
   - File name with icon
   - Category display

### State Management

```typescript
type UploadStep = 'select-merchant' | 'file-upload' | 'document-details' |
                  'review-submit' | 'upload-progress' | 'upload-complete';

const [currentStep, setCurrentStep] = useState<UploadStep>('select-merchant');
const [selectedMerchant, setSelectedMerchant] = useState("");
const [uploadNotes, setUploadNotes] = useState("");
const [files, setFiles] = useState<FileUpload[]>([]);
const [isUploading, setIsUploading] = useState(false);
```

### File Upload Structure

```typescript
interface FileUpload {
  id: string;                              // Unique identifier
  file: File | null;                       // File object
  name: string;                            // File name
  size: string;                            // Formatted size
  type: string;                            // document, image, archive
  category: string;                        // Document category
  description: string;                     // Purpose description
  priority: string;                        // high, medium, low
  status: 'ready' | 'uploading' | 'completed' | 'error';
  progress: number;                        // 0-100
}
```

### Progress Tracking

- Visual progress bar at top shows overall completion
- Step indicator: "Step X of 6"
- Percentage complete: calculated based on current step
- Footer navigation:
  - Previous button (except first step and during upload)
  - Next button (disabled if validation fails)
  - Changes to "Start Upload" on review step

### Related Flows

- **MerchantCategoriesFlow**: Provides category options
- **MerchantMonitorFlow**: Monitors upload processing
- **MerchantUploadsFlow**: Displays upload results
- **MerchantReviewDocumentFlow**: Reviews uploaded documents

---

## MerchantUploadsFlow

### Purpose
Simple list view of recent merchant document uploads with status tracking, providing quick access to view and download uploaded files. Acts as a high-level overview of upload activity.

### Location
`src/components/flows/merchant/MerchantUploadsFlow.tsx`

### Props

```typescript
interface MerchantUploadsFlowProps {
  onBack: () => void;           // Navigation callback
  onClose: () => void;          // Close callback
  currentRole: UserRole;        // User role for permissions
}
```

### User Interactions

#### Header Actions
- **Upload New Button**: Opens MerchantUploadDocumentFlow
  - Gradient blue-to-indigo button
  - Upload icon
  - Always visible for authorized users

#### Upload List Display

1. **Upload Card (per upload)**
   - File type icon (document, spreadsheet, etc.)
   - File name as header
   - Status badge with icon:
     - Processed: green with checkmark
     - Processing: blue with clock
     - Failed: red with X
   - Upload information:
     - Merchant name
     - Upload type/category
     - Upload timestamp
     - File size
   - Action buttons:
     - View: Eye icon, opens document viewer
     - Download: Download icon, downloads file

2. **Processing Indicator**
   - Progress bar for files in "processing" status
   - Percentage complete display
   - Text: "Processing... X% complete"

### Upload Data Structure

```typescript
interface Upload {
  id: string;              // Upload identifier
  filename: string;        // Original file name
  merchant: string;        // Merchant name
  uploadedAt: string;      // ISO timestamp
  status: string;          // processed, processing, failed
  size: string;            // Formatted file size
  type: string;            // Document type/category
}
```

### Status Color Coding

- **Processed**: Green background, green text, checkmark icon
- **Processing**: Blue background, blue text, clock icon
- **Failed**: Red background, red text, X icon

### Related Flows

- **MerchantUploadDocumentFlow**: Launched from "Upload New" button
- **MerchantViewDocumentFlow**: Launched from "View" action
- **MerchantMonitorFlow**: Provides detailed processing status

---

## MerchantViewDocumentFlow

### Purpose
Comprehensive document viewer with multi-tab interface for viewing document content, metadata, compliance checks, version history, review history, and annotations. Provides complete document lifecycle visibility with inline approval/rejection capabilities.

### Location
`src/components/flows/merchant/MerchantViewDocumentFlow.tsx`

### Props

```typescript
interface MerchantViewDocumentFlowProps {
  onBack: () => void;              // Navigation callback
  onClose: () => void;             // Close callback
  currentRole: UserRole;           // User role for permissions
  documentData?: DocumentData;     // Optional document data
}
```

### User Interactions

#### Header Controls

1. **Document Title Area**
   - File name as main title
   - Subtitle: Merchant name and category
   - Eye icon in gradient badge

2. **Quick Actions** (if pending review and authorized)
   - Reject button: Red outline with X icon
   - Approve button: Gradient blue with checkmark icon
   - Triggers review mode banner

#### Review Mode Banner
- Appears when approve/reject clicked
- Color-coded: green for approve, red for reject
- Shows decision being made
- Actions:
  - Cancel: Return to normal mode
  - Confirm button: Submit decision with save animation

#### Viewer Tab

1. **Document Controls**
   - **Zoom Controls**:
     - Zoom Out button (-)
     - Current zoom percentage (25-200%)
     - Zoom In button (+)
   - **View Controls**:
     - Rotate document (rotate icon)
     - Full-screen mode (maximize icon) - opens DocumentViewerDialog
   - **Export Controls**:
     - Download button
     - Print button
     - Share button

2. **Document Viewer**
   - Centered document preview with zoom support
   - Simulated document content showing business license
   - Interactive annotations overlay:
     - Yellow highlights for verification notes
     - Red flags for critical items
     - Hover to see annotation comments
   - Click-to-expand overlay: Opens full DocumentViewerDialog

3. **Annotations & Comments Panel**
   - List of all annotations with:
     - Type badge (highlight, flag)
     - Reviewer name
     - Timestamp
     - Comment text
     - Resolved status with badge or resolve button
   - Add Annotation button (admin only)

#### Details Tab

1. **Document Information Card**
   - File metadata:
     - File name, size, category, subcategory, priority
     - Uploaded by, upload date, processing stage
     - Security level with shield icon
     - Tags as small badges

2. **Merchant Information Card**
   - Merchant details:
     - Merchant name
     - Contact email
     - Phone number
     - Document number
     - Issuing authority
     - Expiration date

3. **Extracted Data Card**
   - AI/OCR extracted information
   - Confidence percentage badge
   - Grid layout of extracted fields:
     - Business name, license number
     - Issue/expiration dates
     - Issuing authority
     - Business address, type
     - Status indicator
   - Color-coded by confidence level

#### Compliance Tab

1. **Compliance Status Overview**
   - Three metric cards:
     - Checks Passed (green): Count
     - Warnings (yellow): Count
     - Failed Checks (red): Count

2. **Compliance Checks List**
   - Per-check information:
     - Status icon (checkmark, warning, X)
     - Check name
     - Details description
     - Status badge
   - Checks include:
     - Document Format Validation
     - OCR Text Extraction
     - Expiration Date Check
     - Security Verification
     - Issuing Authority Validation
     - Business Name Match

3. **Security & Integrity Card**
   - File checksum display
   - Virus scan result (clean badge)
   - Digital signature verification
   - Access level badge

#### History Tab

1. **Version History**
   - List of all document versions
   - Per-version information:
     - Version number
     - Current badge (if applicable)
     - Upload date and uploader
     - Changes description
     - File size

2. **Review History**
   - Chronological review records
   - Per-review information:
     - Reviewer name
     - Decision badge (approved, flagged, rejected)
     - Confidence percentage
     - Review date
     - Review notes

### State Management

```typescript
const [activeTab, setActiveTab] = useState<"viewer" | "details" | "compliance" | "history">("viewer");
const [zoomLevel, setZoomLevel] = useState(100);
const [reviewMode, setReviewMode] = useState(false);
const [saving, setSaving] = useState(false);
const [approvalDecision, setApprovalDecision] = useState<"approve" | "reject" | null>(null);
const [showDocumentViewer, setShowDocumentViewer] = useState(false);
```

### Document Data Structure

```typescript
interface DocumentData {
  id: string;
  uploadId: string;
  fileName: string;
  fileType: string;              // document, image, archive
  fileSize: string;
  merchant: string;
  merchantContact: string;
  merchantPhone: string;
  category: string;
  subcategory: string;
  uploadedBy: string;
  uploadDate: string;
  status: string;                // pending-review, approved, rejected
  priority: string;              // high, medium, low
  description: string;
  reviewNotes: string | null;
  expirationDate?: string;
  issueDate?: string;
  issuingAuthority?: string;
  documentNumber?: string;
  securityLevel?: string;
  tags?: string[];
  checksum?: string;             // File integrity hash
  ocrText?: string;              // Extracted text
  processingStage?: string;      // Current processing stage
}
```

### Annotation Structure

```typescript
interface Annotation {
  id: string;
  x: number;                     // X position on document
  y: number;                     // Y position on document
  width: number;                 // Highlight width
  height: number;                // Highlight height
  type: "highlight" | "flag";    // Annotation type
  comment: string;               // Annotation text
  reviewer: string;              // Who created it
  timestamp: string;             // When created
  resolved: boolean;             // Resolution status
}
```

### Related Flows

- **DocumentViewerDialog**: Full-screen document viewing
- **MerchantReviewDocumentFlow**: Simplified review workflow
- **MerchantUploadsFlow**: Lists documents to view
- **MerchantMonitorFlow**: Links to documents being processed

---

## Domain Summary

### Document Lifecycle

The merchant flows domain handles the complete document lifecycle:

1. **Upload** (MerchantUploadDocumentFlow)
   - Merchant selection
   - File upload with drag-and-drop
   - Metadata assignment (category, priority, description)
   - Batch upload support

2. **Processing** (MerchantMonitorFlow)
   - Real-time queue monitoring
   - Virus scanning
   - OCR extraction
   - Compliance validation
   - Alert management

3. **Review** (MerchantReviewDocumentFlow, MerchantViewDocumentFlow)
   - Document preview
   - Approval/rejection decisions
   - Review notes
   - Annotation support
   - Version tracking

4. **Management** (MerchantCategoriesFlow, MerchantFilterFlow)
   - Category configuration
   - Advanced filtering
   - Analytics and reporting
   - Performance monitoring

5. **Access** (MerchantUploadsFlow)
   - Quick upload list
   - Status tracking
   - Download capabilities

### Key Features

#### Security & Compliance
- File integrity verification (checksums)
- Virus scanning
- Digital signature validation
- Role-based access control
- Security level classification
- Audit trail with version history

#### Intelligence & Automation
- OCR text extraction
- Automated data extraction
- Confidence scoring
- Auto-approval rules (configurable per category)
- Compliance checks automation
- Smart categorization suggestions

#### User Experience
- Multi-view support (grid/list)
- Advanced search and filtering
- Real-time updates and monitoring
- Progress tracking
- Drag-and-drop uploads
- Inline document viewing with zoom
- Annotation and commenting
- Batch operations

#### Monitoring & Analytics
- System health dashboard
- Performance metrics
- Processing queue visibility
- Alert management
- Approval rate tracking
- Processing time analytics
- Category performance metrics

### User Roles & Permissions

| Flow | Super Admin | Warehouse Manager | Merchant Manager | Fulfillment Staff |
|------|------------|-------------------|------------------|-------------------|
| **MerchantCategoriesFlow** | Full edit | Full edit | View only | View only |
| **MerchantFilterFlow** | Full access | Full access | Full access | Full access |
| **MerchantMonitorFlow** | Full access | Full access | View only | View only |
| **MerchantReviewDocumentFlow** | Full access | Full access | Full access | View only |
| **MerchantUploadDocumentFlow** | Full access | Full access | Full access | Limited |
| **MerchantUploadsFlow** | Full access | Full access | Full access | View only |
| **MerchantViewDocumentFlow** | Full access | Full access | Full access | View only |

### Integration Points

#### Internal Components
- **DocumentViewerDialog**: Full-screen document viewer shared across flows
- **AlertResolutionFlow**: Alert resolution from monitoring
- **AlertSupportFlow**: Support contact from monitoring

#### Data Flow
- Categories from MerchantCategoriesFlow feed into upload and filter flows
- Uploads from MerchantUploadDocumentFlow appear in monitoring and upload list
- Filter state from MerchantFilterFlow applies to upload lists and monitoring views
- Review decisions from review flows update document status across all views
- Monitoring data reflects real-time status of uploads and processing

### Technical Architecture

#### State Management Pattern
- Local component state with `useState`
- Prop drilling for callbacks and data
- Step-based navigation with union types
- Controlled form inputs

#### Common UI Patterns
- Card-based layouts with shadcn/ui components
- Tab navigation for multi-view interfaces
- Badge components for status indicators
- Progress bars for async operations
- Color-coded status systems (green/yellow/red)
- Icon-driven actions with Lucide icons

#### Responsive Design
- Grid layouts that adapt to screen size
- Scrollable content areas with fixed headers/footers
- Mobile-friendly button sizes
- Collapsible sections for mobile views

### Performance Considerations

- Real-time updates use polling (configurable intervals)
- Large document lists support pagination
- Image previews use thumbnails
- Heavy processing offloaded to background workers
- Caching for frequently accessed categories and filters

### Future Enhancements

Potential areas for expansion:
- WebSocket integration for true real-time updates
- Advanced OCR with machine learning
- Batch approval workflows
- Document comparison tools
- Enhanced collaboration features
- Mobile app integration
- API webhooks for external integrations
- Advanced analytics dashboards
- Document templates
- Automated compliance reporting

---

**Last Updated**: 2025-11-26
**Version**: 1.0.0
**Maintainer**: A2Z POS Development Team
