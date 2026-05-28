# Alert Domain Flows Documentation

## Overview

The **alert** domain encompasses all flows related to alert management, emergency response, escalation handling, exception resolution, and notification systems within the A2Z POS Warehouse Management Application. This domain is critical for maintaining operational efficiency, ensuring timely issue resolution, and managing service level agreements (SLAs).

The alert domain handles:
- Device and system alerts
- Emergency situations and response coordination
- SLA breach escalations
- Exception handling and resolution
- Equipment maintenance alerts
- Issue reporting and tracking
- Notification management

---

## Table of Contents

1. [AlertDetailsFlow](#alertdetailsflow)
2. [AlertEscalationFlow](#alertescalationflow)
3. [AlertReassignmentFlow](#alertreassignmentflow)
4. [AlertResolutionFlow](#alertresolutionflow)
5. [AlertSupportFlow](#alertsupportflow)
6. [EmergencyAlertFlow](#emergencyalertflow)
7. [EscalationManagementFlow](#escalationmanagementflow)
8. [ExceptionResolutionFlow](#exceptionresolutionflow)
9. [NotificationFlow](#notificationflow)
10. [PicklistEquipmentAlertFlow](#picklistequipmentalertflow)
11. [ReportIssueFlow](#reportissueflow)
12. [SLAEscalationFlow](#slaescalationflow)

---

## Flow Definitions

### AlertDetailsFlow

**Purpose**: Provides a comprehensive view of alert details including device information, activity timeline, and diagnostics with interactive tabs for different data views.

**Location**: `src/components/flows/alert/AlertDetailsFlow.tsx`

**Props**:
```typescript
interface AlertDetailsFlowProps {
  alert: DeviceAlert;           // Alert object with full details
  onBack: () => void;           // Navigate back handler
  onClose: () => void;          // Close flow handler
  onEscalate: () => void;       // Trigger escalation
  onReassign: () => void;       // Trigger reassignment
  currentRole: UserRole;        // Current user's role
}
```

**User Interactions**:
- View alert details across three tabs: Overview, Activity, and Diagnostics
- Add comments to alert with real-time updates
- View alert history and timeline
- Monitor device diagnostics (battery, signal strength, CPU, memory)
- View system logs and error reports
- Access device configuration information
- Navigate between alert views

**State Management**:
- `activeTab`: Tracks current tab selection (overview, activity, diagnostics)
- `newComment`: Text input for adding comments
- `isAddingComment`: Loading state for comment submission
- `alertHistory`: Array of historical actions on the alert

**Related Flows**:
- Called by: Device monitoring dashboard, alert list views
- Calls: AlertEscalationFlow, AlertReassignmentFlow

---

### AlertEscalationFlow

**Purpose**: Manages the escalation of alerts to appropriate personnel levels with configurable urgency, contacts, and auto-escalation settings.

**Location**: `src/components/flows/alert/AlertEscalationFlow.tsx`

**Props**:
```typescript
interface AlertEscalationFlowProps {
  alert: DeviceAlert;           // Alert to be escalated
  onBack: () => void;           // Navigate back handler
  onClose: () => void;          // Close flow handler
  currentRole: UserRole;        // Current user's role
}
```

**User Interactions**:
- Multi-step escalation process (select level, configure, confirm, success)
- Select escalation level (Team Lead, Manager, Operations Manager, IT Support, Emergency)
- Choose urgency level (critical, high, medium, low)
- Add escalation reason and additional comments
- Specify additional contacts to notify
- Enable auto-escalation with time settings
- Review and confirm escalation before submission

**State Management**:
- `currentStep`: Tracks workflow step (select-level, configure, confirm, success)
- `selectedLevel`: Selected escalation level
- `urgency`: Priority/urgency setting
- `reason`: Escalation justification
- `comments`: Additional context
- `additionalContacts`: Array of extra recipients
- `autoEscalate`: Boolean for auto-escalation feature
- `escalationTime`: Minutes until auto-escalation

**Related Flows**:
- Called by: AlertDetailsFlow, Device monitoring views
- Triggers: Email/SMS notifications to escalation recipients

---

### AlertReassignmentFlow

**Purpose**: Facilitates the reassignment of alerts to appropriate team members or teams based on availability, workload, and expertise.

**Location**: `src/components/flows/alert/AlertReassignmentFlow.tsx`

**Props**:
```typescript
interface AlertReassignmentFlowProps {
  alert: DeviceAlert;           // Alert to reassign
  onBack: () => void;           // Navigate back handler
  onClose: () => void;          // Close flow handler
  currentRole: UserRole;        // Current user's role
}
```

**User Interactions**:
- Multi-step reassignment (select target, configure, confirm, success)
- Choose assignment type (individual or team)
- View recommended assignment based on alert type and team capacity
- Search team members by name, role, specialty, or location
- View team member availability, workload percentage, and ratings
- Select priority level for reassignment
- Add reassignment reason and special instructions
- Toggle knowledge transfer and notification options
- Review assignment summary before confirming

**State Management**:
- `currentStep`: Workflow step tracking
- `assignmentType`: Individual or team assignment
- `selectedUser`: Chosen team member
- `selectedTeam`: Chosen team
- `searchTerm`: Search filter text
- `priority`: Assignment priority level
- `reason`: Reassignment justification
- `instructions`: Special directions for assignee
- `transferKnowledge`: Include troubleshooting history
- `notifyOriginal`: Notify previous assignee

**Related Flows**:
- Called by: AlertDetailsFlow, Team management views
- Integrates: Team roster data, workload metrics

---

### AlertResolutionFlow

**Purpose**: Guides users through a structured alert resolution process with investigation steps, action planning, verification, and completion tracking.

**Location**: `src/components/flows/alert/AlertResolutionFlow.tsx`

**Props**:
```typescript
interface AlertResolutionFlowProps {
  onBack: () => void;           // Navigate back handler
  onClose: () => void;          // Close flow handler
  currentRole: UserRole;        // Current user's role
  alertData?: AlertData;        // Optional alert data
}
```

**User Interactions**:
- Four-step resolution process (alert details, investigation, resolution action, verification)
- View comprehensive alert details and system metrics
- Complete investigation checklist with action tracking
- Document investigation findings
- Select resolution type and action
- Add resolution notes and follow-up requirements
- Run verification checks to confirm resolution
- View resolution summary upon completion

**State Management**:
- `currentStep`: Current workflow stage (alert-details, investigation, resolution-action, verification, completion)
- `resolutionType`: Selected resolution approach
- `investigationNotes`: Documentation of findings
- `resolutionNotes`: Action details and steps taken
- `actionsTaken`: Array of completed investigation actions
- `verificationResults`: Results of verification checks
- `isSubmitting`: Loading state

**Related Flows**:
- Called by: Alert dashboards, device monitoring
- Creates: Resolution records, audit trail entries

---

### AlertSupportFlow

**Purpose**: Creates support tickets for alerts with detailed issue documentation, system data attachment, and multiple contact method options.

**Location**: `src/components/flows/alert/AlertSupportFlow.tsx`

**Props**:
```typescript
interface AlertSupportFlowProps {
  onBack: () => void;           // Navigate back handler
  onClose: () => void;          // Close flow handler
  currentRole: UserRole;        // Current user's role
  alertData?: SupportAlertData; // Optional alert context
}
```

**User Interactions**:
- Four-step support request process (contact type, ticket details, attach data, review/submit)
- Select contact method (phone, email, chat, escalation)
- Choose priority level with expected response times
- Select support category
- Provide subject line and detailed description
- Enter contact information
- Attach system data, logs, and performance metrics
- Preview attached data before submission
- Review complete ticket summary
- Receive ticket ID upon successful submission

**State Management**:
- `currentStep`: Workflow stage (contact-type, ticket-details, attach-data, review-submit, confirmation)
- `contactMethod`: Selected support channel
- `priority`: Urgency level
- `category`: Issue category
- `subject`: Brief summary
- `description`: Detailed explanation
- `contactInfo`: Phone or email
- `attachSystemData`: Include alert data
- `attachLogs`: Include system logs
- `attachMetrics`: Include performance metrics
- `isSubmitting`: Loading state
- `ticketId`: Generated ticket identifier

**Related Flows**:
- Called by: AlertDetailsFlow, Device monitoring
- Integrates: Support ticketing system

---

### EmergencyAlertFlow

**Purpose**: Manages emergency situations with real-time tracking, response coordination, emergency contacts, and escalation protocols.

**Location**: `src/components/flows/alert/EmergencyAlertFlow.tsx`

**Props**:
```typescript
interface EmergencyAlertFlowProps {
  onBack: () => void;           // Navigate back handler
  onClose: () => void;          // Close flow handler
  currentRole: UserRole;        // Current user's role
  vehicleId?: string;           // Optional vehicle identifier
  vehicleData?: VehicleData;    // Optional vehicle information
}
```

**User Interactions**:
- View emergency status overview dashboard
- Access quick emergency actions (declare emergency, call dispatch, contact team, mass alert)
- Monitor active emergency situations
- Create new emergency alerts with type, severity, location, and description
- View emergency response team status and dispatch
- Access emergency contact directory with availability
- Make emergency calls with duration tracking
- View alert history and updates
- Navigate between overview, active alerts, response team, and contacts tabs

**State Management**:
- `activeTab`: Current view (overview, alerts, response, contacts)
- `emergencyAlerts`: Array of emergency records
- `emergencyResponses`: Response team activities
- `emergencyContacts`: Contact directory
- `showNewAlertDialog`: New alert creation modal
- `showContactDialog`: Emergency call interface
- `activeEmergencyCall`: Call in progress status
- `callDuration`: Timer for active calls
- `selectedAlert`: Currently viewed alert
- `newAlert`: Form data for alert creation

**Related Flows**:
- Called by: Vehicle tracking, fleet management
- Integrates: Emergency response systems, dispatch services

---

### EscalationManagementFlow

**Purpose**: Provides a dialog-based interface for managing order escalations with response actions, timeline tracking, and resolution planning.

**Location**: `src/components/flows/alert/EscalationManagementFlow.tsx`

**Props**:
```typescript
interface EscalationManagementFlowProps {
  open: boolean;                // Dialog visibility
  onOpenChange: (open: boolean) => void; // Dialog state handler
  escalation?: EscalationData;  // Optional escalation data
  mode?: "view" | "respond" | "resolve"; // Operation mode
}
```

**User Interactions**:
- View escalation overview with priority and level indicators
- Review escalation timeline and history
- Respond to escalations with multi-step form
- Select response action (reassign, priority override, manual intervention, extend deadline, resolve)
- Choose assignee if reassigning
- Set priority level
- Provide resolution estimate
- Add response message
- Review response before submission
- Mark escalation as resolved

**State Management**:
- `currentStep`: Progress through response workflow (1-3)
- `responseData`: Form fields (action, assignee, message, priority, estimatedResolution, followUpRequired)

**Related Flows**:
- Called by: Order management, SLA monitoring
- Triggers: Notifications, reassignment actions

---

### ExceptionResolutionFlow

**Purpose**: Comprehensive exception management system for hardware, order, system, and inventory issues with multi-category filtering and resolution tracking.

**Location**: `src/components/flows/alert/ExceptionResolutionFlow.tsx`

**Props**:
```typescript
interface ExceptionResolutionFlowProps {
  onBack: () => void;           // Navigate back handler
  onClose: () => void;          // Close flow handler
  currentRole: UserRole;        // Current user's role
}
```

**User Interactions**:
- Switch between exception categories (hardware, order, system, inventory)
- View exception statistics dashboard
- Search and filter exceptions by status and priority
- Select exception to view detailed information
- View resolution progress with step tracking
- Add comments and updates
- Reassign exceptions to team members
- Escalate to higher levels
- Mark exceptions as resolved
- Access quick actions (contact reporter, add photos, generate reports, share updates, view history)

**State Management**:
- `activeTab`: Current category (hardware, order, system, inventory)
- `selectedException`: Currently viewed exception
- `viewMode`: List or detail view
- `statusFilter`: Filter by status
- `priorityFilter`: Filter by priority
- `searchTerm`: Search query
- `isLoading`: Loading states
- `showAssignDialog`: Reassignment dialog visibility
- `showEscalateDialog`: Escalation dialog visibility
- `newComment`: Comment input
- `assigneeSelection`: Selected assignee

**Related Flows**:
- Called by: Device monitoring, order management, inventory systems
- Integrates: Team management, issue tracking

---

### NotificationFlow

**Purpose**: Manages notification preferences and displays detailed notification information with customizable settings across categories and priority levels.

**Location**: `src/components/flows/alert/NotificationFlow.tsx`

**Props**:
```typescript
interface NotificationFlowProps {
  onBack: () => void;           // Navigate back handler
  onClose: () => void;          // Close flow handler
  currentRole: UserRole;        // Current user's role
  initialNotification?: Notification; // Optional notification to display
}
```

**User Interactions**:
- View notification details with priority and category badges
- Access notification metadata
- Toggle email notifications
- Toggle push notifications
- Toggle desktop notifications
- Enable/disable notifications by category (hardware, orders, inventory, system, user, performance)
- Filter by priority level (critical, high, medium, low)
- Configure quiet hours with start and end times
- Save notification preferences
- Refresh data

**State Management**:
- `activeTab`: Current view (details, settings)
- `selectedNotification`: Displayed notification
- `settings`: NotificationSettings object with preferences
- `isLoading`: Loading state

**Related Flows**:
- Called by: Notification center, alert dashboard
- Integrates: User preference system

---

### PicklistEquipmentAlertFlow

**Purpose**: Handles equipment malfunction alerts during picking operations with guided troubleshooting, replacement requests, and impact assessment.

**Location**: `src/components/flows/alert/PicklistEquipmentAlertFlow.tsx`

**Props**:
```typescript
interface PicklistEquipmentAlertFlowProps {
  onClose: () => void;          // Close flow handler
  currentRole: UserRole;        // Current user's role
  selectedPicklist: Picklist | null; // Context picklist
  equipmentType: string;        // Equipment category
  alertSeverity: 'critical' | 'high' | 'medium' | 'low'; // Severity level
}
```

**User Interactions**:
- Three-step process (diagnosis, action, resolution)
- View equipment status with battery level, detected issues, and diagnostics
- Assess productivity impact and downtime estimates
- Select quick action (request replacement, guided troubleshooting, contact support)
- Configure replacement request with type, priority, and delivery location
- Follow guided troubleshooting steps with checklist
- Contact technical support via phone or chat
- Track equipment delivery status
- View next steps upon resolution

**State Management**:
- `activeStep`: Current stage (diagnosis, action, resolution)
- `selectedAction`: Chosen resolution approach
- `notes`: User documentation
- `replacementRequested`: Replacement status
- `isProcessing`: Loading state

**Related Flows**:
- Called by: Picklist operations, device monitoring
- Integrates: Equipment management, technical support

---

### ReportIssueFlow

**Purpose**: Enables users to report device or inventory issues with detailed documentation, file attachments, and priority assignment.

**Location**: `src/components/flows/alert/ReportIssueFlow.tsx`

**Props**:
```typescript
interface ReportIssueFlowProps {
  onBack: () => void;           // Navigate back handler
  onClose: () => void;          // Close flow handler
  currentRole: UserRole;        // Current user's role
}
```

**User Interactions**:
- Select issue type (inventory or device)
- Choose issue category based on type
- Set priority level (low, medium, high, urgent)
- Enter location (for inventory) or device ID (for device issues)
- Optionally specify affected SKU
- Provide issue title and detailed description
- Upload supporting files (photos, screenshots, documents - max 3 files, 5MB each)
- Review issue summary
- Submit issue report
- Receive ticket number upon successful submission

**State Management**:
- `issueType`: Inventory or device
- `issueCategory`: Specific problem category
- `issuePriority`: Urgency level
- `issueTitle`: Brief summary
- `issueDescription`: Detailed explanation
- `location`: Physical location (inventory issues)
- `deviceId`: Equipment identifier (device issues)
- `affectedSKU`: Product code (inventory issues)
- `attachedFiles`: Array of uploaded files
- `isSubmitting`: Loading state
- `isSubmitted`: Success state

**Related Flows**:
- Called by: General navigation, quick action menus
- Creates: Issue tickets in tracking system

---

### SLAEscalationFlow

**Purpose**: Comprehensive SLA breach management system with multiple escalation levels, impact assessment, action tracking, and resolution planning.

**Location**: `src/components/flows/alert/SLAEscalationFlow.tsx`

**Props**:
```typescript
interface SLAEscalationFlowProps {
  onBack: () => void;           // Navigate back handler
  onClose: () => void;          // Close flow handler
  currentRole: UserRole;        // Current user's role
  orderId?: string;             // Optional order identifier
  escalationLevel?: 20 | 60;    // Optional breach level
}
```

**User Interactions**:
- View active escalations list with breach levels and status
- Select escalation to view details
- View escalation header with SLA progress metrics
- Access four tabs: Overview, Actions, Timeline, Resolution
- Acknowledge escalations
- Escalate to admin (for managers)
- Record actions with type and description
- Reassign tasks
- Send notifications
- Allocate resources
- Override processes
- View action history
- Monitor escalation timeline
- Review resolution plans
- Mark escalations as resolved
- Contact team members

**State Management**:
- `escalations`: Array of escalation records
- `selectedEscalation`: Currently viewed escalation
- `activeTab`: Current tab (overview, actions, timeline, resolution)
- `newAction`: Form data for recording actions
- `escalationNotes`: Documentation

**Related Flows**:
- Called by: Order management, SLA monitoring dashboards
- Integrates: Order processing system, team management

---

## Domain Summary

The **alert** domain is the critical nervous system of the warehouse application, providing:

1. **Real-time Monitoring**: Tracks device status, system health, and operational metrics
2. **Intelligent Escalation**: Automated and manual escalation paths based on severity and SLA breaches
3. **Emergency Response**: Comprehensive emergency management with contact coordination
4. **Exception Handling**: Multi-category exception resolution with workflow tracking
5. **Support Integration**: Direct integration with support ticketing and technical teams
6. **Notification Management**: Flexible notification preferences with quiet hours and filtering
7. **Issue Reporting**: User-friendly issue submission with file attachments
8. **Resolution Tracking**: End-to-end resolution workflows with verification steps

### Key Features Across Flows

- **Progressive Disclosure**: Multi-step workflows that guide users through complex processes
- **Context Preservation**: Flows maintain relevant data and provide it to related flows
- **Role-Based Access**: Different capabilities based on user role (staff, manager, admin)
- **Real-time Updates**: Live status tracking and notifications
- **Audit Trail**: Comprehensive action logging and history tracking
- **Mobile-First**: Responsive designs suitable for handheld devices
- **Severity-Based Routing**: Automatic prioritization and escalation based on severity
- **Team Collaboration**: Assignment, reassignment, and team coordination features

### Integration Points

- **Device Monitoring System**: All alert flows integrate with device health monitoring
- **Order Management**: SLA and escalation flows tied to order processing
- **Team Management**: Assignment and reassignment flows use team roster data
- **Support Systems**: Direct integration with ticketing and support platforms
- **Notification Services**: Email, SMS, and push notification delivery
- **Audit Logging**: All actions recorded for compliance and analysis

---

## Technical Notes

### Common Patterns

1. **Multi-Step Workflows**: Most flows use step-based navigation with validation
2. **Badge System**: Color-coded badges for severity, priority, and status
3. **Card Layouts**: Consistent use of shadcn/ui Card components
4. **Tab Navigation**: Complex views organized with Tabs component
5. **Loading States**: Async operations show loading indicators
6. **Success Confirmations**: Visual feedback on successful completions

### State Management

- Local component state using React hooks
- No global state management (Redux/Context) observed
- Props drilling for data passing between parent and child
- Mock data used for demonstrations

### Styling

- Tailwind CSS utility classes throughout
- Dark mode support with `dark:` prefixes
- Custom gradient backgrounds for primary actions
- Consistent color scheme for severity levels:
  - Critical/High: Red tones
  - Medium: Yellow/Orange tones
  - Low: Blue/Green tones

### Dependencies

- React for component architecture
- lucide-react for icons
- shadcn/ui component library
- sonner for toast notifications
- Custom UserRole type from App.tsx

---

**Documentation Version**: 1.0
**Last Updated**: 2025-01-26
**Total Flows**: 12
