# Analytics Domain Flows Documentation

## Overview

The Analytics domain provides comprehensive reporting, performance monitoring, and data visualization capabilities for the A2Z POS Warehouse Management Application. This domain enables users to generate reports, export data, monitor SLA compliance, track team performance, and access detailed analytics dashboards.

## Table of Contents

1. [AnalyticsDashboardFlow](#analyticsdashboardflow)
2. [ExportReportFlow](#exportreportflow)
3. [GenerateReportFlow](#generatereportflow)
4. [PerformanceAnalyticsApplyFlow](#performanceanalyticsapplyflow)
5. [PicklistExportAnalyticsFlow](#picklistexportanalyticsflow)
6. [ReportsDetailFlow](#reportsdetailflow)
7. [ReportsExportFlow](#reportsexportflow)
8. [ReportsFilterFlow](#reportsfilterflow)
9. [ReportsScheduleFlow](#reportsscheduleflow)
10. [SLAMonitoringFlow](#slamonitoringflow)
11. [TeamPerformanceFlow](#teamperformanceflow)

---

## AnalyticsDashboardFlow

### Purpose
Provides a comprehensive analytics dashboard with business intelligence and system insights, featuring multiple views including business overview, operations, performance metrics, and AI-powered insights.

### Location
`src/components/flows/analytics/AnalyticsDashboardFlow.tsx`

### Props
```typescript
interface AnalyticsDashboardFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Tab Navigation**: Switch between Overview, Operations, Performance, and AI Insights tabs
- **Date Range Selection**: Filter data by Last 24h, 7 days, 30 days, or 90 days
- **Export Button**: Export dashboard data
- **Quick Actions**: Access Order Report, Team Report, System Status, and Export All
- **View Details**: Drill down into specific metrics for detailed analysis

### State Management
- `activeTab`: Tracks current tab (overview/operations/performance/insights)
- `dateRange`: Selected time period for data display
- `isLoading`: Loading state for data fetching simulation

### Key Features
- **Business Overview**: Displays key metrics including total orders, revenue, active users, average processing time, system uptime, and completion rate
- **Operations View**: Shows operational metrics, zone performance, and real-time system status
- **Performance View**: Presents picking efficiency, error rates, average pick time, team productivity, and top performers
- **AI Insights**: Provides AI-powered recommendations, predictive analytics, and actionable insights
- **Real-time Data**: Simulates live data updates with trend indicators (up/down arrows)
- **Metric Cards**: Color-coded cards with gradients for visual hierarchy

### Related Flows
- Links to **TeamPerformanceFlow** (via Team Report action)
- Can trigger **ExportReportFlow** (via Export button)
- Related to **SLAMonitoringFlow** for system status monitoring

---

## ExportReportFlow

### Purpose
Multi-step flow for exporting device reports with customizable options including format selection, configuration, and data filtering.

### Location
`src/components/flows/analytics/ExportReportFlow.tsx`

### Props
```typescript
interface ExportReportFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Step 1 - Select Report Type**: Choose from 6 report types (Device Health, Fleet Overview, Performance Analytics, Maintenance, Utilization, Custom)
- **Step 2 - Configure Settings**: Select export format (Excel/PDF/CSV), date range, and content options
- **Step 3 - Review & Generate**: Review configuration and initiate report generation
- **Step 4 - Download**: Download generated report, preview, share, or email

### State Management
- `currentStep`: Tracks wizard step (1-4)
- `selectedReportType`: Selected report type ID
- `selectedFormat`: Export format (excel/pdf/csv)
- `selectedDateRange`: Time period for report
- `selectedFilters`: Applied data filters
- `includeCharts`: Boolean for chart inclusion
- `includeSummary`: Boolean for executive summary
- `isGenerating`: Report generation state
- `generationProgress`: Progress percentage (0-100)

### Key Features
- **6 Report Types**: Device Health, Fleet Overview, Performance Analytics, Maintenance & Service, Device Utilization, Custom Report
- **3 Export Formats**: Excel (.xlsx), PDF (.pdf), CSV (.csv)
- **Date Range Options**: Today, Last 7/30/90 days, Custom range
- **Data Filters**: Status, health, device type, and assignment filters
- **Progress Tracking**: Real-time progress bar during generation
- **Recent Reports**: Quick access to previously generated reports
- **Estimated Metrics**: Shows estimated size, time, and page count

### Related Flows
- Can be triggered from **AnalyticsDashboardFlow**
- May invoke **ReportsScheduleFlow** for recurring reports

---

## GenerateReportFlow

### Purpose
Dialog-based flow for creating custom analytics reports with flexible configuration options and automated generation.

### Location
`src/components/flows/analytics/GenerateReportFlow.tsx`

### Props
```typescript
interface GenerateReportFlowProps {
  open: boolean;
  onClose: () => void;
}
```

### User Interactions
- **Step 1 - Report Type & Details**: Select report type and provide title/description
- **Step 2 - Content Options**: Configure metrics, trends, and output settings
- **Step 3 - Generation**: Watch progress as report is generated
- **Step 4 - Completion**: Download or email the generated report

### State Management
- `currentStep`: Current wizard step (1-4)
- `isGenerating`: Generation status
- `progress`: Generation progress (0-100%)
- `reportConfig`: Object containing all configuration options including:
  - Report type, date range, custom dates
  - Content toggles (team metrics, productivity, quality, exceptions, trends)
  - Format and delivery preferences

### Key Features
- **6 Report Types**: Daily Summary, Team Performance, Inventory Status, SLA Compliance, Exception Analysis, Custom
- **7 Date Ranges**: Today, Yesterday, This/Last Week, This/Last Month, Custom
- **Content Toggles**: Team metrics, Productivity analysis, Quality metrics, Exception reports, Trend analysis
- **4 Export Formats**: PDF, Excel, CSV, HTML
- **Email Delivery**: Optional email to multiple recipients
- **Progress Simulation**: Visual feedback during generation
- **Estimated Times**: Shows expected generation time (2-5 minutes)

### Related Flows
- Similar to **ExportReportFlow** but more focused on analytics
- Can be invoked from **AnalyticsDashboardFlow** or **ReportsDetailFlow**

---

## PerformanceAnalyticsApplyFlow

### Purpose
Configurable flow for applying various analytics settings including filters, recommendations, patterns, exports, and system settings.

### Location
`src/components/flows/analytics/PerformanceAnalyticsApplyFlow.tsx`

### Props
```typescript
interface PerformanceAnalyticsApplyFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  flowType: 'filter' | 'recommendation' | 'pattern' | 'export' | 'settings';
  context?: ContextType;
}
```

### User Interactions
- **Configure Step**: Set up parameters based on flow type
- **Preview Step**: Review configuration summary
- **Apply Step**: Watch processing progress
- **Complete Step**: Confirmation and success feedback

### State Management
- `currentStep`: Workflow step (configure/preview/apply/complete)
- `isProcessing`: Processing state
- `processProgress`: Progress percentage
- Configuration objects for each flow type:
  - `filterConfig`: Date range, metrics, departments, thresholds
  - `recommendationConfig`: Priority, category, implementation time, impact
  - `patternConfig`: Pattern type, impact filter, optimization settings
  - `exportConfig`: Format, date range, inclusion options
  - `settingsConfig`: Refresh interval, alerts, targets, display preferences

### Key Features
- **5 Flow Types**: Filters, Recommendations, Patterns, Export, Settings
- **Dynamic Configuration**: Different UI based on flow type
- **Context Support**: Can be initialized with pre-filled values
- **Progress Tracking**: Shows processing steps with messages
- **Auto-close**: Automatically closes after successful completion
- **Validation**: Ensures required fields are filled before proceeding

### Related Flows
- Can be invoked from **AnalyticsDashboardFlow** for various configuration tasks
- Works with **TeamPerformanceFlow** for recommendation applications

---

## PicklistExportAnalyticsFlow

### Purpose
Specialized flow for exporting comprehensive picklist analytics with detailed metric selection and delivery options.

### Location
`src/components/flows/analytics/PicklistExportAnalyticsFlow.tsx`

### Props
```typescript
interface PicklistExportAnalyticsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Configure Tab**: Select export format, date range, metrics, filters, and additional options
- **Preview Tab**: Review data summary, report configuration, and sample visualizations
- **Delivery Tab**: Choose between direct download or email delivery

### State Management
- `activeTab`: Current tab (configure/preview/delivery)
- `isExporting`: Export processing state
- `exportProgress`: Export progress (0-100%)
- `exportConfig`: Comprehensive configuration object including:
  - Format, date range, metric toggles
  - Filters (zones, users, priorities, statuses)
  - Options (charts, raw data, compression)
  - Delivery preferences

### Key Features
- **8 Metric Categories**: Productivity, Quality, Efficiency, SLA, Errors, Routes, Devices, Zones
- **4 Export Formats**: Excel Workbook, CSV Data, PDF Report, JSON Data
- **8 Date Ranges**: Today, Yesterday, Last 7/30/90 days, This/Last Month, Custom
- **Multiple Filters**: Zones, priorities, statuses, grouping options
- **Sample Data Display**: Shows estimated records, size, and processing time
- **Visualization Preview**: Sample charts for included visualizations
- **Dual Delivery**: Direct download or email delivery options
- **Security Notices**: Role-based security information for super-admins

### Related Flows
- Specialized version of **ExportReportFlow** for picklist data
- Can be accessed from **AnalyticsDashboardFlow**

---

## ReportsDetailFlow

### Purpose
Detailed view of individual reports with drill-down capabilities, historical data, and interactive metrics exploration.

### Location
`src/components/flows/analytics/ReportsDetailFlow.tsx`

### Props
```typescript
interface ReportsDetailFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  reportData?: ReportData;
}
```

### User Interactions
- **Overview Tab**: View report header, key metrics, and expandable sections
- **Drill Down Tab**: Explore detailed hourly breakdowns and category analysis
- **History Tab**: Review past report generations and their status

### State Management
- `activeTab`: Current tab (overview/drill-down/history)
- `expandedSections`: Set of expanded report sections
- Report data with fallback defaults for:
  - Basic info (title, type, status, size)
  - Metrics (orders processed, processing time, accuracy, uptime)
  - Sections (executive summary, KPIs, operational details, recommendations)

### Key Features
- **Report Header**: Shows title, description, generation time, generated by, status, and format
- **Key Metrics Cards**: 4 metric cards with trends and targets
- **Expandable Sections**: Collapsible sections for detailed content
- **Hourly Performance**: Hour-by-hour breakdown with actual vs target comparison
- **Category Breakdown**: Distribution across different order categories
- **Generation History**: Previous report runs with status and duration
- **Badge Indicators**: Color-coded status badges (completed/failed)

### Related Flows
- Accessed from **AnalyticsDashboardFlow** or report list views
- Can trigger **ReportsExportFlow** for re-exporting
- May launch **ReportsScheduleFlow** for automation

---

## ReportsExportFlow

### Purpose
Streamlined multi-step flow for exporting existing reports in various formats with customizable options.

### Location
`src/components/flows/analytics/ReportsExportFlow.tsx`

### Props
```typescript
interface ReportsExportFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  reportData?: ReportData;
}
```

### User Interactions
- **Select Format Step**: Choose export format (PDF/Excel/CSV/HTML)
- **Configure Export Step**: Set content options and export settings
- **Exporting Step**: Monitor export progress
- **Export Complete Step**: Download files, share, or email

### State Management
- `currentStep`: Wizard step (select-format/configure-export/exporting/export-complete)
- `selectedFormat`: Chosen export format
- `includeCharts`: Include visualizations toggle
- `includeRawData`: Include detailed data toggle
- `includeSummary`: Include executive summary toggle
- `compressionLevel`: Compression setting (none/standard/high)
- `isExporting`: Export state
- `exportProgress`: Progress percentage
- `exportedFiles`: Array of generated file objects

### Key Features
- **4 Export Formats**: PDF (2.4 MB), Excel (1.8 MB), CSV (890 KB), HTML (1.2 MB)
- **Format Comparison**: Pros and cons listed for each format
- **Content Toggles**: Charts, Summary, Raw Data
- **3 Compression Levels**: None (fastest), Standard (recommended), High (smallest)
- **Progress Simulation**: 5-step progress with messages
- **Multiple Files**: Can generate main report + raw data CSV
- **Action Buttons**: Download, Share, Email options
- **Repeat Export**: Option to export in another format

### Related Flows
- Can be invoked from **ReportsDetailFlow**
- Alternative to **GenerateReportFlow** for existing reports

---

## ReportsFilterFlow

### Purpose
Comprehensive filtering interface for reports with quick filters, detailed options, and active filter management.

### Location
`src/components/flows/analytics/ReportsFilterFlow.tsx`

### Props
```typescript
interface ReportsFilterFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  onApplyFilters: (filters: ReportFilters) => void;
}
```

### User Interactions
- **Quick Filters**: One-click filters for common scenarios (Completed, Operational, Daily, PDF Only)
- **Report Type Selection**: 6 report types with document counts
- **Status Selection**: 4 status options with counts
- **Date Range**: Calendar-based from/to date selection
- **Schedule Frequency**: 5 frequency options
- **Format Selection**: 4 file format options
- **File Size Range**: Min/max size dropdowns
- **Clear Filters**: Clear all or apply selected filters

### State Management
- `filters`: Complete filter configuration object
- `activeFiltersCount`: Number of active filters
- Individual filter states for:
  - Report types, status, date range
  - Schedule frequency, formats, size range

### Key Features
- **6 Report Types**: Operational (12), Performance (8), Inventory (15), Technical (6), Analytics (10), Custom (4)
- **4 Status Options**: Completed (34), Scheduled (12), Failed (3), Running (2)
- **5 Schedule Frequencies**: Daily (18), Weekly (12), Monthly (8), Quarterly (3), On-Demand (14)
- **4 Formats**: PDF (28), Excel (15), CSV (22), HTML (8)
- **Date Picker**: Calendar interface for custom date ranges
- **Active Filter Summary**: Card showing applied filter count
- **Real-time Count**: Shows number of matching reports
- **Filter Badges**: Visual indicators for selected options

### Related Flows
- Works with **AnalyticsDashboardFlow** to filter displayed reports
- Passes filter configuration to parent component via callback

---

## ReportsScheduleFlow

### Purpose
Comprehensive scheduling system for automated report generation and delivery with email notification support.

### Location
`src/components/flows/analytics/ReportsScheduleFlow.tsx`

### Props
```typescript
interface ReportsScheduleFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  reportData?: ReportDataSchedule;
}
```

### User Interactions
- **Basic Setup**: Name report, select type, add description
- **Timing Config**: Set frequency, time, timezone, start/end dates, specific days/dates
- **Recipients Config**: Add email recipients, configure email options, custom message
- **Review Schedule**: Final review of all settings before creation
- **Schedule Complete**: Confirmation with next run time and management options

### State Management
- `currentStep`: Wizard step (basic-setup/timing-config/recipients-config/review-schedule/schedule-complete)
- `isSubmitting`: Schedule creation state
- `scheduleConfig`: Comprehensive configuration object including:
  - Report name, type, description
  - Frequency settings, time, timezone, dates
  - Weekday selections, month day
  - Recipients list, attachment options
  - Custom message, enabled status

### Key Features
- **6 Report Types**: Daily Summary, Weekly Performance, Monthly Analytics, Inventory Status, SLA Compliance, Custom Template
- **5 Frequencies**: Daily, Weekly, Monthly, Quarterly, Custom
- **7 Weekdays**: Selectable weekdays for weekly schedules
- **31 Month Days**: Specific day or last day of month
- **5 Timezones**: ET, CT, MT, PT, UTC
- **Multi-recipient**: Add/remove unlimited email addresses
- **Email Options**: Attachments toggle, file compression, custom message
- **Progress Bar**: Visual progress through 4 steps
- **Validation**: Ensures all required fields before proceeding
- **Next Run Calculation**: Shows when report will first generate

### Related Flows
- Can be accessed from **ReportsDetailFlow** for automation
- Works with **GenerateReportFlow** for scheduled report generation
- Creates schedules that feed into **AnalyticsDashboardFlow**

---

## SLAMonitoringFlow

### Purpose
Real-time SLA (Service Level Agreement) monitoring dashboard with compliance tracking, at-risk order management, and team performance analytics.

### Location
`src/components/flows/analytics/SLAMonitoringFlow.tsx`

### Props
```typescript
interface SLAMonitoringFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Overview Tab**: View overall SLA compliance, stage performance, and compliance trends
- **At Risk Tab**: Monitor orders approaching SLA deadlines with escalation options
- **Breaches Tab**: Review SLA violations with reasons and actions taken
- **Team Tab**: Analyze individual team member SLA compliance performance
- **Time Range Selector**: Filter by Today, This Week, This Month, This Quarter
- **Refresh Button**: Manually refresh dashboard data
- **Generate Report**: Export SLA performance report
- **Configure Alerts**: Set up SLA alert notifications

### State Management
- `activeTab`: Current tab (overview/at-risk/breaches/team)
- `timeRange`: Selected time period (today/week/month/quarter)
- `filterStatus`: Filter for at-risk orders (all/high/medium/low)
- Mock data for: SLA metrics, at-risk orders, breaches, team performance

### Key Features
- **Overall Metrics**: Overall SLA (94.2%), At Risk Orders (3), SLA Breaches (2), Avg Fulfillment (98.7 min)
- **Stage Performance**: Separate tracking for Picking (96.8%), Packing (98.1%), Shipping (92.4%)
- **Risk Classification**: High/Medium/Low risk indicators for orders
- **Time Progress Bars**: Visual representation of time remaining vs SLA time
- **Order Actions**: Escalate, Reassign, View Details buttons
- **Breach Details**: Timestamp, reason, and action taken for each breach
- **Team Performance**: Individual compliance rates and order completion stats
- **Trend Indicators**: Up/down arrows showing performance changes
- **Color Coding**: Green (good), Yellow (warning), Red (critical)

### Related Flows
- Can be accessed from **AnalyticsDashboardFlow** system status
- Related to **TeamPerformanceFlow** for team-specific SLA tracking
- May trigger alert configuration flows

---

## TeamPerformanceFlow

### Purpose
Comprehensive team performance monitoring with individual member analytics, productivity tracking, and shift management.

### Location
`src/components/flows/analytics/TeamPerformanceFlow.tsx`

### Props
```typescript
interface TeamPerformanceFlowProps {
  onClose: () => void;
  onBack: () => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Overview Tab**: View team-wide statistics and performance metrics
- **Members Tab**: Browse individual team member performance with sorting and filtering
- **Member Detail View**: Click on any member to see detailed performance breakdown
- **Sort Options**: Sort by productivity, tasks, accuracy, or SLA compliance
- **Status Filter**: Filter members by active, on break, or idle status

### State Management
- `selectedTab`: Current tab (overview/members)
- `selectedMember`: Currently selected team member for detail view
- `sortBy`: Sorting criteria (productivity/tasks/accuracy/sla)
- `filterStatus`: Status filter (all/active/on_break/idle)
- Mock team data with 5 team members

### Key Features
- **Team Statistics**: Total members (5), Active (4), Average productivity (90%), Total tasks (160), Average accuracy (97.2%), Average SLA (96.3%)
- **Individual Metrics**: Tasks completed, Accuracy rate, Productivity score, SLA compliance
- **Weekly Trends**: Change percentages for tasks, accuracy, and productivity
- **Shift Tracking**: Start time, hours worked, breaks taken
- **Status Indicators**: Active (green), On Break (yellow), Idle (gray)
- **Role Information**: Team member role displayed (Senior Staff, Specialist, Inspector)
- **Performance Cards**: Compact cards with key metrics and trends
- **Progress Bars**: Visual representation of performance percentages
- **Detail Drill-down**: Full performance breakdown for selected member

### Related Flows
- Accessed from **AnalyticsDashboardFlow** Team Report action
- Related to **SLAMonitoringFlow** for compliance tracking
- Can trigger **PerformanceAnalyticsApplyFlow** for recommendations

---

## Domain Summary

### Purpose of Analytics Domain

The Analytics domain serves as the central intelligence hub for the A2Z POS Warehouse Management Application, providing:

1. **Comprehensive Reporting**: Generate, export, and schedule various operational and performance reports
2. **Real-time Monitoring**: Track SLA compliance, team performance, and system metrics in real-time
3. **Data Visualization**: Interactive dashboards with charts, graphs, and trend indicators
4. **Performance Analytics**: Detailed analysis of individual, team, and operational performance
5. **AI Insights**: Machine learning-powered recommendations and predictive analytics
6. **Flexible Export**: Multiple format support (PDF, Excel, CSV, HTML, JSON) with customizable options
7. **Automation**: Scheduled report generation and email delivery
8. **Drill-down Capabilities**: Navigate from high-level metrics to detailed breakdowns

### Common Patterns

All analytics flows share these common patterns:

- **Multi-step Workflows**: Wizard-style interfaces for complex operations
- **Progress Tracking**: Visual feedback during data processing
- **Role-based Access**: Different views and capabilities based on user role
- **Mock Data**: Realistic sample data for demonstration
- **Responsive Design**: Adapts to different screen sizes
- **Export Capabilities**: Download or share generated reports
- **Date Range Selection**: Flexible time period filtering
- **Status Indicators**: Color-coded badges and trend arrows
- **Card-based Layouts**: Consistent card components for metrics display

### Integration Points

The analytics flows integrate with:

- Main dashboard for navigation
- User authentication for role-based features
- Report generation services (simulated)
- Email delivery systems (simulated)
- Data export utilities
- Alert and notification systems
- Team management features

### Technical Stack

- **UI Framework**: React with TypeScript
- **Component Library**: Custom UI components (Button, Card, Badge, etc.)
- **Icons**: Lucide React icon library
- **State Management**: React hooks (useState, useEffect)
- **Styling**: Tailwind CSS classes
- **Progress Indication**: Custom progress bars and loading states
