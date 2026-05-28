# A2Z POS Warehouse Management System - Sitemap

## 🗺️ Site Architecture Overview

This sitemap outlines the complete navigation structure and user flows for the A2Z POS Warehouse Management System, organized by user roles and functional areas.

---

## 🏠 Global Navigation Structure

### Primary Navigation (Sidebar)
```
├── 📊 Dashboard (/)
├── 📦 Hardware Management
│   ├── Hardware Receiving (/receiving)
│   ├── Inventory Putaway (/putaway)
│   └── Inventory Overview (/inventory)
├── 📋 Order Management
│   ├── Active Orders (/orders)
│   ├── Order Picking (/picking)
│   ├── Order Packing (/packing)
│   └── Dispatch & Handover (/dispatch)
├── 👤 Merchant Management
│   ├── Merchant Data Upload (/merchant-upload)
│   ├── Device Personalization (/personalization)
│   └── Merchant Status (/merchant-status)
├── ⚠️ Exceptions & Alerts (/exceptions)
├── 📊 Analytics & Reports (/analytics)
├── ⚙️ Settings (/settings)
└── 🔍 Audit Logs (/audit) [Role-based visibility]
```

---

## 👤 Role-Based Site Structure

### 🔧 Fulfillment Staff Flow

#### **Primary Workflow Pages**

**1. Dashboard** (`/`)
- Welcome card with daily performance metrics
- Critical alerts and notifications
- Today's workload summary
- Quick action buttons for common tasks

**2. Hardware Receiving** (`/receiving`)
```
/receiving
├── /receiving/scan → QR/Serial scanning interface
├── /receiving/details → Hardware details verification
├── /receiving/bin-assignment → Bin assignment interface
└── /receiving/confirmation → Receiving confirmation
```

**User Journey**:
1. **Landing Page** → View pending hardware arrivals
2. **Scan Hardware** → QR/Serial number scanning
3. **Verify Details** → Auto-fetched SKU and device type confirmation
4. **Assign Bin** → Select receiving bin location
5. **Confirmation** → Receive confirmation with timestamp

**3. Inventory Putaway** (`/putaway`)
```
/putaway
├── /putaway/pending → List of unassigned hardware
├── /putaway/warehouse-map → Interactive warehouse map
├── /putaway/zone-assignment → Zone/bin assignment
└── /putaway/completion → Putaway completion
```

**User Journey**:
1. **Pending Items** → View unassigned received hardware
2. **Select Item** → Choose hardware to putaway
3. **Location Assignment** → Assign to warehouse zone/bin
4. **Confirmation** → Complete putaway process

**4. Order Picking** (`/picking`)
```
/picking
├── /picking/assigned → View assigned picklists
├── /picking/picklist → Individual picklist details
├── /picking/navigation → Storage map navigation
├── /picking/scan → Item scanning and verification
├── /picking/exceptions → Handle picking exceptions
└── /picking/completion → Picking completion validation
```

**User Journey**:
1. **Assigned Orders** → View assigned picklists
2. **Picklist Details** → Review order requirements
3. **Navigate Warehouse** → Use storage map for navigation
4. **Scan Items** → Scan and verify each picked item
5. **Handle Exceptions** → Manage missing/damaged items
6. **Complete Pick** → Validate complete picklist

**5. Order Packing** (`/packing`)
```
/packing
├── /packing/ready → Orders ready for packing
├── /packing/slip → Auto-generated packing slip
├── /packing/verification → Item verification
├── /packing/labeling → Label printing
└── /packing/validation → Final package scan
```

**User Journey**:
1. **Ready Orders** → View completed picks ready for packing
2. **Packing Slip** → Review auto-generated packing slip
3. **Pack Items** → Add items to package
4. **Print Labels** → Generate and attach shipping labels
5. **Final Scan** → Validate complete package

**6. Dispatch & Handover** (`/dispatch`)
```
/dispatch
├── /dispatch/ready → Packages ready for dispatch
├── /dispatch/courier → Courier information input
├── /dispatch/tracking → Tracking ID entry
└── /dispatch/confirmation → Dispatch confirmation
```

