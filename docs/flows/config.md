# Config Domain Flows Documentation

## Overview

The config domain contains flows responsible for system configuration, user management, operational settings, and administrative functions within the A2Z POS Warehouse Management Application. These flows provide comprehensive tools for administrators and managers to configure and control various aspects of the warehouse management system.

## Table of Contents

1. [ConfigurePicklistFlow](#configurepicklistflow)
2. [GlobalOperationsFlow](#globaloperationsflow)
3. [PicklistSystemConfigFlow](#picklistsystemconfigflow)
4. [ProfileSettingsFlow](#profilesettingsflow)
5. [SLAConfigurationFlow](#slaconfigurationflow)
6. [SystemConfigFlow](#systemconfigflow)
7. [SystemConfigurationFlow](#systemconfigurationflow)
8. [UserManagementFlow](#usermanagementflow)
9. [UserManagementFlowDashboard](#usermanagementflowdashboard)
10. [Domain Summary](#domain-summary)

---

## ConfigurePicklistFlow

### Purpose
Advanced configuration interface for individual picklists, allowing detailed customization of operational parameters, quality controls, routing algorithms, and performance metrics.

### Location
`src/components/flows/config/ConfigurePicklistFlow.tsx`

### Props
```typescript
interface ConfigurePicklistFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedPicklist: SelectedPicklist;
}

interface SelectedPicklist {
  id: string;
  orderNumber?: string;
  merchant?: string;
  [key: string]: unknown;
}
```

### User Interactions
- **Tab Navigation**: Switch between 6 configuration categories (General, Routing, Quality, Performance, Notifications, Security)
- **General Settings**:
  - Priority level selection (Low, Medium, High, Critical)
  - Warehouse zone assignment
  - Batch size slider (5-100 items)
  - Time limit input (30-480 minutes)
  - Auto-assignment toggle
- **Routing & Optimization**:
  - Algorithm selection (Basic, Shortest Path, Zone-Based, AI-Optimized)
  - Route optimization toggle
  - Multi-zone picking control
  - Return to start option
  - Congestion avoidance
  - Dynamic routing
- **Quality Control**:
  - Accuracy threshold slider (80-100%)
  - Maximum errors allowed input
  - Verification requirements toggles
  - Double-check option
  - Photo evidence requirement
  - Quality gates enablement
- **Performance Metrics**:
  - Target pick rate input
  - Max time per item setting
  - Break frequency configuration
  - Efficiency target percentage
  - Alert thresholds toggle
  - Real-time monitoring
- **Notifications & Alerts**:
  - Delay alerts toggle
  - Completion notifications
  - Error notifications
  - Escalation rules
  - Email and Slack integration
- **Security & Compliance**:
  - Access control toggle
  - Audit logging
  - Data encryption
  - Backup settings
  - Retention period input
  - Compliance mode
- **Advanced Mode Toggle**: Switch between basic and advanced settings views
- **Save/Reset Actions**: Save configuration or reset to default values

### State Management
- `activeTab`: Current configuration category
- `hasUnsavedChanges`: Tracks if changes need to be saved
- `isLoading`: Loading state during save operations
- `showAdvanced`: Controls visibility of advanced settings
- `config`: Complex nested state object containing all configuration settings across six categories

### Related Flows
- Called from: Dashboard or picklist management screens
- May trigger: Save confirmation dialogs
- Interacts with: Backend configuration APIs

---

## GlobalOperationsFlow

### Purpose
Provides a global overview and monitoring interface for multiple warehouse locations, displaying real-time metrics, system health, performance indicators, and location-specific details.

### Location
`src/components/flows/config/GlobalOperationsFlow.tsx`

### Props
```typescript
interface GlobalOperationsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Tab Navigation**: Switch between "Global Overview" and "Location Details"
- **Search & Filters**:
  - Location search input
  - Status filter dropdown (All, Operational, Maintenance, Critical)
  - Region filter dropdown
  - Refresh data button
- **Location Selection**: Click on location cards to view detailed information
- **Global Overview**:
  - View KPI cards (locations, orders, efficiency, uptime)
  - Monitor network performance metrics
  - View regional distribution charts
  - Check critical alerts
- **Location Details**:
  - View detailed metrics for selected location
  - Check system health indicators
  - Review active alerts
  - Monitor performance against targets
  - Contact location manager

### State Management
- `activeTab`: Current view (overview or location details)
- `selectedLocation`: Currently selected location for detailed view
- `viewMode`: Display mode (grid, map, or list)
- `statusFilter`: Filter for location operational status
- `regionFilter`: Filter for geographic regions
- `searchTerm`: Search query for location filtering
- `isLoading`: Loading state for data refresh
- `showAlerts`: Controls alert panel visibility
- `expandedSections`: Tracks expanded/collapsed sections

### Related Flows
- Called from: Main dashboard or admin panel
- May trigger: Location-specific configuration flows
- Interacts with: Real-time monitoring systems, location management APIs

---

## PicklistSystemConfigFlow

### Purpose
Comprehensive system configuration interface for picklist operations, managing settings for general operations, warehouse zones, devices, quality control, performance tracking, and notifications.

### Location
`src/components/flows/config/PicklistSystemConfigFlow.tsx`

### Props
```typescript
interface PicklistSystemConfigFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Tab Navigation**: Switch between 6 configuration sections (General, Zones, Devices, Quality, Performance, Alerts)
- **General Settings**:
  - Default pick time per item
  - Break interval configuration
  - Priority escalation threshold
  - Max picklists per user
  - System behavior toggles (auto-assign, quality checks, location scan, performance tracking)
- **Zone Configuration**:
  - Max zone capacity setting
  - Zone transition time
  - Auto-optimize routes toggle
  - Priority zone handling
  - Cross-zone picking allowance
  - Zone maintenance mode
- **Device Configuration**:
  - Scanner timeout setting
  - Auto-sync interval
  - Battery warning level
  - Offline mode enablement
  - Device authentication requirement
  - Voice commands toggle
- **Quality Control**:
  - Quality score threshold
  - Audit frequency percentage
  - Mandatory photo capture
  - Double-scan validation
  - Random audits toggle
  - Supervisor approval requirement
- **Performance Tracking**:
  - SLA warning threshold
  - Reporting interval selection
  - Real-time tracking toggle
  - Leaderboards display
  - Bonus tracking
  - Predictive analytics
- **Notification Settings**:
  - Priority alert threshold selection
  - Email, SMS, and push notification toggles
  - Delayed picklist alerts
  - Performance anomaly alerts
- **Save/Reset Actions**: Save configuration or reset to defaults

### State Management
- `activeTab`: Current configuration section
- `isSaving`: Tracks save operation status
- `hasChanges`: Indicates unsaved changes
- `configData`: Complex nested configuration object containing settings for all sections

### Related Flows
- Called from: System administration panel
- May trigger: Confirmation dialogs for configuration changes
- Interacts with: System configuration APIs, device management systems

---

## ProfileSettingsFlow

### Purpose
Personal profile management interface allowing users to update their information, notification preferences, security settings, and display preferences.

### Location
`src/components/flows/config/ProfileSettingsFlow.tsx`

### Props
```typescript
interface ProfileSettingsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Tab Navigation**: Switch between 4 tabs (Profile, Notifications, Security, Preferences)
- **Profile Tab**:
  - Update profile picture
  - Edit name fields (first/last name)
  - Update email address
  - Change phone number
  - Modify department
  - Update work location
  - View employee ID (read-only)
  - View role badge
- **Notifications Tab**:
  - Toggle email notifications
  - Toggle push notifications
  - Toggle SMS notifications
  - Enable/disable system alerts
  - Control order updates notifications
  - Manage inventory alerts
  - Configure task assignment notifications
- **Security Tab**:
  - Enable two-factor authentication
  - Configure session timeout
  - Toggle login alerts
  - Enable password expiration reminders
  - Change password button
- **Preferences Tab**:
  - Select timezone
  - Choose language preference
- **Save/Cancel Actions**: Save all changes or cancel modifications

### State Management
- `activeTab`: Current settings tab
- `isSaving`: Tracks save operation progress
- `profile`: User profile data (personal info, work details)
- `notifications`: Notification preference settings
- `security`: Security configuration settings

### Related Flows
- Called from: User menu or settings dropdown
- May trigger: Password change flow, email verification
- Interacts with: User profile APIs, authentication services

---

## SLAConfigurationFlow

### Purpose
Dialog-based flow for creating and editing SLA (Service Level Agreement) rules with escalation levels, notification settings, and compliance tracking.

### Location
`src/components/flows/config/SLAConfigurationFlow.tsx`

### Props
```typescript
interface SLAConfigurationFlowProps {
  open: boolean;
  onClose: () => void;
  rule?: SLARule | null;
}

interface SLARule {
  id: string;
  name: string;
  category: "picking" | "packing" | "dispatch" | "delivery" | "returns";
  threshold: number;
  escalationLevels: {
    level1: number;
    level2: number;
    level3: number;
  };
  autoAssignTimeout: number;
  status: "active" | "paused" | "inactive";
  compliance: number;
}
```

### User Interactions
- **Basic Information Section**:
  - Enter SLA rule name
  - Provide rule description
- **Escalation Levels Configuration**:
  - Level 1 (User Notification): Time input with unit selector (minutes/hours)
  - Level 2 (Manager Escalation): Time input with unit selector
  - Level 3 (Admin Escalation): Time input with unit selector
- **Notification Preferences**:
  - Toggle email alerts
  - Toggle SMS alerts
  - Toggle webhook alerts
- **Status Control**: Enable/disable SLA rule
- **Save/Cancel Actions**: Create new rule or update existing rule

### State Management
- `formData`: Form input values for SLA configuration
- `timeUnit1`, `timeUnit2`, `timeUnit3`: Time unit selections for each escalation level
- Form validation states for required fields

### Related Flows
- Called from: SLA management dashboard
- May trigger: Confirmation dialogs, validation errors
- Interacts with: SLA configuration APIs, notification services

---

## SystemConfigFlow

### Purpose
Multi-step system configuration wizard providing comprehensive management of system-wide settings, device policies, security configurations, and performance parameters with status monitoring.

### Location
`src/components/flows/config/SystemConfigFlow.tsx`

### Props
```typescript
interface SystemConfigFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Step 1 - Configuration Overview**:
  - Search configuration settings
  - Filter by category
  - View configuration section cards with last modified timestamps
  - Access recent configuration changes log
  - Navigate to specific configuration sections
- **Step 2 - Configuration Editor**:
  - Edit settings for selected section
  - View configuration tips and best practices
  - Save or reset changes
  - Navigate back to overview
- **Step 3 - System Status**:
  - View system health overview
  - Monitor database status
  - Check network and API status
  - Validate configuration sections
  - Export system reports
  - Refresh status data
- **Configuration Sections**:
  - General Settings (system name, timezone, language, backup)
  - Device Management (health checks, offline thresholds, alerts)
  - Security & Access (2FA, session timeout, API rate limits, encryption)
  - Notifications (email, SMS, alert frequency, escalation)
  - Performance (caching, concurrent users, database pool, optimization)
  - Integrations (external API, webhooks, sync intervals, timeouts)
- **Navigation Controls**: Previous/Next buttons, step indicators

### State Management
- `currentStep`: Current wizard step (1-3)
- `activeSection`: Selected configuration section
- `hasUnsavedChanges`: Tracks unsaved modifications
- `searchQuery`: Search filter text
- `filterCategory`: Category filter selection
- Configuration settings for each section

### Related Flows
- Called from: System administration dashboard
- May trigger: Validation warnings, save confirmations
- Interacts with: System configuration APIs, monitoring services

---

## SystemConfigurationFlow

### Purpose
Simplified system configuration interface that delegates to specialized components for displaying configuration sections and editing settings.

### Location
`src/components/flows/config/SystemConfigurationFlow.tsx`

### Props
```typescript
interface SystemConfigurationFlowProps {
  onClose: () => void;
  onBack: () => void;
  currentRole: UserRole;
}
```

### User Interactions
- **Section Overview**: View all configuration sections with status indicators
- **Section Selection**: Click on section to edit its settings
- **Configuration Editor**: Edit settings for selected section with save/cancel actions
- **Back Navigation**: Return to section overview from editor

### State Management
- `selectedSection`: Currently selected configuration section for editing
- `configSections`: Available configuration sections
- `configSettings`: Settings data for each section

### Related Flows
- Uses: `ConfigSectionsOverview` and `ConfigurationEditor` components
- Called from: System settings menu
- May trigger: Save confirmations, validation errors
- Interacts with: Configuration management APIs

---

## UserManagementFlow

### Purpose
Comprehensive user and role management system providing user creation/editing, role management, bulk operations, security settings, activity monitoring, and audit trail functionality.

### Location
`src/components/flows/config/UserManagementFlow.tsx`

### Props
```typescript
interface UserManagementFlowProps {
  currentRole: UserRole;
  onBack: () => void;
  onClose: () => void;
}
```

### User Interactions
- **Main Dashboard**:
  - View action cards for different management operations
  - Access manage users, create role, manage roles, bulk operations, user activity
  - View recent activity feed
- **Create/Edit User Form** (3 tabs):
  - **Basic Info Tab**: Name, email, phone, employee ID, department, emergency contact
  - **Role & Permissions Tab**: Role selection, user status, additional permission checkboxes by category
  - **Security Tab**: Password fields (for new users), welcome email option, password change requirement
- **Create/Edit Role Form**:
  - Role name and description
  - Color picker for role badge
  - Permission selection by category with select all/deselect all
- **Manage Users View**:
  - Search users
  - Filter by role and status
  - View user cards with details
  - Edit or view user actions
- **Manage Roles View**:
  - Search roles
  - View role cards with user counts
  - Edit role actions
- **Bulk Operations**:
  - Import users via CSV upload
  - Export users in various formats (CSV, Excel, JSON)
- **Security Settings**:
  - Configure password policy (length, expiry, requirements)
  - Session management settings (timeout, concurrent sessions)
- **User Activity**:
  - Search activity logs
  - Filter by time period
  - View user actions with IP addresses
- **Permissions Matrix**:
  - View comprehensive role permissions table
  - Compare permissions across roles
- **Audit Trail**:
  - Search audit logs
  - Filter by change type
  - View detailed change history

### State Management
- `mode`: Current operation mode (create-user, edit-user, create-role, edit-role, manage-users, manage-roles, bulk-operations, security-settings, user-activity, permissions-matrix, audit-trail)
- `userForm`: User form data with validation errors
- `roleForm`: Role form data with validation
- `errors`: Form validation errors
- `isLoading`: Loading state for save operations
- `showPassword`: Password visibility toggle
- `activeTab`: Active tab in multi-tab forms
- `permissionConflicts`: Detected permission conflicts
- `selectedUserId`, `selectedRoleId`: Currently selected entities for editing

### Related Flows
- Called from: Admin dashboard
- May trigger: Email verification, password reset flows
- Interacts with: User management APIs, authentication services, audit logging

---

## UserManagementFlowDashboard

### Purpose
Dashboard component providing overview, user listing, role management, and permissions visualization for the user management system.

### Location
`src/components/flows/config/UserManagementFlowDashboard.tsx`

### Props
```typescript
interface UserManagementDashboardProps {
  users: UserData[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filterRole: string;
  setFilterRole: (role: string) => void;
  filterStatus: string;
  setFilterStatus: (status: string) => void;
  viewMode: "overview" | "users" | "roles" | "permissions";
  setViewMode: (mode: "overview" | "users" | "roles" | "permissions") => void;
  onCreateUser?: () => void;
  onEditUser?: (user: UserData) => void;
  onViewUser?: (user: UserData) => void;
  permissions: Permission[];
}
```

### User Interactions
- **Tab Navigation**: Switch between Overview, Users, Roles, and Permissions tabs
- **Overview Tab**:
  - View user statistics (total, active, pending, suspended)
  - Monitor recent user activity
- **Users Tab**:
  - Search users by name, email, or employee ID
  - Filter by role and status
  - Add new user button
  - View detailed user cards
  - Edit or view individual users
  - Clear filters button when no results
- **Roles Tab**:
  - View role overview cards
  - See user counts per role
  - Display role descriptions and access levels
- **Permissions Tab**:
  - View permissions organized by category
  - See permission levels (read, write, admin)
  - Review permission descriptions

### State Management
- Controlled by parent component through props
- No internal state management
- Pure presentational component with callbacks

### Related Flows
- Used by: UserManagementFlow
- Triggers: User/role editing callbacks passed from parent
- Displays: Data provided through props

---

## Domain Summary

### Purpose of Config Domain
The config domain serves as the administrative backbone of the A2Z POS Warehouse Management Application, providing comprehensive tools for:

- **System Configuration**: Global settings, operational parameters, and performance tuning
- **User Management**: User accounts, roles, permissions, and access control
- **Operational Settings**: Picklist configuration, zone management, device policies
- **Quality Control**: SLA definitions, quality thresholds, compliance tracking
- **Monitoring**: System health, user activity, audit trails, performance metrics
- **Security**: Authentication settings, access controls, encryption policies

### Key Features Across Config Flows

1. **Granular Control**: Fine-tuned settings at multiple levels (system, location, picklist)
2. **Role-Based Access**: Different configuration options based on user roles
3. **Real-Time Monitoring**: Live status updates and performance metrics
4. **Validation & Warnings**: Built-in validation with conflict detection
5. **Audit Trail**: Complete tracking of configuration changes
6. **Bulk Operations**: Efficient management of multiple entities
7. **Multi-Step Wizards**: Guided configuration for complex settings
8. **Search & Filtering**: Easy navigation through large configuration sets
9. **Visual Feedback**: Status indicators, progress bars, color-coded badges
10. **Responsive Design**: Adaptive layouts for different screen sizes

### User Roles Supported
- **super-admin (Warehouse Admin)**: Full access to all configuration features
- **warehouse-manager**: Access to operational configurations and team management
- **fulfillment-staff (Warehouse User)**: Limited access to personal settings only

### Common Patterns
- Tab-based navigation for multi-section interfaces
- Card-based layouts for configuration sections
- Modal/dialog patterns for focused editing
- Search and filter capabilities throughout
- Save/cancel/reset action patterns
- Loading states and progress indicators
- Validation with inline error messages
- Status badges and color-coded indicators
- Recent activity/change logs
- Export/import functionality

### Integration Points
- User authentication and authorization services
- System configuration APIs
- Audit logging services
- Notification systems (email, SMS, push)
- Real-time monitoring systems
- Device management systems
- Performance tracking services
- Backup and data management systems

---

## Best Practices for Config Flows

1. **Always validate user input** before saving configuration changes
2. **Provide clear feedback** on save operations with success/error messages
3. **Show unsaved changes warnings** before navigation
4. **Use appropriate role checks** to restrict access to sensitive configurations
5. **Log all configuration changes** for audit trail
6. **Provide tooltips and help text** for complex settings
7. **Implement confirmation dialogs** for destructive operations
8. **Cache configuration data** appropriately to reduce API calls
9. **Handle loading states gracefully** during data fetches
10. **Provide search and filter** for large configuration sets
