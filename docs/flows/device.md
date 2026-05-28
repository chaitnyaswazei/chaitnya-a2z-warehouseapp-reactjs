# Device Domain Flows Documentation

## Overview

The **device domain** encompasses all flows related to device management within the A2Z POS Warehouse Management Application. This domain handles device inventory, assignment, configuration, health monitoring, status management, maintenance, and personalization workflows. These flows enable warehouse managers, technicians, and staff to effectively manage POS hardware throughout its lifecycle—from initial registration to deployment, maintenance, and reassignment.

## Table of Contents

1. [AddDeviceFlow](#adddeviceflow)
2. [AssignDevicesFlow](#assigndevicesflow)
3. [ConfigureDeviceFlow](#configuredeviceflow)
4. [DeviceDetailsFlow](#devicedetailsflow)
5. [DeviceFilterFlow](#devicefilterflow)
6. [DeviceHealthFlow](#devicehealthflow)
7. [DevicePersonalizationFlow](#devicepersonalizationflow)
8. [DeviceStatusFlow](#devicestatusflow)
9. [DeviceTypeFlow](#devicetypeflow)
10. [EquipmentMaintenanceFlow](#equipmentmaintenanceflow)
11. [MaintenanceRecordDetailsFlow](#maintenancerecorddetailsflow)
12. [MonitorDevicesFlow](#monitordevicesflow)
13. [ReassignDeviceFlow](#reassigndeviceflow)
14. [VehicleMaintenanceFlow](#vehiclemaintenanceflow)

---

## Flow Details

### AddDeviceFlow

- **Purpose**: Register new devices into the warehouse inventory management system
- **Location**: `src/components/flows/device/AddDeviceFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close the flow dialog
  - `currentRole: UserRole` - Current user's role for permission control
  - `open: boolean` - Dialog open state
  - `onSuccess?: (data: Record<string, any>) => void` - Callback on successful device addition
- **User Interactions**:
  - Fill comprehensive device form with validation across three sections:
    - **Basic Information**: Device type, serial number, model, manufacturer
    - **Assignment & Location**: Pre-assignment to merchant (optional), storage location, device condition, priority level
    - **Technical Configuration**: Testing requirements, firmware version, warranty details, purchase information, notes
  - Submit form to add device to inventory
  - Real-time validation with error messages
  - Success/error state display with automatic closure
- **State Management**:
  - `formState`: "idle" | "submitting" | "success" | "error"
  - `errorMessage`: Error display string
- **Related Flows**: None directly, but newly added devices can be configured via ConfigureDeviceFlow

---

### AssignDevicesFlow

- **Purpose**: Assign devices to technicians for management and responsibility tracking
- **Location**: `src/components/flows/device/AssignDevicesFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close the assignment interface
  - `currentRole: UserRole` - Current user's role for permission control
- **User Interactions**:
  - View available devices needing assignment vs. assigned devices
  - View technician profiles with availability, skills, workload, performance metrics
  - Select devices and technicians for assignment
  - Toggle between manual and auto-assignment modes
  - Apply bulk assignments or use auto-assignment algorithm
  - Filter technicians by availability, location, and skills
  - View team workload distribution and balancing recommendations
  - Access assignment history and analytics
- **State Management**:
  - `activeTab`: "assign" | "technicians" | "workload" | "history"
  - `selectedDevices`: Array of device IDs
  - `selectedTechnicians`: Array of technician IDs
  - `assignmentMode`: "manual" | "auto"
  - `searchQuery`, `filterCriteria`: Search and filter state
- **Related Flows**: ReassignDeviceFlow (for changing assignments)

---

### ConfigureDeviceFlow

- **Purpose**: Configure device settings and parameters for deployment
- **Location**: `src/components/flows/device/ConfigureDeviceFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close configuration interface
  - `currentRole: UserRole` - Current user's role for permission control
  - `deviceData?: DeviceData` - Optional device data object
- **User Interactions**:
  - Navigate through 3-step configuration process
  - **Step 1**: Select configuration section (General, Network, Payment, Peripherals, Display, Security)
  - **Step 2**: Edit settings with tabs for each configuration category
  - **Step 3**: Review and confirm applied configuration
  - Export/import configuration templates
  - Clone configuration to other devices
  - Apply saved configuration templates
  - Track unsaved changes with reset option
- **State Management**:
  - `currentStep`: 1 | 2 | 3
  - `activeTab`: "general" | "network" | "payment" | "peripherals" | "display" | "security"
  - `hasUnsavedChanges`: boolean
  - `isApplying`: boolean
  - `applyProgress`: number (0-100)
- **Related Flows**: AddDeviceFlow (new devices may need configuration)

---

### DeviceDetailsFlow

- **Purpose**: Display comprehensive device information and history
- **Location**: `src/components/flows/device/DeviceDetailsFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close details view
  - `currentRole: UserRole` - Current user's role for permission control
  - `deviceId?: string` - Device identifier
  - `open: boolean` - Dialog open state
- **User Interactions**:
  - View device overview with health metrics (status, battery, signal, health score)
  - Review detailed device information (type, model, serial, firmware, location)
  - Check deployment information if assigned to merchant
  - View maintenance and warranty details
  - Review financial information (purchase price, supplier)
  - Access activity history log
  - Export, share, or edit device information (role-dependent)
- **State Management**:
  - `device`: DeviceData | null
  - `isLoading`: boolean
  - `activeTab`: "overview" | "activity"
- **Related Flows**: DeviceHealthFlow (health monitoring), MaintenanceRecordDetailsFlow (maintenance details)

---

### DeviceFilterFlow

- **Purpose**: Advanced filtering and search for devices
- **Location**: `src/components/flows/device/DeviceFilterFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close filter interface
  - `currentRole: UserRole` - Current user's role for permission control
- **User Interactions**:
  - Quick search by device name, serial, merchant, or location
  - Filter by multiple criteria:
    - **Status**: Online, Offline, Maintenance, Error
    - **Device Type**: Terminals, Printers, Scanners, Payment Devices
    - **Health Status**: Healthy, Warning, Critical
    - **Location**: Warehouse zones and mobile units
    - **Assignment**: Technician assignments or unassigned
    - **Merchant**: Deployed merchant locations
    - **Performance Metrics**: Battery range, signal range, uptime, last seen
    - **Advanced**: Manufacturer, firmware version, issues only, maintenance required, favorites
  - Save filter presets
  - Clear all filters or individual selections
  - Apply filters with unsaved changes tracking
  - View filter summary with active filter count
- **State Management**:
  - `activeSection`: Filter category currently viewing
  - `filters`: FilterCriteria object with all filter values
  - `hasChanges`: boolean
  - `appliedFilters`: number
  - `showAdvanced`: boolean
- **Related Flows**: None directly, but filters are used across device management interfaces

---

### DeviceHealthFlow

- **Purpose**: Monitor and manage device health across the fleet
- **Location**: `src/components/flows/device/DeviceHealthFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close health monitoring interface
  - `currentRole: UserRole` - Current user's role for permission control
- **User Interactions**:
  - View fleet health overview with overall health score and distribution
  - Monitor health metrics (uptime, battery, signal, temperature, memory, storage)
  - Review health issues by device with severity and category
  - Access device-specific health details with health score and last check time
  - Run diagnostics (full system scan, battery test, network test, temperature check)
  - Filter devices showing only those with issues
  - View diagnostic history
  - Configure health alerts
  - Export health reports
  - Schedule maintenance based on health issues
- **State Management**:
  - `activeTab`: "overview" | "devices" | "issues" | "diagnostics"
  - `selectedTimeRange`: "1h" | "24h" | "7d" | "30d"
  - `selectedDevices`: Array of device IDs
  - `showOnlyIssues`: boolean
  - `searchQuery`: string
  - `isRunningDiagnostics`: boolean
- **Related Flows**: DeviceDetailsFlow (detailed device info), EquipmentMaintenanceFlow (maintenance actions)

---

### DevicePersonalizationFlow

- **Purpose**: Configure devices for merchant-specific deployment
- **Location**: `src/components/flows/device/DevicePersonalizationFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close personalization interface
  - `currentRole: UserRole` - Current user's role for permission control
- **User Interactions**:
  - Navigate through 4-step personalization process:
    - **Device Scan**: Scan or manually enter device serial number
    - **Profile**: Review merchant profile and configuration template
    - **Progress**: Monitor personalization steps (scanning, profile loading, configuration flash, quality testing, label generation)
    - **Complete**: View summary and print labels
  - View recently scanned devices
  - Validate device serial numbers
  - Start personalization process
  - Print device labels after completion
  - Process next device immediately
- **State Management**:
  - `currentStep`: 1 | 2 | 3 | 4
  - `scanResult`: string
  - `personalizationProgress`: number (0-100)
  - `isPersonalizing`: boolean
  - `activeTab`: "scan" | "profile" | "progress" | "complete"
- **Related Flows**: ConfigureDeviceFlow (general configuration), AddDeviceFlow (device registration)

---

### DeviceStatusFlow

- **Purpose**: Manage and monitor device status across the fleet
- **Location**: `src/components/flows/device/DeviceStatusFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close status management interface
  - `currentRole: UserRole` - Current user's role for permission control
- **User Interactions**:
  - View status distribution overview (online, offline, maintenance, error, standby, updating)
  - Monitor status trends over 24 hours
  - Select devices for bulk status changes
  - Change individual device status with reason and notes
  - Configure automation rules (auto-offline detection, low battery alerts, scheduled maintenance)
  - View status change history
  - Schedule status changes
  - Notify stakeholders of status changes
  - Export status reports
- **State Management**:
  - `activeTab`: "overview" | "devices" | "automation"
  - `selectedDevices`: Array of device IDs
  - `bulkAction`: StatusAction | null
  - `showBulkModal`: boolean
  - `isSubmitting`: boolean
  - `autoRules`: Array of StatusRule
- **Related Flows**: DeviceHealthFlow (health monitoring), MonitorDevicesFlow (alert monitoring)

---

### DeviceTypeFlow

- **Purpose**: Manage and analyze devices by type classification
- **Location**: `src/components/flows/device/DeviceTypeFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close device type management interface
  - `currentRole: UserRole` - Current user's role for permission control
- **User Interactions**:
  - View overall device statistics (total devices, online, offline, maintenance, health score)
  - Review device distribution by type with percentages
  - Analyze performance by type (uptime, online count, errors)
  - View detailed type information including:
    - Status breakdown (online, offline, maintenance, error)
    - Average uptime and device age
    - Battery support and connectivity options
    - Common issues by type
    - Manufacturer information
  - Search and sort device types by count, uptime, name, or issues
  - Toggle between grid and list view
  - Select multiple types for bulk management
  - View deployment analytics by zone and merchant
  - Access performance comparison table
  - Export device type reports
- **State Management**:
  - `activeTab`: "overview" | "types" | "analytics"
  - `selectedTypes`: Array of device type values
  - `viewMode`: "grid" | "list"
  - `searchQuery`: string
  - `sortBy`: "count" | "uptime" | "name" | "issues"
- **Related Flows**: DeviceFilterFlow (filtering by type), DeviceHealthFlow (health by type)

---

### EquipmentMaintenanceFlow

- **Purpose**: Inspect and maintain POS hardware equipment
- **Location**: `src/components/flows/device/EquipmentMaintenanceFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close maintenance workflow
  - `currentRole: UserRole` - Current user's role for permission control
- **User Interactions**:
  - Navigate through 5-step maintenance process:
    - **Scan**: Scan equipment barcode or manual entry, view equipment requiring maintenance
    - **Inspect**: Perform inspection checklist (physical condition, functional tests), add inspection notes
    - **Report Issues**: Review existing and new issues from inspection failures
    - **Schedule**: Assign technician, set timeline, review maintenance summary
    - **Complete**: View completion summary and close process
  - Search and filter equipment
  - Quick scan shortcuts for recent equipment
  - Complete inspection checklists with pass/fail options
  - Assign available technicians based on specialties
  - View equipment details (name, category, serial, location, status, priority)
- **State Management**:
  - `currentStep`: "scan" | "inspect" | "report-issues" | "schedule" | "complete"
  - `scanMode`: "barcode" | "manual"
  - `isScanning`: boolean
  - `currentItem`: MaintenanceItem | null
  - `searchQuery`: string
  - `inspectionResults`: Record of pass/fail results
  - `reportedIssues`: Array of MaintenanceIssue
  - `maintenanceNotes`: string
  - `selectedTechnician`: string
  - `scheduledDate`: string
- **Related Flows**: MaintenanceRecordDetailsFlow (maintenance history), DeviceHealthFlow (health monitoring)

---

### MaintenanceRecordDetailsFlow

- **Purpose**: Display comprehensive maintenance record information
- **Location**: `src/components/flows/device/MaintenanceRecordDetailsFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close details view
  - `currentRole: UserRole` - Current user's role for permission control
  - `maintenanceRecord: MaintenanceRecord` - Maintenance record to display
- **User Interactions**:
  - View maintenance details (description, category, type, priority, dates, technician)
  - Monitor progress and status with visual progress indicator
  - Review estimated vs. actual time and costs
  - View work items performed with completion status and technician notes
  - Review parts and materials used with supplier and warranty information
  - Access status timeline with chronological updates
  - View documents and photos (work orders, before/after photos, receipts)
  - Edit, export, or share maintenance record (role-dependent)
- **State Management**:
  - `activeTab`: "overview" | "work" | "parts" | "timeline" | "documents"
  - `workItems`: Array of WorkItem
  - `parts`: Array of Part
  - `statusUpdates`: Array of StatusUpdate
- **Related Flows**: EquipmentMaintenanceFlow (creating records), VehicleMaintenanceFlow (vehicle-specific maintenance)

---

### MonitorDevicesFlow

- **Purpose**: Monitor devices and manage alerts in real-time
- **Location**: `src/components/flows/device/MonitorDevicesFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close monitoring dashboard
  - `currentRole: UserRole` - Current user's role for permission control
- **User Interactions**:
  - View active alerts with severity, device, and status
  - Perform alert actions based on role permissions:
    - View details
    - Acknowledge alert
    - Resolve alert
    - Escalate alert
    - Assign/reassign alert
    - Auto-resolve
  - Filter alerts by status and severity
  - Access detailed alert information
  - Escalate critical alerts to managers
  - Reassign alerts to different technicians
  - View alert history and resolution status
  - Monitor last updated timestamp
- **State Management**:
  - `activeTab`: "alerts"
  - `activeAlertFlow`: "details" | "escalate" | "reassign" | null
  - `selectedAlert`: DeviceAlert | null
  - Uses `useDeviceMonitoring` hook for data and actions
- **Related Flows**:
  - AlertDetailsFlow (detailed alert view)
  - AlertEscalationFlow (escalating alerts)
  - AlertReassignmentFlow (reassigning alerts)
  - DeviceHealthFlow (health monitoring)
  - DeviceStatusFlow (status management)

---

### ReassignDeviceFlow

- **Purpose**: Transfer device responsibility between technicians
- **Location**: `src/components/flows/device/ReassignDeviceFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close reassignment interface
  - `currentRole: UserRole` - Current user's role for permission control
  - `selectedDevice?: SelectedDevice` - Device to reassign
- **User Interactions**:
  - View device information (name, model, location, current technician)
  - Select reassignment reason with approval requirements
  - Set urgency level (low, normal, high, urgent)
  - Schedule handover (immediate, scheduled, next shift)
  - Add additional notes
  - Toggle stakeholder notifications
  - View recommended technician based on skills and workload
  - Search and filter available technicians
  - Review technician profiles with availability, workload, performance, and skills
  - Complete handover checklist (device status, pending work, documentation, knowledge transfer, access handoff)
  - View reassignment history
  - Submit reassignment request
- **State Management**:
  - `activeTab`: "details" | "technicians" | "handover" | "history"
  - `searchQuery`: string
  - `selectedFromTech`: string
  - `selectedToTech`: string
  - `reassignmentReason`: string
  - `urgency`: string
  - `handoverDate`: string
  - `notes`: string
  - `notifyStakeholders`: boolean
  - `handoverSteps`: Array of HandoverStep
  - `isSubmitting`: boolean
- **Related Flows**: AssignDevicesFlow (initial assignment), MonitorDevicesFlow (alert reassignment)

---

### VehicleMaintenanceFlow

- **Purpose**: Manage maintenance for delivery vehicles
- **Location**: `src/components/flows/device/VehicleMaintenanceFlow.tsx`
- **Props**:
  - `onBack: () => void` - Navigate to previous screen
  - `onClose: () => void` - Close vehicle maintenance interface
  - `currentRole: UserRole` - Current user's role for permission control
  - `vehicleId?: string` - Vehicle identifier
  - `vehicleData?: object` - Vehicle data object
- **User Interactions**:
  - View vehicle health overview (overall health, open issues, due maintenance, in-progress work)
  - Review recent maintenance activities
  - Create new maintenance records with type, category, priority, scheduling, and technician assignment
  - Report maintenance issues with title, description, severity, and category
  - Track open issues with assignment and estimated costs
  - View maintenance schedule with frequencies, due dates, and costs
  - Add new scheduled maintenance items
  - Access detailed maintenance records (work performed, parts used, timeline, documents)
  - View vehicle information (type, driver, mileage)
  - Export maintenance reports
  - Refresh maintenance data
- **State Management**:
  - `activeTab`: "overview" | "records" | "issues" | "schedule"
  - `maintenanceRecords`: Array of MaintenanceRecord
  - `maintenanceIssues`: Array of MaintenanceIssue
  - `maintenanceSchedule`: Array of MaintenanceSchedule
  - `showNewMaintenanceDialog`: boolean
  - `showIssueDialog`: boolean
  - `showScheduleDialog`: boolean
  - `selectedRecord`: MaintenanceRecord | null
  - `selectedIssue`: MaintenanceIssue | null
  - `showMaintenanceDetailsDialog`: boolean
  - `selectedMaintenanceForDetails`: MaintenanceRecord | null
  - `newMaintenance`: Form state object
  - `newIssue`: Form state object
- **Related Flows**: MaintenanceRecordDetailsFlow (detailed maintenance view), EquipmentMaintenanceFlow (equipment-specific maintenance)

---

## Domain Summary

The **device domain** provides comprehensive device lifecycle management for the A2Z POS Warehouse Management Application. The flows work together to enable:

### Core Capabilities

1. **Device Inventory Management**
   - AddDeviceFlow for registration
   - DeviceDetailsFlow for information viewing
   - DeviceTypeFlow for type-based analysis

2. **Device Assignment & Responsibility**
   - AssignDevicesFlow for initial assignments
   - ReassignDeviceFlow for transfers
   - MonitorDevicesFlow for alert management

3. **Device Configuration & Deployment**
   - ConfigureDeviceFlow for settings
   - DevicePersonalizationFlow for merchant-specific setup

4. **Device Health & Status**
   - DeviceHealthFlow for monitoring
   - DeviceStatusFlow for status management
   - MonitorDevicesFlow for real-time alerts

5. **Maintenance & Service**
   - EquipmentMaintenanceFlow for inspections
   - VehicleMaintenanceFlow for vehicles
   - MaintenanceRecordDetailsFlow for records

6. **Search & Analysis**
   - DeviceFilterFlow for advanced filtering
   - DeviceTypeFlow for type analytics

### User Roles

The domain respects role-based access control:
- **Super Admin**: Full access to all flows and actions
- **Warehouse Manager**: Management and oversight capabilities
- **Fulfillment Staff**: Limited access focused on assigned devices

### Integration Points

These flows integrate with:
- Order management (device deployment)
- User management (technician profiles)
- Reporting (analytics and exports)
- Notification system (alerts and status changes)

### Best Practices

When working with device domain flows:
1. Always validate user permissions before allowing actions
2. Maintain audit trails for assignments, status changes, and maintenance
3. Provide clear feedback for long-running operations (scanning, personalization)
4. Use role-appropriate language and features
5. Ensure data consistency across related flows
6. Enable bulk operations where appropriate for efficiency
7. Support both quick actions and detailed workflows

---

**Document Version**: 1.0
**Last Updated**: 2025-01-15
**Domain**: Device Management
**Total Flows**: 14
