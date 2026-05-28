# Support Flows Documentation

**Version:** 1.0.0
**Last Updated:** 2025-01-15
**Domain:** Support & Team Collaboration
**Location:** `src/components/flows/support/`

---

## Table of Contents

1. [Overview](#overview)
2. [Flow Catalog](#flow-catalog)
3. [Detailed Flow Documentation](#detailed-flow-documentation)
   - [LeaveChatComponent](#1-leavechatcomponent)
   - [MobileWorkflowFlow](#2-mobileworkflowflow)
   - [MonitorPicklistFlow](#3-monitorpicklistflow)
   - [PicklistTeamReportFlow](#4-picklistteamreportflow)
   - [SLAComplianceFlow](#5-slacomplianceflow)
   - [SupportFlow](#6-supportflow)
   - [SystemHealthFlow](#7-systemhealthflow)
   - [TeamSupportFlow](#8-teamsupportflow)
   - [ViewCompletedPicklistDetailsFlow](#9-viewcompletedpicklistdetailsflow)
4. [Domain Summary](#domain-summary)
5. [Integration Points](#integration-points)
6. [Best Practices](#best-practices)

---

## Overview

The Support domain provides comprehensive tools for team collaboration, system monitoring, performance tracking, and issue resolution within the A2Z POS Warehouse Management Application. These flows enable:

- Real-time communication and collaboration
- Performance monitoring and analytics
- Quality assurance and compliance tracking
- Team support and knowledge sharing
- System health monitoring
- Mobile-optimized workflows

**Key Features:**
- Real-time monitoring and alerts
- Multi-tab interfaces for organized information
- Role-based access control
- Export and reporting capabilities
- Mobile-first design patterns
- Live data streaming

---

## Flow Catalog

| Flow Name | Purpose | Primary Users | Key Features |
|-----------|---------|---------------|--------------|
| LeaveChatComponent | Employee-manager communication | All roles | Real-time chat, localStorage persistence |
| MobileWorkflowFlow | Mobile order fulfillment | Fulfillment Staff | Step-by-step workflow, SLA timer, scanner integration |
| MonitorPicklistFlow | Real-time picklist monitoring | Managers, Supervisors | Live metrics, issue alerts, equipment tracking |
| PicklistTeamReportFlow | Team performance reporting | Managers, Admins | Custom reports, multiple formats, analytics |
| SLAComplianceFlow | SLA tracking and management | Managers, Admins | Compliance monitoring, rule configuration, alerts |
| SupportFlow | Help desk and ticketing | All roles | Ticket creation, FAQ, support tracking |
| SystemHealthFlow | System monitoring dashboard | IT, Admins | Real-time metrics, service status, security monitoring |
| TeamSupportFlow | Team collaboration hub | All roles | Knowledge base, team directory, ticket system |
| ViewCompletedPicklistDetailsFlow | Completed picklist analysis | All roles | Performance metrics, quality analysis, detailed reporting |

---

## Detailed Flow Documentation

### 1. LeaveChatComponent

**Purpose:** Enables real-time messaging between employees and managers for leave request discussions.

**Location:** `src/components/flows/support/LeaveChatComponent.tsx`

#### Props

```typescript
interface LeaveChatComponentProps {
  leaveId: string;              // Unique leave request identifier
  employeeName: string;         // Name of employee requesting leave
  onClose?: () => void;         // Optional close handler
}
```

#### Key Features

- **Real-time Messaging:** Chat-style interface with message timestamps
- **Local Storage Persistence:** Messages saved to localStorage for offline access
- **Message Validation:** Character limits (500 max) and empty message prevention
- **Auto-scroll:** Automatically scrolls to newest messages
- **Visual Distinction:** Different styling for employee vs. admin messages

#### User Interactions

1. **Viewing Messages:** Scroll through conversation history
2. **Sending Messages:** Type message (max 500 chars) and press Enter or click Send
3. **Character Counter:** Real-time feedback on message length
4. **Message Formatting:** Displays sender name, role, timestamp, and message content

#### State Management

```typescript
const [messages, setMessages] = useState<LeaveMessage[]>([]);
const [newMessage, setNewMessage] = useState("");
```

**Storage Pattern:**
```typescript
// Save to localStorage
localStorage.setItem(`leave-chat-${leaveId}`, JSON.stringify(messages));

// Load from localStorage
const stored = localStorage.getItem(`leave-chat-${leaveId}`);
```

#### Related Flows

- Integrates with Leave Management system
- Used within leave request approval workflows

---

### 2. MobileWorkflowFlow

**Purpose:** Mobile-optimized workflow for order fulfillment with step-by-step guidance.

**Location:** `src/components/flows/support/MobileWorkflowFlow.tsx`

#### Props

```typescript
interface MobileWorkflowFlowProps {
  currentRole: UserRole;
  onBack: () => void;
  onClose: () => void;
}
```

#### Key Features

- **Progressive Workflow:** Four-step process (Start → Pick → Pack → Complete)
- **SLA Timer:** Real-time countdown with visual warnings
- **Scanner Integration:** Simulated barcode scanning with loading states
- **Issue Reporting:** Report item issues with detailed descriptions
- **Progress Tracking:** Visual progress bar and completion percentage
- **Zone-based Organization:** Items organized by warehouse zones

#### Workflow Steps

1. **Start Order:** Initialize fulfillment process
2. **Pick Items:**
   - Scan items using barcode scanner
   - Report issues (missing, damaged, expired, wrong item)
   - Track picked items separately
3. **Pack Items:**
   - Secure packing with protection guidelines
   - Mark items as packed
4. **Complete Order:**
   - Print packing slip
   - Print shipping label
   - Mark as packed and complete

#### User Interactions

- **Scan Item:** Triggers 3-second simulated scan with visual feedback
- **Report Issue:** Opens modal with issue type selection and description
- **Pack Item:** Marks item as securely packed
- **Progress Actions:** Proceed to next workflow step when criteria met

#### State Management

```typescript
const [currentStepIndex, setCurrentStepIndex] = useState(0);
const [items, setItems] = useState<WorkflowItem[]>([...]);
const [workflowSteps, setWorkflowSteps] = useState<WorkflowStep[]>([...]);
const [scannerActive, setScannerActive] = useState(false);
const [issueReport, setIssueReport] = useState({ active: false, itemId: "", description: "" });
const [slaTimer, setSlaTimer] = useState({ minutes: 25, seconds: 30, status: "warning" });
```

#### SLA Logic

```typescript
// SLA Timer countdown
useEffect(() => {
  const timer = setInterval(() => {
    setSlaTimer(prev => {
      if (prev.seconds > 0) {
        return { ...prev, seconds: prev.seconds - 1 };
      } else if (prev.minutes > 0) {
        return { minutes: prev.minutes - 1, seconds: 59, status: prev.status };
      } else {
        return { minutes: 0, seconds: 0, status: "breach" };
      }
    });
  }, 1000);
  return () => clearInterval(timer);
}, []);
```

#### Related Flows

- Integrates with order management system
- Links to MonitorPicklistFlow for real-time tracking
- Connects to inventory system for item verification

---

### 3. MonitorPicklistFlow

**Purpose:** Real-time monitoring dashboard for active picklist operations with comprehensive analytics.

**Location:** `src/components/flows/support/MonitorPicklistFlow.tsx`

#### Props

```typescript
interface MonitorPicklistFlowProps {
  onClose: () => void;
  currentRole: UserRole;
  selectedPicklist: PicklistData;
}
```

#### Key Features

- **Live Mode:** Real-time data updates with pause/resume capability
- **Multi-tab Interface:** Overview, Performance, Live Activity, Issues
- **Performance Metrics:** Pick rate, accuracy, efficiency, error rate
- **Issue Management:** Alert system with severity levels and resolution tracking
- **Equipment Monitoring:** Battery levels, network status, temperature tracking
- **Contact Integration:** Direct communication with pickers (call, message, alert)

#### Tab Structure

1. **Overview Tab:**
   - Progress tracking (completion percentage)
   - Picker information (experience, tasks, efficiency)
   - Equipment status cards
   - Performance summary

2. **Performance Tab:**
   - Performance trends chart
   - Key metrics detail
   - Comparison views (vs. team average, personal best, target SLA)
   - Real-time metrics (items/min, accuracy, avg pick time)

3. **Live Activity Tab:**
   - Activity stream (picks, scans, travel)
   - Action filtering (all, picks only, scans only, travel only)
   - Efficiency percentages per action
   - Timeline view

4. **Issues Tab:**
   - Filterable issue list (by severity, search query)
   - Issue details (type, severity, message, timestamp, impact)
   - Resolution tracking
   - Assignment management

#### User Interactions

- **Pause/Resume Live Mode:** Toggle real-time updates
- **Refresh Data:** Manual data refresh
- **Contact Picker:** Opens PicklistContactPickerFlow dialog
- **Report Equipment Alert:** Opens PicklistEquipmentAlertFlow dialog
- **Resolve Issue:** Opens PicklistIssueResolutionFlow dialog
- **Filter Issues:** Search and filter by priority/severity
- **Export Data:** Download performance reports

#### State Management

```typescript
const [activeTab, setActiveTab] = useState("overview");
const [isLiveMode, setIsLiveMode] = useState(true);
const [lastUpdate, setLastUpdate] = useState(new Date());
const [filterPriority, setFilterPriority] = useState("all");
const [searchQuery, setSearchQuery] = useState("");
const [showContactPicker, setShowContactPicker] = useState(false);
const [showEquipmentAlert, setShowEquipmentAlert] = useState(false);
const [showIssueResolution, setShowIssueResolution] = useState(false);
```

#### Performance Metrics

```typescript
interface PerformanceMetric {
  label: string;        // "Pick Rate", "Accuracy", etc.
  value: string;        // Current value
  change: string;       // Percentage change
  trend: 'up' | 'down' | 'stable';
  color: string;        // Visual color coding
  target?: string;      // Target goal
}
```

#### Issue Alert System

```typescript
interface IssueAlert {
  id: string;
  type: 'delay' | 'quality' | 'equipment' | 'location' | 'safety' | 'inventory';
  severity: 'critical' | 'high' | 'medium' | 'low';
  message: string;
  timestamp: string;
  resolved: boolean;
  assignedTo?: string;
  estimatedResolution?: string;
  impact: string;
}
```

#### Related Flows

- Opens PicklistContactPickerFlow for communication
- Opens PicklistEquipmentAlertFlow for equipment issues
- Opens PicklistIssueResolutionFlow for issue handling
- Integrates with MobileWorkflowFlow for picker's mobile interface
- Links to ViewCompletedPicklistDetailsFlow for historical analysis

---

### 4. PicklistTeamReportFlow

**Purpose:** Generate comprehensive team performance reports with customizable metrics and export options.

**Location:** `src/components/flows/support/PicklistTeamReportFlow.tsx`

#### Props

```typescript
interface PicklistTeamReportFlowProps {
  onClose: () => void;
  currentRole: UserRole;
}
```

#### Key Features

- **Multi-step Wizard:** Configure → Preview → Generate → Complete
- **Flexible Date Ranges:** Today, week, month, quarter, custom
- **Customizable Content:** Choose metrics, charts, analyses to include
- **Team Member Selection:** Select specific team members for report
- **Multiple Export Formats:** PDF, Excel, CSV, PNG
- **Progress Tracking:** Visual progress bar through workflow steps
- **Preview Before Generation:** Review data before final export

#### Report Configuration

```typescript
interface ReportConfig {
  dateRange: string;                    // Time period selection
  customDateFrom: string;               // Custom start date
  customDateTo: string;                 // Custom end date
  format: string;                       // Export format
  includeCharts: boolean;               // Visual charts
  includePersonalData: boolean;         // Individual performance
  includePerformanceMetrics: boolean;   // Team metrics
  includeTaskBreakdown: boolean;        // Task details
  includeEfficiencyAnalysis: boolean;   // Efficiency insights
  includeZoneAnalysis: boolean;         // Zone-based comparison
  includeRecommendations: boolean;      // AI recommendations
  selectedTeamMembers: string[];        // Team members to include
  fileName: string;                     // Output filename
}
```

#### Workflow Steps

1. **Configure Report (Tab View):**
   - **General Tab:** Date range selection
   - **Content Tab:** Choose report sections with checkboxes
   - **Team Tab:** Select team members with efficiency preview
   - **Export Tab:** Choose format and filename

2. **Preview Data:**
   - Report summary card
   - Team performance overview
   - Individual performance list
   - Sample insights preview

3. **Generating:**
   - Progress indicator with stages
   - Simulated multi-step generation process
   - Automatic file download

4. **Completed:**
   - Success message
   - Report statistics
   - Options to generate another or close

#### User Interactions

- **Select Date Range:** Dropdown with predefined and custom options
- **Toggle Content Sections:** Checkboxes for report components
- **Team Member Selection:** Individual selection or select all/clear all
- **Choose Export Format:** Radio-style format selection with descriptions
- **Preview Report:** Review configuration and data before generation
- **Generate Report:** Trigger report creation and download
- **Generate Another:** Return to configuration for new report

#### State Management

```typescript
const [currentStep, setCurrentStep] = useState<FlowStep>('configure-report');
const [reportConfig, setReportConfig] = useState<ReportConfig>({...});
const [isGenerating, setIsGenerating] = useState(false);
const [generationProgress, setGenerationProgress] = useState(0);
const [reportComplete, setReportComplete] = useState(false);
```

#### Report Generation Logic

```typescript
const generateReport = async () => {
  setIsGenerating(true);
  setGenerationProgress(0);
  setCurrentStep('generating');

  const steps = [
    { progress: 15, message: "Collecting team data..." },
    { progress: 30, message: "Analyzing performance metrics..." },
    { progress: 45, message: "Generating charts and graphs..." },
    { progress: 60, message: "Compiling task breakdowns..." },
    { progress: 75, message: "Creating efficiency analysis..." },
    { progress: 90, message: "Finalizing report..." },
    { progress: 100, message: "Report generated successfully!" }
  ];

  for (const step of steps) {
    await new Promise(resolve => setTimeout(resolve, 800));
    setGenerationProgress(step.progress);
  }

  // Simulate file download
  const blob = new Blob(['Sample team report data'], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${reportConfig.fileName}.${reportConfig.format}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  setIsGenerating(false);
  setReportComplete(true);
  setCurrentStep('completed');
};
```

#### Related Flows

- Integrates with MonitorPicklistFlow for real-time metrics
- Uses data from ViewCompletedPicklistDetailsFlow
- Links to performance tracking system

---

### 5. SLAComplianceFlow

**Purpose:** Monitor, track, and manage Service Level Agreement (SLA) compliance across all warehouse operations.

**Location:** `src/components/flows/support/SLAComplianceFlow.tsx`

#### Props

```typescript
interface SLAComplianceFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### Key Features

- **Two-tab Interface:** Overview and SLA Management
- **Comprehensive Metrics:** Compliance rates, cost impact, active violations
- **Category-based Tracking:** Picking, packing, dispatch, delivery, returns
- **SLA Rule Configuration:** Create and edit SLA rules via SLAConfigurationFlow
- **Visual Analytics:** Progress bars, status distribution, performance charts
- **Priority System:** Critical, high, medium, low priority levels
- **Escalation Management:** Track escalation levels and assignments

#### SLA Metric Structure

```typescript
interface SLAMetric {
  id: string;
  category: "picking" | "packing" | "dispatch" | "delivery" | "returns";
  name: string;
  target: number;                      // Target time in minutes
  current: number;                     // Current compliance percentage
  trend: "up" | "down" | "stable";
  timeframe: string;
  status: "exceeding" | "meeting" | "at_risk" | "missing" | "critical";
  breaches: number;
  description: string;
  priority: "low" | "medium" | "high";
  owner: string;
  escalationLevel: number;
  lastBreach: string;
  nextReview: string;
  automatedActions: boolean;
  costImpact: number;
  merchantImpact: "low" | "medium" | "high";
  businessImpact: "low" | "medium" | "high";
  remedyPlan?: string;
  stakeholders: string[];
}
```

#### Overview Tab Components

1. **Executive Summary Cards:**
   - Overall Compliance (percentage)
   - SLAs at Risk (count)
   - Cost Impact (total in dollars)
   - Active Violations (count)

2. **SLA Performance by Category:**
   - Progress bars for each category
   - Average performance percentages
   - Visual category icons

3. **SLA Status Distribution:**
   - Pie chart-style breakdown
   - Count and percentage for each status
   - Color-coded status indicators

4. **Priority SLAs Requiring Attention:**
   - List of at-risk and missing SLAs
   - Sorted by priority
   - Quick view of status and metrics

#### SLA Management Tab

1. **Controls:**
   - Create New SLA button (opens SLAConfigurationFlow)
   - Search functionality
   - Category filter

2. **SLA Rules List:**
   - Card-based layout for each SLA
   - Category and status badges
   - Edit button (opens SLAConfigurationFlow)
   - Metrics display (threshold, compliance, trend)

#### User Interactions

- **View SLA Metrics:** Browse comprehensive SLA statistics
- **Create New SLA:** Opens SLAConfigurationFlow with blank form
- **Edit SLA:** Opens SLAConfigurationFlow with pre-filled data
- **Filter SLAs:** Search and filter by category
- **Track Compliance:** Monitor real-time compliance rates
- **Review Priority Items:** Focus on SLAs needing attention

#### State Management

```typescript
const [activeTab, setActiveTab] = useState("overview");
const [selectedMetric, setSelectedMetric] = useState<SLAMetric | null>(null);
const [filterCategory, setFilterCategory] = useState("all");
const [filterStatus, setFilterStatus] = useState("all");
const [filterPriority, setFilterPriority] = useState("all");
const [searchTerm, setSearchTerm] = useState("");
const [showSLAConfiguration, setShowSLAConfiguration] = useState(false);
const [selectedSLARule, setSelectedSLARule] = useState<any>(null);
```

#### SLA Configuration Integration

```typescript
// Convert SLAMetric to SLAConfigurationFlow format
const handleEditSLA = (metric: SLAMetric) => {
  const slaRule = {
    id: metric.id,
    name: metric.name,
    category: metric.category,
    threshold: Math.round(metric.target),
    escalationLevels: {
      level1: Math.round(metric.target * 0.2),
      level2: Math.round(metric.target * 0.6),
      level3: metric.target
    },
    autoAssignTimeout: Math.round(metric.target * 1.2),
    status: metric.status === "exceeding" || metric.status === "meeting" ? "active" : "paused",
    compliance: metric.current
  };
  setSelectedSLARule(slaRule);
  setShowSLAConfiguration(true);
};
```

#### Color Coding System

- **Exceeding:** Green (above target)
- **Meeting:** Blue (at target)
- **At Risk:** Yellow (approaching breach)
- **Missing:** Red (breached SLA)
- **Critical:** Red with emphasis (severe breach)

#### Related Flows

- Integrates with SLAConfigurationFlow for rule management
- Links to MonitorPicklistFlow for real-time SLA tracking
- Connects to PicklistTeamReportFlow for compliance reporting

---

### 6. SupportFlow

**Purpose:** Comprehensive help desk and support ticketing system accessible to all users.

**Location:** `src/components/flows/support/SupportFlow.tsx`

#### Props

```typescript
interface SupportFlowProps {
  open: boolean;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### Key Features

- **Three-tab Interface:** Contact, My Tickets, FAQ
- **Multi-channel Support:** Phone, email, ticket system
- **Ticket Management:** Create, track, and view support tickets
- **FAQ Search:** Searchable knowledge base
- **Priority System:** Low, medium, high, urgent priorities
- **Category Organization:** Multiple support categories
- **Ticket Tracking:** Status updates and response tracking
- **Detailed Ticket View:** Expandable ticket details with timeline

#### Support Ticket Structure

```typescript
interface SupportTicket {
  id: string;
  subject: string;
  status: string;                  // open, in-progress, resolved, closed
  priority: string;                // low, medium, high, urgent
  category: string;
  createdAt: string;
  updatedAt: string;
  description: string;
  fullDescription: string;
  assignedTo: string;
  lastResponse: string;
  responseTime: string;
  resolution: string | null;
  attachments: string[];
  comments: TicketComment[];
}
```

#### Contact Tab

1. **Quick Contact Options:**
   - Phone Support: +1 (555) 123-4567 (24/7)
   - Email Support: support@a2zpos.com (2-4 hour response)

2. **Support Ticket Form:**
   - Subject (required)
   - Category dropdown (required)
   - Priority selection
   - Email address
   - Detailed description (required)
   - Submit button with validation

#### My Tickets Tab

1. **Ticket List View:**
   - Card-based layout
   - Status and priority badges
   - Brief description
   - Created date and ticket ID
   - View button for details

2. **Ticket Detail View:**
   - Full ticket information
   - Assigned team member
   - Response time tracking
   - Resolution details (if resolved)
   - Attachments list
   - Comments timeline with user avatars
   - Actions (download attachments)

#### FAQ Tab

1. **Search Functionality:**
   - Full-text search across questions, answers, and tags
   - Real-time filtering
   - Result count display

2. **FAQ Card:**
   - Question and answer
   - Category badge
   - Helpful count
   - Tags for related topics
   - Helpful button for user feedback

#### User Interactions

- **Quick Contact:** Click phone or email card to initiate contact
- **Create Ticket:** Fill form and submit with validation
- **View Tickets:** Browse and click to view details
- **Search FAQ:** Type query to filter knowledge base
- **Mark Helpful:** Provide feedback on FAQ articles
- **Download Attachments:** Access ticket attachments
- **Back Navigation:** Return from ticket detail to list

#### State Management

```typescript
const [activeTab, setActiveTab] = useState("contact");
const [ticketForm, setTicketForm] = useState({
  subject: "",
  category: "",
  priority: "medium",
  description: "",
  email: ""
});
const [searchQuery, setSearchQuery] = useState("");
const [isSubmitting, setIsSubmitting] = useState(false);
const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
const [showTicketDetail, setShowTicketDetail] = useState(false);
```

#### Support Categories

- Order Management
- Inventory
- Reports & Analytics
- Team Management
- Hardware & Devices
- Account & Security
- System Issues
- Other

#### Ticket Submission

```typescript
const handleSubmitTicket = async () => {
  if (!ticketForm.subject || !ticketForm.description || !ticketForm.category) {
    toast.error("Please fill in all required fields");
    return;
  }

  setIsSubmitting(true);

  try {
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast.success("Support ticket created successfully", {
      description: `Ticket ID: TICK-${Date.now().toString().slice(-3)} has been created.`
    });

    // Reset form
    setTicketForm({
      subject: "",
      category: "",
      priority: "medium",
      description: "",
      email: ""
    });

    setActiveTab("tickets");
  } catch (error) {
    toast.error("Failed to create support ticket");
  } finally {
    setIsSubmitting(false);
  }
};
```

#### Related Flows

- Integrates with TeamSupportFlow for advanced collaboration
- Links to SystemHealthFlow for technical issues
- Connects to user management for ticket assignment

---

### 7. SystemHealthFlow

**Purpose:** Real-time system monitoring dashboard for infrastructure health, performance, and security.

**Location:** `src/components/flows/support/SystemHealthFlow.tsx`

#### Props

```typescript
interface SystemHealthFlowProps {
  onClose: () => void;
  currentRole: UserRole;
}
```

#### Key Features

- **Four-tab Interface:** System Overview, Services, Security, Alerts
- **Real-time Metrics:** Live updates every 5 seconds
- **Resource Monitoring:** CPU, memory, storage, network
- **Service Status:** Individual service health tracking
- **Security Dashboard:** SSL, firewall, access control, encryption
- **Alert System:** Active alerts with severity levels
- **Database Performance:** Connection pool, query metrics
- **Performance Analytics:** Request rate, error rate, system load

#### System Metrics Structure

```typescript
interface SystemMetrics {
  overallStatus: "healthy" | "warning" | "critical";
  uptime: number;
  activeUsers: number;
  responseTime: number;
  cpuUsage: number;
  memoryUsage: number;
  storageUsage: number;
  networkLatency: number;
  database: {
    status: "online" | "slow" | "offline";
    connections: number;
    responseTime: number;
    queriesPerMinute: number;
    activeQueries: number;
  };
  performance: {
    systemLoad: "light" | "moderate" | "heavy";
    requestRate: number;
    errorRate: number;
  };
}
```

#### System Overview Tab

1. **Key Metrics:**
   - Overall Status
   - Uptime percentage
   - Active Users count
   - Response Time

2. **System Resources:**
   - CPU Usage (percentage with temperature)
   - Memory Usage (percentage with total GB)
   - Storage Usage (percentage with free space)
   - Network Latency (ms with ping time)

#### Services Tab

**Service Monitoring Cards:**
- API Gateway
- Database
- Cache
- File Storage
- Authentication
- Notification

**Per-service Metrics:**
- Status badge (healthy, warning, critical)
- Uptime percentage
- Response time

#### Security Tab

1. **Security Status:**
   - SSL Certificates (validity, expiration)
   - Firewall (active, rule count)
   - Access Control (enabled, user count)
   - Data Encryption (type, status)

2. **Recent Security Events:**
   - Event description
   - Timestamp
   - Severity level (low, medium, high)
   - Color-coded indicators

#### Alerts Tab

**Active Alerts:**
- Alert title and description
- Severity level (critical, warning, info)
- Status (active, investigating, resolved)
- Timestamp
- Color-coded severity badges

#### User Interactions

- **View Metrics:** Monitor real-time system performance
- **Switch Tabs:** Navigate between different monitoring views
- **Auto-refresh:** Metrics update automatically every 5 seconds
- **Status Indicators:** Visual color coding for quick assessment

#### State Management

```typescript
const [isLoading, setIsLoading] = useState(true);
const [metrics, setMetrics] = useState<SystemMetrics>(mockSystemMetrics);
const [activeTab, setActiveTab] = useState("overview");

// Real-time updates
useEffect(() => {
  const interval = setInterval(() => {
    setMetrics(prev => ({
      ...prev,
      activeUsers: Math.floor(Math.random() * 50) + 140,
      responseTime: Math.floor(Math.random() * 10) + 8,
      cpuUsage: Math.floor(Math.random() * 20) + 35,
      memoryUsage: Math.floor(Math.random() * 20) + 65,
    }));
  }, 5000);

  return () => clearInterval(interval);
}, []);
```

#### Metric Display Components

- **StatusCard:** Overall system status indicators
- **MetricCard:** Individual resource metrics with progress bars
- **Service Cards:** Service-specific health monitoring
- **Alert Cards:** Issue tracking with resolution status

#### Database Performance

**Fixed Footer Section:**
- Connection pool status
- Active connections vs. limit
- Query response time
- Queries per minute
- Active query count

#### Performance Metrics

**Fixed Footer Section:**
- System load indicator
- Request rate (per minute)
- Error rate (percentage)
- Visual progress bar for error rate

#### Related Flows

- Integrates with SupportFlow for reporting system issues
- Links to alert notification system
- Connects to IT infrastructure management

---

### 8. TeamSupportFlow

**Purpose:** Comprehensive team collaboration hub with knowledge base, support tickets, and team directory.

**Location:** `src/components/flows/support/TeamSupportFlow.tsx`

#### Props

```typescript
interface TeamSupportFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### Key Features

- **Four-tab Interface:** Support, Knowledge, Team, Analytics
- **Support Ticket System:** Create, track, and respond to team tickets
- **Knowledge Base:** Searchable articles with difficulty levels
- **Team Directory:** Member profiles with availability and specialties
- **Performance Analytics:** Team and individual metrics
- **Real-time Collaboration:** Direct messaging and help requests
- **Video Conferencing:** Team meeting integration
- **Ticket Filtering:** Search, status, and category filters

#### Support Ticket Structure

```typescript
interface SupportTicket {
  id: string;
  title: string;
  description: string;
  category: "hardware" | "software" | "training" | "process" | "emergency";
  priority: "low" | "medium" | "high";
  status: "open" | "in-progress" | "resolved" | "closed";
  createdBy: string;
  assignedTo?: string;
  createdAt: string;
  resolvedAt?: string;
  responses: number;
  upvotes: number;
  tags: string[];
  deviceId?: string;
  escalationLevel: number;
}
```

#### Knowledge Article Structure

```typescript
interface KnowledgeArticle {
  id: string;
  title: string;
  content: string;
  category: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  views: number;
  helpful: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedTime: number;        // Reading time in minutes
  tags: string[];
  attachments: string[];
  verified: boolean;
}
```

#### Team Member Structure

```typescript
interface TeamMember {
  id: string;
  name: string;
  role: string;
  availability: "available" | "busy" | "away" | "offline";
  specialties: string[];
  rating: number;               // Out of 5
  responseTime: number;         // In minutes
  helpfulCount: number;
  lastActive: string;
  location: string;            // Warehouse zone
}
```

#### Support Tab

1. **Ticket Controls:**
   - Search tickets
   - Filter by status
   - Refresh button
   - Create new ticket button

2. **Ticket List:**
   - Card-based layout
   - Priority and status badges
   - Escalation indicators
   - Response count
   - Upvote count
   - Tag display
   - View and respond buttons

#### Knowledge Tab

1. **Search and Filter:**
   - Full-text search
   - Category filter
   - Add article button (managers/admins)

2. **Article Cards:**
   - Difficulty badge
   - Verified indicator
   - Author and reading time
   - View and helpful counts
   - Tag display
   - Read button

#### Team Tab

1. **Team Controls:**
   - Search members
   - Start meeting button
   - Team chat button

2. **Member Cards:**
   - Profile avatar with availability indicator
   - Name, role, and location
   - Rating (stars out of 5)
   - Response time
   - Specialties tags
   - Helpful count
   - Last active timestamp
   - Message and ask help buttons

#### Analytics Tab

1. **Support Metrics:**
   - Active Tickets count
   - Average Response Time
   - Resolution Rate percentage
   - Satisfaction Score

2. **Team Performance:**
   - Individual member cards
   - Helpful count
   - Response time
   - Rating display

3. **Knowledge Base Usage:**
   - Total Articles
   - Total Views
   - Average Helpful Score

#### User Interactions

- **Create Ticket:** Modal with category, priority, description fields
- **Search Content:** Filter tickets, articles, or team members
- **View Details:** Expand tickets or articles for full information
- **Contact Team:** Message or request help from team members
- **Vote Helpful:** Mark tickets or articles as helpful
- **Start Collaboration:** Video meeting or team chat
- **Filter and Sort:** Organize content by various criteria

#### State Management

```typescript
const [activeTab, setActiveTab] = useState("tickets");
const [searchQuery, setSearchQuery] = useState("");
const [filterStatus, setFilterStatus] = useState("all");
const [showCreateTicket, setShowCreateTicket] = useState(false);
const [newTicket, setNewTicket] = useState({
  title: "",
  description: "",
  category: "",
  priority: "medium",
  deviceId: ""
});
```

#### Create Ticket Modal

**Form Fields:**
- Title (required)
- Category dropdown (required): Hardware, Software, Training, Process, Emergency
- Priority dropdown: Low, Medium, High, Urgent
- Description textarea (required)
- Related Device ID (optional)

**Validation:**
- All required fields must be filled
- Submit disabled until valid
- Success toast with ticket ID

#### Helper Functions

```typescript
const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "urgent": return "red";
    case "high": return "orange";
    case "medium": return "yellow";
    case "low": return "blue";
    default: return "gray";
  }
};

const getStatusColor = (status: string) => { /* ... */ };
const getCategoryIcon = (category: string) => { /* ... */ };
const getAvailabilityColor = (availability: string) => { /* ... */ };
const getDifficultyColor = (difficulty: string) => { /* ... */ };
```

#### Related Flows

- Integrates with SupportFlow for company-wide support
- Links to SystemHealthFlow for technical issues
- Connects to user management and team directory
- Integrates with communication tools (chat, video)

---

### 9. ViewCompletedPicklistDetailsFlow

**Purpose:** Comprehensive analysis and reporting for completed picklist operations with performance, quality, and detail tracking.

**Location:** `src/components/flows/support/ViewCompletedPicklistDetailsFlow.tsx`

#### Props

```typescript
interface ViewCompletedPicklistDetailsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  picklistData?: {
    id: string;
    orderNumber: string;
    merchant: string;
    assignedTo: string;
    items: number;
    completed: number;
    priority: string;
    status: string;
    completedAt: string;
    accuracy: number;
    qualityScore: number;
    efficiency: number;
    itemsList: Array<ItemDetails>;
    route: Array<RouteStop>;
    performanceMetrics: PerformanceMetrics;
    qualityMetrics: QualityMetrics;
  };
}
```

#### Key Features

- **Four-tab Interface:** Summary, Performance, Quality, Details
- **Role-based Actions:** Different buttons based on user role
- **Export Functionality:** Multiple formats (PDF, Excel, CSV, JSON)
- **Expandable Item Details:** Click to view full item information
- **Performance Analytics:** Comprehensive time and efficiency metrics
- **Quality Assessment:** Multi-dimensional quality scoring
- **Route Analysis:** Detailed route efficiency tracking
- **Bonus Calculation:** SLA compliance and efficiency bonuses

#### Performance Metrics Structure

```typescript
interface performanceMetrics {
  totalPickTime: string;
  averagePickTime: string;
  travelTime: string;
  qualityChecks: number;
  errorsFound: number;
  slaCompliance: boolean;
  bonusEarned: number;
}
```

#### Quality Metrics Structure

```typescript
interface qualityMetrics {
  visualInspection: number;      // Percentage
  barcodeAccuracy: number;        // Percentage
  locationAccuracy: number;       // Percentage
  overallRating: number;          // Out of 100
  issuesReported: Array<{
    item: string;
    issue: string;
    resolution: string;
    reportedAt: string;
  }>;
}
```

#### Summary Tab

1. **Completion Overview:**
   - Items Picked (count)
   - Accuracy percentage
   - Efficiency percentage
   - Quality Score

2. **Completion Details:**
   - Completed timestamp
   - Total time elapsed
   - Assigned team member
   - Warehouse zone

3. **Performance Highlights** (Managers/Admins only):
   - SLA Compliance badge
   - Efficiency Bonus (dollar amount)
   - Quality Checks (count/total)

4. **Quick Actions:**
   - Export Report button
   - Share Report button (managers)
   - Advanced Analytics button (admins)
   - Export format selector

#### Performance Tab

1. **Time Performance:**
   - Total Pick Time
   - Average per Item
   - Travel Time

2. **Efficiency Rating:**
   - Progress bar with efficiency percentage
   - Target comparison
   - Above/below target indicator

3. **Route Efficiency:**
   - Numbered route stops
   - Time spent per stop
   - Distance traveled
   - Item picked at each stop

4. **Benchmark Comparison** (Managers/Admins only):
   - vs. Team Average
   - vs. Historical Best
   - vs. Target SLA

#### Quality Tab

1. **Overall Quality Assessment:**
   - Quality score out of 100
   - 5-star rating visualization
   - Rating label (Excellent, Good, Average, Below Average)

2. **Quality Breakdown:**
   - Visual Inspection progress bar
   - Barcode Accuracy progress bar
   - Location Accuracy progress bar

3. **Quality Summary:**
   - Quality Checks performed
   - Errors Found

4. **Issues Reported:**
   - Item name
   - Issue description
   - Resolution details
   - Reported timestamp
   - "No Issues" success state if clean

#### Details Tab

1. **Item Details:**
   - Expandable item cards
   - SKU and name
   - Picked quantity
   - Location
   - Quality check status
   - Picked timestamp
   - Verified by
   - View photos button
   - Scan history button

2. **Additional Information** (Managers/Admins only):
   - System notes
   - Picking method
   - Equipment used
   - Process observations

#### User Interactions

- **Switch Tabs:** Navigate between different analysis views
- **Expand Items:** Click item cards to view detailed information
- **Export Report:** Generate downloadable report in selected format
- **View Photos:** Access item verification photos
- **View Scan History:** See complete scanning timeline
- **Share Report:** Send report to team members (managers)
- **Advanced Analytics:** Deep dive analysis (admins)

#### State Management

```typescript
const [activeTab, setActiveTab] = useState("summary");
const [exportFormat, setExportFormat] = useState("pdf");
const [isExporting, setIsExporting] = useState(false);
const [expandedItem, setExpandedItem] = useState<string | null>(null);
```

#### Role-based Actions

```typescript
const getActionButtons = () => {
  switch (currentRole) {
    case "fulfillment-staff":
      return [<ExportButton />];

    case "warehouse-manager":
      return [<ExportButton />, <ShareButton />];

    case "super-admin":
      return [<ExportButton />, <AdvancedAnalyticsButton />];

    default:
      return [<ExportButton />];
  }
};
```

#### Export Functionality

```typescript
const handleExport = async () => {
  setIsExporting(true);
  await new Promise(resolve => setTimeout(resolve, 2000));

  const exportData = {
    picklist: data,
    exportedAt: new Date().toISOString(),
    exportedBy: currentRole,
    format: exportFormat
  };

  console.log("Exporting completed picklist data:", exportData);
  setIsExporting(false);
};
```

#### Performance Rating System

```typescript
const getPerformanceRating = (score: number) => {
  if (score >= 95) return {
    label: "Excellent",
    color: "text-green-600",
    icon: Award
  };
  if (score >= 85) return {
    label: "Good",
    color: "text-blue-600",
    icon: ThumbsUp
  };
  if (score >= 75) return {
    label: "Average",
    color: "text-yellow-600",
    icon: Target
  };
  return {
    label: "Below Average",
    color: "text-red-600",
    icon: AlertCircle
  };
};
```

#### Related Flows

- Integrates with MonitorPicklistFlow for real-time tracking
- Links to PicklistTeamReportFlow for aggregated reporting
- Connects to performance analytics system
- Interfaces with quality assurance processes

---

## Domain Summary

### Purpose and Scope

The Support domain encompasses all tools and flows necessary for:
- Team collaboration and communication
- Performance monitoring and optimization
- Quality assurance and compliance
- System health and infrastructure monitoring
- Help desk and knowledge management
- Mobile-optimized operational workflows

### Key Capabilities

1. **Real-time Monitoring:**
   - Live picklist tracking
   - System health metrics
   - Equipment status monitoring
   - SLA compliance tracking

2. **Performance Analytics:**
   - Individual and team metrics
   - Efficiency calculations
   - Quality scoring
   - Benchmark comparisons

3. **Communication:**
   - Multi-channel support (phone, email, tickets)
   - Real-time chat for leave requests
   - Team messaging
   - Issue reporting

4. **Knowledge Management:**
   - Searchable FAQ system
   - Knowledge base articles
   - Team expertise directory
   - Best practices documentation

5. **Mobile Optimization:**
   - Step-by-step workflow guidance
   - Scanner integration
   - Touch-optimized interfaces
   - Offline capability considerations

### Technology Stack

**Core Technologies:**
- React with TypeScript
- Lucide React icons
- Shadcn/ui components
- Date-fns for date formatting
- Sonner for toast notifications

**State Management:**
- React hooks (useState, useEffect, useCallback)
- localStorage for persistence
- Real-time polling for live updates

**UI Patterns:**
- Tab-based navigation
- Card layouts
- Modal dialogs
- Progress indicators
- Badge and status indicators
- Collapsible sections

### Data Flow

```
User Action
    ↓
Component State Update
    ↓
UI Re-render
    ↓
API Call (simulated)
    ↓
State Update
    ↓
Toast Notification
```

### Common Patterns

1. **Multi-tab Interfaces:**
   - Consistent TabsList and TabsContent structure
   - Active tab state management
   - ScrollArea for content overflow

2. **Search and Filter:**
   - Real-time search with state
   - Multiple filter dimensions
   - Filtered results computation

3. **Modal Dialogs:**
   - Controlled open state
   - Form validation
   - Submit handlers
   - Close callbacks

4. **Real-time Updates:**
   - Interval-based polling
   - Auto-refresh toggles
   - Last update timestamps

5. **Export Functionality:**
   - Format selection
   - Progress indicators
   - File download simulation

---

## Integration Points

### Internal Integrations

1. **Order Management:**
   - MobileWorkflowFlow receives order data
   - MonitorPicklistFlow tracks order fulfillment
   - ViewCompletedPicklistDetailsFlow analyzes completed orders

2. **User Management:**
   - Role-based access control across all flows
   - Team member directories
   - Availability tracking

3. **Inventory System:**
   - Item location tracking
   - Stock verification
   - Quality checks

4. **Performance System:**
   - Metrics collection
   - Analytics generation
   - Report creation

5. **Communication System:**
   - LeaveChatComponent for leave discussions
   - Team messaging in TeamSupportFlow
   - Alert notifications

### External Integrations

1. **Hardware:**
   - Barcode scanners
   - Mobile devices
   - Printers (packing slips, labels)

2. **Communication:**
   - Email systems
   - Phone systems
   - Video conferencing

3. **Monitoring:**
   - Infrastructure metrics
   - Database performance
   - Network status

### API Patterns

**Mock Implementation:**
```typescript
// Simulated API call
const fetchData = async () => {
  await new Promise(resolve => setTimeout(resolve, 1500));
  return mockData;
};

// With state updates
const [isLoading, setIsLoading] = useState(false);

const loadData = async () => {
  setIsLoading(true);
  try {
    const data = await fetchData();
    setState(data);
  } catch (error) {
    toast.error("Failed to load data");
  } finally {
    setIsLoading(false);
  }
};
```

---

## Best Practices

### Component Design

1. **Props Interface:**
   ```typescript
   interface FlowProps {
     onBack: () => void;      // Navigation callbacks
     onClose: () => void;
     currentRole: UserRole;   // Access control
   }
   ```

2. **State Management:**
   - Use appropriate hooks
   - Keep state minimal
   - Derive computed values
   - Use callbacks for performance

3. **Error Handling:**
   - Try-catch blocks
   - User-friendly error messages
   - Toast notifications
   - Graceful degradation

### User Experience

1. **Loading States:**
   - Skeleton screens
   - Progress indicators
   - Disabled states
   - Loading messages

2. **Feedback:**
   - Toast notifications for actions
   - Visual state changes
   - Confirmation dialogs
   - Success/error indicators

3. **Accessibility:**
   - Semantic HTML
   - Keyboard navigation
   - ARIA labels
   - Color contrast

4. **Mobile Optimization:**
   - Touch targets (44x44px minimum)
   - Responsive layouts
   - Bottom-sheet patterns
   - Thumb-friendly controls

### Performance

1. **Optimization:**
   - React.memo for expensive components
   - useCallback for event handlers
   - useMemo for computed values
   - Lazy loading for heavy content

2. **Data Management:**
   - Pagination for large lists
   - Virtual scrolling for performance
   - Debounced search
   - Cached data where appropriate

### Security

1. **Access Control:**
   - Role-based feature gating
   - Sensitive data masking
   - Secure localStorage usage
   - Input sanitization

2. **Data Protection:**
   - Validation on all inputs
   - XSS prevention
   - CSRF tokens (when APIs connected)
   - Secure communication channels

---

**Document End**

For questions or contributions, contact the development team.

**Repository:** A2Z POS Warehouse Management Application
**Version:** 1.0.0
**License:** Proprietary
