# A2Z POS Warehouse Management - Flow Documentation

**Version**: 1.0.0
**Last Updated**: November 26, 2025
**Total Flows**: 168 components across 13 domains

---

## Overview

This directory contains comprehensive documentation for all 168 flow components in the A2Z POS Warehouse Management Application. Flows are organized by domain to facilitate easy navigation and maintenance.

## Quick Stats

| Domain | Flows | Documentation |
|--------|-------|---------------|
| [Alert](#alert-domain) | 12 | [alert.md](./alert.md) |
| [Analytics](#analytics-domain) | 11 | [analytics.md](./analytics.md) |
| [Config](#config-domain) | 9 | [config.md](./config.md) |
| [Device](#device-domain) | 14 | [device.md](./device.md) |
| [Dispatch](#dispatch-domain) | 23 | [dispatch.md](./dispatch.md) |
| [Document](#document-domain) | 7 | [document.md](./document.md) |
| [HRMS](#hrms-domain) | 5 | [hrms.md](./hrms.md) |
| [Inventory](#inventory-domain) | 26 | [inventory.md](./inventory.md) |
| [Merchant](#merchant-domain) | 7 | [merchant.md](./merchant.md) |
| [Order](#order-domain) | 16 | [order.md](./order.md) |
| [Return](#return-domain) | 8 | [return.md](./return.md) |
| [Support](#support-domain) | 9 | [support.md](./support.md) |
| [Task](#task-domain) | 21 | [task.md](./task.md) |
| **TOTAL** | **168** | |

---

## Domain Descriptions

### Alert Domain
**File**: [alert.md](./alert.md) | **Flows**: 12

Handles all alert, notification, and escalation management throughout the warehouse system.

**Key Flows**:
- `AlertDetailsFlow` - View comprehensive alert information
- `AlertEscalationFlow` - Multi-level escalation management
- `EmergencyAlertFlow` - Emergency situation handling
- `SLAEscalationFlow` - SLA breach management
- `ReportIssueFlow` - General issue reporting

---

### Analytics Domain
**File**: [analytics.md](./analytics.md) | **Flows**: 11

Provides reporting, analytics dashboards, and data export capabilities.

**Key Flows**:
- `AnalyticsDashboardFlow` - Main analytics dashboard with 4 tabs
- `GenerateReportFlow` - Custom report generation
- `SLAMonitoringFlow` - SLA compliance tracking
- `TeamPerformanceFlow` - Team and individual performance metrics
- `ReportsScheduleFlow` - Automated report scheduling

---

### Config Domain
**File**: [config.md](./config.md) | **Flows**: 9

System configuration, user management, and profile settings.

**Key Flows**:
- `SystemConfigurationFlow` - System-wide settings
- `UserManagementFlow` - User and role management
- `ProfileSettingsFlow` - Personal profile configuration
- `SLAConfigurationFlow` - SLA rule configuration
- `GlobalOperationsFlow` - Multi-warehouse operations

---

### Device Domain
**File**: [device.md](./device.md) | **Flows**: 14

Device management, monitoring, and maintenance workflows.

**Key Flows**:
- `AddDeviceFlow` - New device registration
- `MonitorDevicesFlow` - Real-time device monitoring
- `DeviceHealthFlow` - Fleet health dashboard
- `EquipmentMaintenanceFlow` - Maintenance scheduling
- `ConfigureDeviceFlow` - Device configuration wizard

---

### Dispatch Domain
**File**: [dispatch.md](./dispatch.md) | **Flows**: 23

Shipping, delivery, and logistics management.

**Key Flows**:
- `DispatchTrackPackagesFlow` - Package tracking
- `DispatchAssignRoutesFlow` - Route assignment
- `RouteOptimizationFlow` - AI-powered route optimization
- `PrintShippingLabelFlow` - Label generation
- `DeliveryHandoverFlow` - Carrier handover process

---

### Document Domain
**File**: [document.md](./document.md) | **Flows**: 7

Document management, audit logs, and compliance.

**Key Flows**:
- `AuditLogsFlow` - Audit log viewing and search
- `DocumentViewerFlow` - Document preview with annotations
- `ComplianceDocumentFlow` - Compliance document management
- `HardwareReceivingFlow` - Hardware receiving workflow

---

### HRMS Domain
**File**: [hrms.md](./hrms.md) | **Flows**: 5

Human resource management including scheduling and time tracking.

**Key Flows**:
- `ViewScheduleFlow` - Work schedule viewing
- `LeaveRequestFlow` - Leave request submission
- `TimesheetManagementFlow` - Timesheet entry and editing
- `EmployeeOverviewFlow` - Employee profile and metrics

---

### Inventory Domain
**File**: [inventory.md](./inventory.md) | **Flows**: 26

Comprehensive inventory management and stock control.

**Key Flows**:
- `SearchItemsFlow` - Fast item search
- `AddItemFlow` - New item creation
- `AdjustStockFlow` - Stock level adjustments
- `LocateItemNavigationFlow` - Navigate to item location
- `MonitorInventoryFlow` - Real-time inventory monitoring
- `BulkUpdateFlow` - Batch item updates

---

### Merchant Domain
**File**: [merchant.md](./merchant.md) | **Flows**: 7

Merchant document management and monitoring.

**Key Flows**:
- `MerchantMonitorFlow` - Merchant monitoring dashboard
- `MerchantUploadDocumentFlow` - Document upload wizard
- `MerchantReviewDocumentFlow` - Document review workflow
- `MerchantCategoriesFlow` - Category management

---

### Order Domain
**File**: [order.md](./order.md) | **Flows**: 16

Order processing from creation to delivery.

**Key Flows**:
- `CreateNewOrderFlow` - New order creation
- `OrderPickingFlow` - Item picking workflow
- `OrderPackingFlow` - Packing process
- `ShipOrderFlow` - Shipping execution
- `OrderTrackingFlow` - Order status tracking
- `CancellationProcessFlow` - Order cancellation

---

### Return Domain
**File**: [return.md](./return.md) | **Flows**: 8

Return processing and reverse logistics.

**Key Flows**:
- `ReturnHandlingFlow` - Complete return processing
- `ReturnInspectionFlow` - Quality inspection
- `SupplierReturnFlow` - Supplier returns
- `DamageReportFlow` - Damage documentation
- `SubstitutionRequestFlow` - Product substitution

---

### Support Domain
**File**: [support.md](./support.md) | **Flows**: 9

Help desk, system health, and team support.

**Key Flows**:
- `SupportFlow` - Help desk ticketing
- `SystemHealthFlow` - System monitoring
- `TeamSupportFlow` - Team collaboration
- `SLAComplianceFlow` - SLA tracking
- `MonitorPicklistFlow` - Picklist monitoring

---

### Task Domain
**File**: [task.md](./task.md) | **Flows**: 21

Task assignment, picklist management, and workflow execution.

**Key Flows**:
- `TaskAssignmentFlow` - Manager task assignment
- `ViewMyTasksFlow` - Personal task dashboard
- `StartNextTaskFlow` - AI-powered task execution
- `ViewPicklistsFlow` - Picklist management
- `AutoAssignAllFlow` - Intelligent auto-assignment
- `PicklistDetailsFlow` - Comprehensive picklist analytics

---

## Documentation Structure

Each domain documentation file follows a consistent structure:

1. **Overview** - Domain purpose and capabilities
2. **Table of Contents** - Quick navigation
3. **Flow Documentation** - For each flow:
   - Purpose
   - File location
   - Props interface
   - User interactions
   - State management
   - Related flows
4. **Domain Summary** - Key patterns and integrations
5. **Best Practices** - Development guidelines

---

## User Roles

The application supports three user roles with different access levels:

| Role | Access Level |
|------|--------------|
| **Warehouse User** | Order execution, personal tasks, basic inventory |
| **Warehouse Manager** | Team oversight, approvals, analytics |
| **Warehouse Admin** | Full system configuration, user management |

---

## Technology Stack

- **Framework**: React 18.3.1 + TypeScript
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS v4.1.3
- **UI Components**: Radix UI + Shadcn/ui
- **Icons**: Lucide React
- **Date Handling**: date-fns

---

## File Structure

```
src/components/flows/
├── alert/           # 12 alert flows
├── analytics/       # 11 analytics flows
├── config/          # 9 configuration flows
├── device/          # 14 device flows
├── dispatch/        # 23 dispatch flows
├── document/        # 7 document flows
├── hrms/            # 5 HRMS flows
├── inventory/       # 26 inventory flows
├── merchant/        # 7 merchant flows
├── order/           # 16 order flows
├── return/          # 8 return flows
├── support/         # 9 support flows
├── task/            # 21 task flows
├── components/      # Shared flow components
├── constants/       # Flow constants
├── hooks/           # Custom hooks
└── utils/           # Utility functions
```

---

## Contributing

When adding new flows:

1. Place the flow in the appropriate domain folder
2. Export from the domain's `index.ts`
3. Update the corresponding documentation file
4. Update this README with the new flow count

---

## Related Documentation

- [Architecture Overview](../architecture/)
- [Coding Standards](../architecture/coding-standards.md)
- [Tech Stack](../architecture/tech-stack.md)
- [Source Tree](../architecture/source-tree.md)

---

*Generated with comprehensive analysis of the A2Z POS Warehouse Management Application codebase.*