**User Journey**:
1. **Ready Packages** → View packed orders ready for dispatch
2. **Courier Details** → Input courier company information
3. **Tracking ID** → Enter tracking information
4. **Dispatch** → Complete dispatch process

**7. Merchant Data Upload** (`/merchant-upload`)
```
/merchant-upload
├── /merchant-upload/profile → Merchant profile fetch
├── /merchant-upload/validation → Data validation screen
├── /merchant-upload/upload → Upload to POS instance
└── /merchant-upload/status → Upload status tracking
```

**User Journey**:
1. **Fetch Profile** → Retrieve merchant profile data
2. **Validate Data** → Review and validate merchant information
3. **Upload** → Upload to POS instance
4. **Track Status** → Monitor upload success/failure

**8. Device Personalization** (`/personalization`)
```
/personalization
├── /personalization/scan → Device serial scanning
├── /personalization/profile → Merchant profile loading
├── /personalization/flashing → POS configuration flashing
├── /personalization/labeling → Label generation
└── /personalization/completion → Personalization completion
```

**User Journey**:
1. **Scan Device** → Scan device serial number
2. **Load Profile** → Auto-load merchant profile
3. **Flash Configuration** → Apply merchant configuration
4. **Generate Label** → Create and print device label
5. **Complete** → Mark as personalized

#### **Support & Reference Pages**

**9. Inventory Overview** (`/inventory`)
- Current inventory levels by SKU
- Storage capacity indicators
- Bin location mapping
- Search and filter capabilities

**10. Active Orders** (`/orders`)
- All assigned orders overview
- Order status tracking
- Priority indicators
- SLA countdown timers

**11. Exceptions & Alerts** (`/exceptions`)
- Active exception listing
- Priority exception handling
- Escalation options
- Resolution tracking

---

### 👨‍💼 Warehouse Manager Flow

#### **All Fulfillment Staff Pages** (Full Access)
- Complete access to all staff workflows
- Additional oversight capabilities

#### **Manager-Specific Pages**

**12. Manager Dashboard** (`/manager-dashboard`)
- Team performance overview
- SLA compliance metrics
- Exception summary
- Workload distribution

**13. Exception Management** (`/exception-management`)
```
/exception-management
├── /exception-management/active → Active exceptions
├── /exception-management/escalated → Escalated issues
├── /exception-management/resolution → Resolution interface
└── /exception-management/history → Exception history
```

**User Journey**:
1. **Active Exceptions** → View all active exceptions
2. **Review Details** → Examine exception details
3. **Assign Resolution** → Delegate or resolve directly
4. **Track Progress** → Monitor resolution status

**14. SLA Monitoring** (`/sla-monitoring`)
```
/sla-monitoring
├── /sla-monitoring/dashboard → SLA dashboard
├── /sla-monitoring/orders → Order SLA tracking
├── /sla-monitoring/alerts → SLA breach alerts
└── /sla-monitoring/reports → SLA performance reports
```

**15. Team Management** (`/team-management`)
- Staff workload monitoring
- Task assignment and reassignment
- Performance tracking
- Shift management

**16. Audit Logs** (`/audit`) - **View Access**
- Operation history viewing
- Staff activity monitoring
- System event logs
- Performance analytics

---

### 🔑 Super Admin Flow

#### **All Previous Access** (Manager + Staff)
- Complete system visibility
- All operational capabilities

#### **Super Admin Exclusive Pages**

**17. System Configuration** (`/system-config`)
```
/system-config
├── /system-config/sla → SLA settings configuration
├── /system-config/roles → Role and permission management
├── /system-config/warehouses → Warehouse configuration
├── /system-config/integrations → API and integration settings
└── /system-config/notifications → Notification configuration
```

**User Journey**:
1. **SLA Configuration** → Set SLA parameters and thresholds
2. **Role Management** → Configure user roles and permissions
3. **Warehouse Settings** → Configure warehouse zones and bins
4. **Integration Setup** → Manage API connections
5. **Notification Rules** → Configure alert and notification rules

**18. Advanced Analytics** (`/advanced-analytics`)
```
/advanced-analytics
├── /advanced-analytics/operational → Operational analytics
├── /advanced-analytics/performance → Performance metrics
├── /advanced-analytics/predictive → Predictive analytics
└── /advanced-analytics/reports → Custom report builder
```

**19. Escalation Resolution** (`/escalation-resolution`)
```
/escalation-resolution
├── /escalation-resolution/pending → Pending escalations
├── /escalation-resolution/critical → Critical issues
├── /escalation-resolution/resolution → Resolution interface
└── /escalation-resolution/follow-up → Resolution follow-up
```

**20. Audit Logs** (`/audit`) - **Full Access**
- Complete audit trail access
- User activity monitoring
- System configuration changes
- Data export capabilities
- Compliance reporting

**21. User Management** (`/user-management`)
```
/user-management
├── /user-management/staff → Staff user management
├── /user-management/managers → Manager user management
├── /user-management/permissions → Permission assignment
└── /user-management/access-logs → User access logs
```

---

## 🔄 Cross-Role Shared Components

### **Universal Pages** (All Roles)

**Profile Settings** (`/profile`)
- Personal information management
- Password change
- Notification preferences
- Session management

**Help & Documentation** (`/help`)
- User guides by role
- Video tutorials
- FAQ section
- Contact support

**Notifications Center** (`/notifications`)
- Real-time notifications
- Notification history
- Preference settings
- Mark as read functionality

---

## 🚨 Exception & Error Flow Pages

### **System-Wide Exception Handling**

**Error Pages**
- `404` - Page Not Found
- `403` - Access Denied (Role-based)
- `500` - System Error
- `/maintenance` - System Maintenance Mode

**Exception Workflows**
```
/exceptions
├── /exceptions/create → Create new exception
├── /exceptions/assign → Assign to manager/admin
├── /exceptions/track → Track exception status
└── /exceptions/resolve → Resolution confirmation
```

---

## 📱 Responsive Navigation Patterns

### **Mobile-First Navigation** (Future Phase 2)
- Collapsible sidebar navigation
- Bottom navigation for primary actions
- Swipe gestures for workflow progression
- Camera integration for scanning

### **Desktop Optimization**
- Fixed sidebar navigation
- Multi-panel layout for efficiency
- Keyboard shortcuts
- Batch operation capabilities

---

## 🔗 Integration Touchpoints

### **External System Integration Pages**

**Merchant System Integration** (`/integrations/merchant`)
- Merchant data synchronization
- Status update propagation
- Error handling and retry

**Courier API Integration** (`/integrations/courier`) - **Phase 2**
- Real-time tracking updates
- Delivery status monitoring
- Exception notifications

**POS Configuration Service** (`/integrations/pos`)
- Device configuration templates
- Flashing status monitoring
- Configuration validation

---

## 📊 Reporting & Analytics Hierarchy

### **Operational Reports**
```
/reports
├── /reports/daily → Daily operational reports
├── /reports/weekly → Weekly performance summaries
├── /reports/monthly → Monthly analytics
├── /reports/sla → SLA compliance reports
├── /reports/exceptions → Exception analysis
└── /reports/custom → Custom report builder
```

### **Real-Time Dashboards**
- Live operational metrics
- Alert monitoring
- Performance indicators
- Capacity utilization

---

## 🔐 Security & Access Control Navigation

### **Permission-Based Route Protection**
- Role-based component rendering
- Dynamic navigation menu generation
- Feature flag implementation
- Access attempt logging

### **Authentication Flows**
- Login page (`/login`)
- Multi-factor authentication (`/mfa`)
- Password reset (`/reset-password`)
- Session management (`/session`)

---

## 📋 Workflow State Management

### **Progressive Workflow Pages**
Each major workflow maintains state across multiple pages:

1. **Hardware Receiving**: 4 sequential pages with state preservation
2. **Order Picking**: 6 sequential pages with exception handling
3. **Packing**: 5 sequential pages with validation checkpoints
4. **Dispatch**: 4 sequential pages with blocking conditions

### **State Persistence**
- Local state management for workflow progression
- Server-side validation at each checkpoint
- Automatic save functionality
- Recovery from interruption

---

**Document Version**: 1.0  
**Last Updated**: December 2024  
**Cross-Reference**: PRD.md Section References  
**Approval**: UX Team, Product Team, Engineering Team