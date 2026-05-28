# Dispatch Flow Documentation

**A2Z POS Warehouse Management Application**
**Version:** 1.0.0
**Last Updated:** January 2025

---

## Table of Contents

1. [Overview](#overview)
2. [Flow 1: Contact Shipment Flow](#flow-1-contact-shipment-flow)
3. [Flow 2: Delivery Handover Flow](#flow-2-delivery-handover-flow)
4. [Flow 3: Dispatch Assign Routes Flow](#flow-3-dispatch-assign-routes-flow)
5. [Flow 4: Dispatch Control Flow](#flow-4-dispatch-control-flow)
6. [Flow 5: Dispatch Fleet Configuration Flow](#flow-5-dispatch-fleet-configuration-flow)
7. [Flow 6: Dispatch Manage Team Flow](#flow-6-dispatch-manage-team-flow)
8. [Flow 7: Dispatch Monitor Shipment Flow](#flow-7-dispatch-monitor-shipment-flow)
9. [Flow 8: Dispatch Schedule Delivery Flow](#flow-8-dispatch-schedule-delivery-flow)
10. [Flow 9: Dispatch Shipment Details Flow](#flow-9-dispatch-shipment-details-flow)
11. [Flow 10: Dispatch System Configuration Flow](#flow-10-dispatch-system-configuration-flow)
12. [Flow 11: Dispatch Track Packages Flow](#flow-11-dispatch-track-packages-flow)
13. [Flow 12: Driver Contact Flow](#flow-12-driver-contact-flow)
14. [Flow 13: Print Packing Slip Flow](#flow-13-print-packing-slip-flow)
15. [Flow 14: Print Packing Slip Popup](#flow-14-print-packing-slip-popup)
16. [Flow 15: Print Shipping Label Flow](#flow-15-print-shipping-label-flow)
17. [Flow 16: Request Pickup Flow](#flow-16-request-pickup-flow)
18. [Flow 17: Route Details Flow](#flow-17-route-details-flow)
19. [Flow 18: Route Edit Flow](#flow-18-route-edit-flow)
20. [Flow 19: Route Navigation Flow](#flow-19-route-navigation-flow)
21. [Flow 20: Route Optimization Flow](#flow-20-route-optimization-flow)
22. [Flow 21: Shipping Label Preview Flow](#flow-21-shipping-label-preview-flow)
23. [Flow 22: Track and Contact Flow](#flow-22-track-and-contact-flow)
24. [Flow 23: Track Shipment Flow](#flow-23-track-shipment-flow)
25. [Common Patterns](#common-patterns)
26. [Integration Points](#integration-points)
27. [Summary](#summary)

---

## Overview

This document provides comprehensive documentation for the 23 dispatch flows in the A2Z POS Warehouse Management Application. These flows handle the complete dispatch lifecycle including driver communication, route management, shipment tracking, and delivery coordination.

### Key Features Across All Flows

- Real-time tracking and monitoring
- Multi-channel communication (voice, video, SMS, email)
- Route optimization and planning
- Performance analytics and reporting
- Team and fleet management
- System configuration and customization

---

## Flow 1: Contact Shipment Flow

### Purpose
Provides a comprehensive communication hub for interacting with drivers and merchants during shipment delivery. Enables real-time messaging, voice/video calls, and tracking of all communications.

### Location
**File:** `src/components/flows/dispatch/ContactShipmentFlow.tsx`

### Props

```typescript
interface ContactShipmentFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  shipmentId?: string;
  shipmentData?: {
    id: string;
    orderId: string;
    destination: string;
    driver: string;
    vehicle: string;
    status: string;
    departedAt: string | null;
    estimatedArrival: string;
    packages: number;
    priority: string;
    progress: number;
  };
}
```

### User Interactions

#### Navigation Tabs
1. **Messages Tab**: Real-time text messaging with drivers and merchants
2. **Contacts Tab**: View and manage contact list with online status
3. **Call History Tab**: Review past calls with duration and notes

#### Communication Actions
- Send text messages with attachments (files, images, location)
- Initiate voice calls with active call timer
- Initiate video calls with camera controls
- View message delivery status (sent/delivered/read)
- Access system-generated notifications

#### Call Management
- Mute/unmute microphone during calls
- Toggle video on/off for video calls
- End active calls
- View call duration in real-time

### State Management

**Local State:**
- `activeTab`: Current tab selection (messages/contacts/calls)
- `selectedContact`: Currently selected contact for messaging
- `messageText`: Current message input
- `messages`: Array of message objects
- `contacts`: List of available contacts
- `callLogs`: History of calls
- `showCallDialog`: Boolean for call UI visibility
- `activeCall`: Current active call object
- `callDuration`: Timer for active call
- `isMuted`: Microphone mute status
- `isVideoEnabled`: Video camera status

**Mock Data Includes:**
- 3 default contacts (driver, merchant, support)
- 4 sample messages with timestamps and status
- 3 call log entries with duration and notes

### Related Flows
- **DispatchControlFlow**: Parent flow that launches this component
- **DispatchMonitorShipmentFlow**: Related monitoring capabilities
- **DriverContactFlow**: Similar functionality focused on driver communication

---

## Flow 2: Delivery Handover Flow

### Purpose
Manages the complete handover process when transferring shipments to delivery partners. Includes carrier selection, driver verification, and signature capture.

### Location
**File:** `src/components/flows/dispatch/DeliveryHandoverFlow.tsx`

### Props

```typescript
interface DeliveryHandoverFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: DeliveryOrder | null;
  currentRole: UserRole;
}

interface DeliveryOrder {
  id: string;
  merchantName: string;
  items: number;
  value: number;
}
```

### User Interactions

#### Multi-Step Process (4 Steps)

**Step 1: Select Carrier**
- View available carriers (FedEx, UPS, DHL)
- See carrier status (available/on route)
- View ETA and contact information
- Select delivery partner

**Step 2: Driver Information**
- Enter driver name and phone
- Input vehicle ID and license number
- Capture photo ID
- Scan driver badge via QR code

**Step 3: Verification Checklist**
- Confirm package integrity
- Verify shipping documents
- Validate driver identity
- Inspect vehicle condition
- Capture digital signature

**Step 4: Completion Summary**
- View handover summary
- Print receipt
- Track shipment with new carrier

### State Management

**Local State:**
- `currentStep`: Current step number (1-4)
- `selectedCarrier`: Selected delivery partner ID
- `driverInfo`: Object containing driver details
  - `name`, `phone`, `vehicleId`, `licenseNumber`
- `handoverChecks`: Boolean flags for verification items
  - `packageIntact`, `documentsComplete`, `driverVerified`, `vehicleInspected`

**Navigation Controls:**
- Previous button (hidden on step 1)
- Cancel button (available until completion)
- Next/Continue button (validates current step)
- Complete Handover button (final step)

### Related Flows
- **DispatchScheduleDeliveryFlow**: Pre-handover scheduling
- **DispatchShipmentDetailsFlow**: View shipment information
- **DispatchTrackPackagesFlow**: Post-handover tracking

---

## Flow 3: Dispatch Assign Routes Flow

### Purpose
Comprehensive route assignment system that matches drivers with routes, manages driver performance, and optimizes delivery schedules.

### Location
**File:** `src/components/flows/dispatch/DispatchAssignRoutesFlow.tsx`

### Props

```typescript
interface DispatchAssignRoutesFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions

#### Three Main Tabs

**Route Assignment Tab:**
- Search and filter routes by status
- Bulk select multiple routes
- Apply bulk actions (auto-assign, prioritize, reschedule)
- Assign individual routes to drivers
- View route details (orders, distance, duration)
- See special requirements per route

**Driver Management Tab:**
- View driver performance metrics
- See current workload distribution
- Access driver ratings and delivery history
- View specializations (Fragile, Express, etc.)
- Access driver schedule and analytics

**Optimization Tab:**
- View route efficiency metrics (87%)
- See on-time delivery rate (94%)
- Review cost per mile ($2.45)
- Get optimization recommendations
- Apply AI-powered route optimization
- Balance workload across drivers

### State Management

**Local State:**
- `activeTab`: Current tab (assign/drivers/optimization)
- `selectedDriver`: Currently selected driver ID
- `selectedRoutes`: Array of selected route IDs
- `bulkAction`: Selected bulk action
- `filterStatus`: Filter by route status
- `searchQuery`: Search text input
- `showOptimizationFlow`: Boolean for sub-flow
- `showAutoAssignFlow`: Boolean for auto-assign sub-flow

**Data Structures:**
- **Drivers**: ID, name, status, location, performance metrics, specializations
- **Routes**: ID, name, status, orders, duration, distance, priority, difficulty
- **Performance**: Deliveries completed, on-time rate, efficiency score

### Related Flows
- **RouteOptimizationFlow**: Advanced route optimization (sub-flow)
- **AutoAssignAllRoutesFlow**: Automated bulk assignment (sub-flow)
- **DispatchManageTeamFlow**: Team member management

---

## Flow 4: Dispatch Control Flow

### Purpose
Central command center for monitoring and controlling all active dispatches, fleet status, and route execution in real-time.

### Location
**File:** `src/components/flows/dispatch/DispatchControlFlow.tsx`

### Props

```typescript
interface DispatchControlFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions

#### Three Primary Tabs

**Active Shipments Tab:**
- View all in-progress shipments
- Monitor progress percentage
- See driver and vehicle assignments
- Track ETA for each delivery
- Quick actions: Track, Contact
- Status badges (in-transit, loading, delivered, delayed)

**Fleet Status Tab:**
- Filter by status and driver
- View fleet overview statistics
- Monitor vehicle health metrics
- Check fuel and battery levels
- View vehicle temperature and connectivity
- Access driver contact and maintenance options
- Real-time location tracking

**Route Planning Tab:**
- Filter by priority and status
- View route efficiency scores
- Monitor fuel consumption
- Track completed vs. total stops
- Traffic and weather conditions
- Create new routes
- View, edit, and navigate routes

### State Management

**Local State:**
- `activeTab`: Selected tab (active/vehicles/routes)
- `selectedVehicle`: Current vehicle selection
- `selectedRoute`: Current route selection
- `fleetFilters`: Object with status, driver, location filters
- `routeFilters`: Object with priority, status, date filters
- Multiple sub-flow visibility flags

**Sub-Flows Managed:**
- TrackShipmentFlow
- ContactShipmentFlow
- DriverContactFlow
- VehicleMaintenanceFlow
- EmergencyAlertFlow
- RouteDetailsFlow
- RouteEditFlow
- RouteNavigationFlow

**Real-time Data:**
- Shipment progress updates
- Vehicle telemetry (fuel, battery, temperature)
- GPS coordinates
- Driver status updates

### Related Flows
- **TrackShipmentFlow**: Detailed shipment tracking
- **ContactShipmentFlow**: Communication hub
- **DriverContactFlow**: Driver-specific contact
- **VehicleMaintenanceFlow**: Vehicle maintenance management
- **RouteDetailsFlow**: Detailed route information

---

## Flow 5: Dispatch Fleet Configuration Flow

### Purpose
Configure and manage the entire vehicle fleet including maintenance schedules, vehicle assignments, and system-wide fleet settings.

### Location
**File:** `src/components/flows/dispatch/DispatchFleetConfigFlow.tsx`

### Props

```typescript
interface DispatchFleetConfigFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions

#### Three Configuration Tabs

**Vehicles Tab:**
- View fleet overview statistics (active, maintenance, avg health, avg fuel)
- List all vehicles with health scores
- See fuel levels and mileage
- View last and next maintenance dates
- Identify maintenance issues per vehicle
- Run diagnostics on vehicles
- Schedule maintenance

**Settings Tab:**
- Configure route optimization parameters
  - Enable/disable optimization
  - Select algorithm (genetic, nearest neighbor, etc.)
  - Set max stops per route
  - Configure traffic consideration
- Manage maintenance settings
  - Auto-schedule maintenance
  - Set reminder days
  - Configure preventive maintenance
  - Set maintenance intervals
- Control tracking settings
  - GPS tracking enable/disable
  - Update interval configuration
  - Geofencing controls
  - Speed monitoring

**Notifications Tab:**
- Configure notification channels
  - Email alerts
  - SMS alerts
  - Push notifications
  - Delivery updates to merchants
- All toggleable on/off

### State Management

**Local State:**
- `activeTab`: Current tab (vehicles/settings/notifications)
- `selectedVehicle`: Selected vehicle for actions
- `isLoading`: Save operation status
- `configChanges`: Pending configuration changes

**Configuration Objects:**
- `routeOptimization`: Algorithm, max stops, traffic settings
- `maintenance`: Auto-scheduling, intervals, reminders
- `tracking`: GPS, update intervals, geofencing
- `notifications`: Email, SMS, push settings

**Vehicle Data:**
- ID, type, status, location, capacity
- Fuel level, battery, mileage
- Maintenance history and schedule
- Health score and issues

### Related Flows
- **DispatchControlFlow**: Uses fleet data for monitoring
- **DispatchManageTeamFlow**: Vehicle assignment to drivers
- **DispatchSystemConfigFlow**: System-wide configuration

---

## Flow 6: Dispatch Manage Team Flow

### Purpose
Comprehensive team management system for drivers and dispatch personnel, including scheduling, performance tracking, training, and vehicle assignments.

### Location
**File:** `src/components/flows/dispatch/DispatchManageTeamFlow.tsx`

### Props

```typescript
interface DispatchManageTeamFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions

#### Multiple View Modes

**Overview View:**
- Team statistics dashboard (active drivers, vehicles in use, efficiency, training)
- Quick action buttons (Add Member, Manage Schedule, View Performance, Send Message)
- Searchable team member list
- Filter by status (active, break, offline)
- Click member to view details

**Add Member View:**
- Personal information form (name, email, phone, role)
- Work assignment (vehicle, shift, route, experience level)
- Required certifications checklist
- Notes field for additional information

**Edit Member View (5 Sub-tabs):**
1. **Profile Tab**: Edit personal info and current status
2. **Performance Tab**: Today's metrics and weekly summary
3. **Assignments Tab**: Manage vehicle, route, and shift
4. **Training Tab**: Progress tracking and certifications
5. **Schedule Tab**: Shift management and availability

**Additional Views:**
- Communications: Broadcast messages to team
- Performance: Top performers and trends
- Schedule: Shift management and templates
- Training: Program management and progress
- Equipment: Vehicle fleet status
- Assignments: Current route assignments

### State Management

**Local State:**
- `currentView`: Active view (overview, add-member, edit-member, etc.)
- `selectedMember`: Currently selected team member
- `activeTab`: Sub-tab within edit view
- `searchTerm`: Team member search query
- `statusFilter`: Filter by member status
- `messageText`: Broadcast message content
- `broadcastType`: Message recipient selection

**Team Member Data:**
- Basic info (ID, name, role, contact)
- Vehicle and route assignments
- Delivery metrics (completed, target, efficiency)
- Rating and experience
- Training progress and certifications
- Schedule and availability
- Performance scores

**Supporting Data:**
- Vehicle fleet status
- Shift schedule templates
- Training programs
- Team statistics

### Related Flows
- **DispatchAssignRoutesFlow**: Route assignment
- **DriverContactFlow**: Individual driver contact
- **DispatchFleetConfigFlow**: Vehicle management
- **DispatchSystemConfigFlow**: Team settings

---

## Flow 7: Dispatch Monitor Shipment Flow

### Purpose
Real-time monitoring dashboard for tracking shipment progress, driver performance, and delivery analytics with live event streaming.

### Location
**File:** `src/components/flows/dispatch/DispatchMonitorShipmentFlow.tsx`

### Props

```typescript
interface DispatchMonitorShipmentFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  shipmentData?: MonitorShipmentData;
}

interface MonitorShipmentData {
  id: string;
  orderNumber: string;
  merchant: string;
  destination: string;
  status: string;
  priority: string;
  driver: string;
  vehicle: string;
  packages: number;
  estimatedDelivery: string;
  distance: string;
  route: string;
  dispatchTime: string;
  progress: number;
  currentSpeed: number;
  avgSpeed: number;
  fuelLevel: number;
  nextStop: string;
  completedStops: number;
  totalStops: number;
  // ...additional fields
}
```

### User Interactions

#### Five Monitor Tabs

**Overview Tab:**
- Driver & vehicle information card
- Current status summary (delivery window, traffic, weather)
- Performance summary (driver score, merchant rating)
- Real-time metrics display

**Live Location Tab:**
- Interactive map placeholder for GPS tracking
- Current position details
- Next stop information
- Route status
- GPS signal strength
- Last update timestamp

**Performance Tab:**
- Speed & efficiency trends chart
- Delivery progress timeline
- Stop completion status
- Individual stop details with status badges

**Live Events Tab:**
- Real-time event stream
- Event types: location, delivery, traffic, merchant contact, route changes
- Severity levels (info, warning, success, error)
- Timestamp for each event
- Export functionality

**Analytics Tab:**
- Delivery metrics (on-time rate, avg stop time, route deviation)
- Efficiency analysis with score breakdown
- Smart insights and recommendations
- Automated alerts for issues

### State Management

**Local State:**
- `activeTab`: Current tab selection
- `refreshing`: Manual refresh status
- `monitoringActive`: Live monitoring toggle

**Real-time Monitoring Metrics:**
- Delivery window status
- Traffic conditions
- Weather conditions
- Route optimization score
- Merchant satisfaction
- Fuel efficiency
- Driver score
- Vehicle health

**Event Stream:**
- ID, timestamp, type, title, description
- Severity level
- Icon representation

**Performance Data:**
- Time-series speed and efficiency
- Stop-by-stop progress
- Completion status per stop

### Related Flows
- **DispatchControlFlow**: Parent monitoring dashboard
- **ContactShipmentFlow**: Communication from monitoring
- **DispatchShipmentDetailsFlow**: Detailed shipment info
- **DispatchTrackPackagesFlow**: Package-level tracking

---

## Flow 8: Dispatch Schedule Delivery Flow

### Purpose
Multi-step wizard for scheduling deliveries including order selection, driver/vehicle assignment, route planning, and schedule confirmation.

### Location
**File:** `src/components/flows/dispatch/DispatchScheduleDeliveryFlow.tsx`

### Props

```typescript
interface DispatchScheduleDeliveryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

type DeliveryStep =
  | 'select-orders'
  | 'assign-driver'
  | 'route-planning'
  | 'schedule-confirmation'
  | 'dispatch-complete';
```

### User Interactions

#### Five-Step Wizard

**Step 1: Select Orders**
- View pending orders with priority badges
- Select multiple orders via checkbox
- See order details (merchant, packages, destination, distance, weight)
- View selected orders summary (count, total packages, total distance)
- Special requirements displayed per order

**Step 2: Assign Driver & Vehicle**
- View available drivers with status
- See driver performance (deliveries, rating)
- View driver specializations
- Select from available vehicles
- Vehicle details (type, capacity, fuel level, last maintenance)
- Only available drivers/vehicles selectable

**Step 3: Route Planning**
- Enable/disable route optimization toggle
- Select delivery date (date picker)
- Choose preferred time slot (morning/afternoon/evening)
- Add special instructions (textarea)
- View optimized route preview
- See stop sequence with ETAs

**Step 4: Schedule Confirmation**
- Review selected orders
- Confirm driver and vehicle assignments
- Verify date and time
- Review special instructions
- Warning alert to review before confirmation

**Step 5: Dispatch Complete**
- Success confirmation message
- Handover summary display
- Option to schedule another delivery
- Close button to exit

### State Management

**Local State:**
- `currentStep`: Current wizard step
- `selectedOrders`: Array of selected order IDs
- `selectedDriver`: Selected driver ID
- `selectedVehicle`: Selected vehicle ID
- `deliveryDate`: Selected date string
- `deliveryTime`: Selected time slot
- `specialInstructions`: Text content
- `routeOptimization`: Boolean toggle
- `isScheduling`: Loading state for final submit

**Validation Logic:**
- Step 1: At least one order selected
- Step 2: Driver and vehicle both selected
- Step 3: Date and time both specified
- Step 4: All validated before final confirmation

**Progress Tracking:**
- Visual progress bar (0-100%)
- Step indicator (current/total)
- Step labels displayed

### Related Flows
- **DispatchAssignRoutesFlow**: Route management
- **DispatchControlFlow**: View scheduled deliveries
- **DeliveryHandoverFlow**: Post-schedule handover
- **DispatchMonitorShipmentFlow**: Monitor scheduled delivery

---

## Flow 9: Dispatch Shipment Details Flow

### Purpose
Comprehensive shipment information viewer displaying all details, history, documents, and financial information for a specific shipment.

### Location
**File:** `src/components/flows/dispatch/DispatchShipmentDetailsFlow.tsx`

### Props

```typescript
interface DispatchShipmentDetailsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  shipmentData?: ShipmentDetailsData;
}

interface ShipmentDetailsData {
  id: string;
  orderNumber: string;
  trackingNumber: string;
  merchant: string;
  merchantContact: string;
  merchantName: string;
  merchantPhone: string;
  merchantEmail: string;
  driver: string;
  driverPhone: string;
  vehicle: string;
  estimatedDelivery: string;
  scheduledDelivery: string;
  totalWeight: string;
  totalValue: string;
  distance: string;
  dispatchTime: string;
  status: string;
  priority: string;
  signatureRequired: boolean;
}
```

### User Interactions

#### Four Information Tabs

**Overview Tab:**
- Shipment header with ID, tracking number, status badges
- Key information grid (merchant, contact, driver, delivery time)
- Package details list with individual item cards
- Item properties (fragile, hazardous) displayed as badges
- Summary statistics cards (weight, value, distance, dispatch time)
- Copy ID and external tracking buttons

**History Tab:**
- Complete status timeline
- Each event shows: status, timestamp, location, user, notes
- Visual timeline with completion indicators
- Formatted timestamps

**Documents Tab:**
- List of delivery documents
- Document metadata (name, type, size, uploaded by, date)
- Download button for each document
- Upload new document button
- Document types: invoices, receipts, manifests, signatures

**Financial Tab:**
- Itemized costs (subtotal, tax, shipping, insurance)
- Total calculation with separator
- Payment method and status
- Invoice number
- Payment status badge

### State Management

**Local State:**
- `activeTab`: Current tab selection (overview/history/documents/financial)
- `editing`: Edit mode toggle
- `saving`: Save operation status

**Data Sources:**
- `shipmentData`: Core shipment information (props or defaults)
- `packageDetails`: Array of package items
- `statusHistory`: Array of historical events
- `deliveryDocuments`: Array of document metadata
- `financialDetails`: Financial breakdown object

**Utility Functions Imported:**
- `getStatusColor()`: Returns Tailwind classes for status
- `getPriorityColor()`: Returns Tailwind classes for priority
- `formatDate()`: Formats ISO timestamps
- `formatCurrency()`: Formats monetary values

### Related Flows
- **DispatchControlFlow**: Access from active shipments
- **DispatchMonitorShipmentFlow**: Real-time monitoring link
- **ContactShipmentFlow**: Communication from details
- **DispatchTrackPackagesFlow**: Tracking from details

---

## Flow 10: Dispatch System Configuration Flow

### Purpose
Advanced system-wide configuration panel for general settings, routing, notifications, security, integrations, and system health monitoring.

### Location
**File:** `src/components/flows/dispatch/DispatchSystemConfigFlow.tsx`

### Props

```typescript
interface DispatchSystemConfigFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions

#### Six Configuration Tabs

**General Tab:**
- System name configuration
- Timezone selection (4 US timezones)
- Default language (4 options)
- Currency selection (USD, EUR, GBP, CAD)
- Auto-refresh interval slider (10-300 seconds)
- Feature toggles:
  - Real-time tracking
  - Notifications
  - Audit logging

**Routing Tab:**
- Routing engine selection (Google Maps, Mapbox, HERE, OSRM)
- Max delivery radius (km)
- Max stops per route
- Buffer time per stop (minutes)
- Feature toggles:
  - Traffic optimization
  - Dynamic rerouting
  - Avoid tolls
  - Avoid highways

**Notifications Tab:**
- Channel toggles:
  - Email notifications
  - SMS notifications
  - Push notifications
  - Webhook notifications
- Threshold settings:
  - Delay alert threshold (minutes)
  - Critical alert threshold (minutes)
  - Merchant update interval (minutes)
  - Driver update interval (minutes)

**Security Tab:**
- Session timeout (minutes)
- Password minimum length
- Data retention period (days)
- Backup frequency (hourly/daily/weekly/monthly)
- Security toggles:
  - Multi-factor authentication
  - IP whitelist
  - Audit trail
  - Data encryption

**Integrations Tab:**
- View connected services:
  - Google Maps (Mapping & Routing)
  - Twilio (SMS & Communications)
  - SendGrid (Email Service)
  - Custom Webhook (External Integration)
- For each service:
  - Connection status badge
  - Last sync timestamp
  - Configure button
- Add new integration button

**System Health Tab:**
- System overview cards (status, uptime, active sessions, database size)
- System load monitoring:
  - CPU usage with progress bar
  - Memory usage with progress bar
  - Disk usage with progress bar
  - Network I/O with progress bar
- Database status:
  - Active connections
  - Average query time
  - Database size

### State Management

**Local State:**
- `activeTab`: Current tab selection
- `hasChanges`: Unsaved changes flag
- `saving`: Save operation status

**Configuration State Objects:**
- `generalConfig`: System info, timezone, language, currency, intervals, feature flags
- `routingConfig`: Engine, radius, stops, buffer, optimization flags
- `notificationConfig`: Channel flags, thresholds, update intervals
- `securityConfig`: Session timeout, password rules, retention, backup, security flags
- `performanceConfig`: Users, cache, rate limits, monitoring settings

**Static Data:**
- `integrationServices`: Array of 4 integration service objects
- `systemHealth`: Current system metrics and load data

**Footer Indicators:**
- Last saved timestamp
- Unsaved changes badge
- Reset to defaults button
- Save button (enabled only when changes exist)

### Related Flows
- **DispatchFleetConfigFlow**: Fleet-specific configuration
- **DispatchManageTeamFlow**: Team-related settings
- All flows use system configuration settings

---

## Flow 11: Dispatch Track Packages Flow

### Purpose
Package tracking interface for fulfillment staff to monitor packages they prepared, with quick tracking by number and detailed delivery information.

### Location
**File:** `src/components/flows/dispatch/DispatchTrackPackagesFlow.tsx`

### Props

```typescript
interface DispatchTrackPackagesFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions

#### Two View Modes

**List View:**
- Quick track by tracking number
  - Input field for tracking number
  - Track button to search
- My Packages section
  - List of prepared packages
  - Status badges (scheduled, loading, in-transit, delivered, delayed)
  - Package details (ID, order, merchant, driver, packages, distance)
  - Action buttons: Track, Contact
  - ETA display for each package

**Detail View:**
- Package header with ID, tracking number, status
- Share and download receipt buttons
- Real-time status card:
  - Current location
  - Refresh button
  - Driver and vehicle info
  - ETA and remaining distance
- Delivery timeline:
  - Package prepared
  - Out for delivery / Loading in progress
  - In transit
  - Estimated delivery
  - Completion indicators
- Delivery information:
  - Full destination address
  - Delivery instructions
  - Package count
  - Special notes (if any)
- Contact options:
  - Call driver button
  - Email updates button

### State Management

**Local State:**
- `selectedShipment`: Currently viewed package object
- `trackingNumber`: Input value for quick tracking
- `viewMode`: 'list' or 'detail'

**Package Data Structure:**
```typescript
interface Package {
  id: string;
  orderNumber: string;
  trackingNumber: string;
  merchant: string;
  driver: string;
  vehicle: string;
  packages: number;
  destination: string;
  distance: string;
  estimatedDelivery: string;
  status: string;
  priority: string;
  departureTime: string;
  route: string;
  contact: string;
  notes: string;
  timeline: TimelineEvent[];
  currentLocation: string;
  deliveryInstructions: string;
}
```

**Timeline Event:**
- `time`: Timestamp string
- `status`: Event description
- `completed`: Boolean flag

**Status Colors:**
- Scheduled: Blue
- Loading: Yellow
- In-transit: Purple
- Delivered: Green
- Delayed: Red

### Related Flows
- **DispatchMonitorShipmentFlow**: Advanced monitoring
- **ContactShipmentFlow**: Communication from tracking
- **DispatchShipmentDetailsFlow**: Complete shipment details
- **DispatchControlFlow**: Central dispatch view

---

## Flow 12: Driver Contact Flow

### Purpose
Dedicated driver communication hub with messaging, call history, and comprehensive driver profile information. Supports voice/video calls with quality monitoring.

### Location
**File:** `src/components/flows/dispatch/DriverContactFlow.tsx`

### Props

```typescript
interface DriverContactFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  vehicleId?: string;
  driverData?: {
    id: string;
    name: string;
    phone: string;
    email: string;
    vehicle: string;
    status: string;
    location: string;
    route?: string;
    emergencyContact?: string;
    shift: string;
    rating: number;
    completedDeliveries: number;
    onTimeRate: number;
  };
}
```

### User Interactions

#### Three Main Tabs

**Messages Tab:**
- Real-time message stream
- Message types: text, location, image, system
- Message status indicators (sent/delivered/read)
- System notifications (location updates, route changes)
- Rich message input:
  - Attach files button
  - Attach camera/photo button
  - Share location button
  - Text input field
  - Send button

**Call History Tab:**
- Call record cards showing:
  - Call type (incoming/outgoing/missed) with colored indicators
  - Duration (formatted as MM:SS)
  - Timestamp
  - Status (completed/missed/busy/failed)
  - Call quality badge (excellent/good/fair/poor)
  - Notes from call
- Play recording button (if available)
- Quick redial button

**Driver Profile Tab:**
- Driver information card:
  - Profile avatar placeholder
  - Name, phone, email
  - Vehicle assignment
  - Current status badge
  - Shift information
  - Current location with map pin icon
  - Assigned route (if any)
- Performance metrics card:
  - Rating (out of 5 stars) with visual stars
  - Completed deliveries count
  - On-time rate percentage
  - Time period indicators
- Emergency contact card:
  - Emergency contact number
  - Call emergency contact button

#### Active Call Dialog

**Call Interface:**
- Driver name and phone display
- Call duration timer (MM:SS format)
- Call quality indicator (colored dot + text)
- Control buttons:
  - Mute/unmute microphone (toggle)
  - Record/stop recording (toggle)
  - Video on/off (for video calls)
  - End call (red button)
- All controls in rounded buttons

**Header Actions:**
- Back button
- Quick call button (voice)
- Quick video call button
- Driver status badge
- Vehicle and location info display

### State Management

**Local State:**
- `activeTab`: Current tab (communication/calls/profile)
- `messageText`: Current message input
- `messages`: Array of message objects
- `callRecords`: Array of call history
- `showCallDialog`: Call UI visibility
- `activeCall`: Boolean for active call state
- `callDuration`: Timer in seconds
- `isMuted`: Microphone mute state
- `isVideoEnabled`: Video camera state
- `callType`: 'voice' or 'video'
- `isRecording`: Recording state
- `callQuality`: 'excellent' | 'good' | 'fair' | 'poor'

**Message Structure:**
```typescript
interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  type: 'text' | 'location' | 'image' | 'system';
  status: 'sent' | 'delivered' | 'read';
  priority?: 'low' | 'medium' | 'high';
}
```

**Call Record Structure:**
```typescript
interface CallRecord {
  id: string;
  type: 'incoming' | 'outgoing' | 'missed';
  duration: number; // seconds
  timestamp: string;
  status: 'completed' | 'missed' | 'busy' | 'failed';
  recording?: string;
  notes?: string;
  quality?: 'excellent' | 'good' | 'fair' | 'poor';
}
```

**Real-time Updates:**
- Call timer updates every second when call is active
- Message delivery status updates (simulated 1s delay)
- Automatic message status progression: sent → delivered → read

### Related Flows
- **DispatchControlFlow**: Access from fleet status
- **ContactShipmentFlow**: Similar communication features
- **DispatchManageTeamFlow**: Driver management
- **DispatchMonitorShipmentFlow**: Monitoring with contact

---

## Common Patterns

### Design Patterns

All dispatch flows follow consistent patterns:

1. **Header Structure**
   - Back button (when applicable)
   - Flow title and description
   - Action buttons (Call, Message, Settings, etc.)
   - Context badges (status, priority, etc.)

2. **Tab-Based Navigation**
   - Tabs component for multiple views
   - TabsList with consistent styling
   - TabsContent for each section
   - Active state management

3. **Card Layout**
   - Information grouped in Card components
   - CardHeader with icons and titles
   - CardContent with structured data
   - Consistent spacing and borders

4. **Status Badges**
   - Color-coded status indicators
   - Utility functions for color mapping
   - Consistent badge styling
   - Icon + text combinations

5. **Form Controls**
   - Label + Input/Select patterns
   - Validation states
   - Helper text
   - Consistent button placement

### State Management Patterns

1. **Local State Only**
   - All flows use React useState
   - No global state management
   - Props for data passing
   - Mock data for development

2. **Loading States**
   - Boolean flags for async operations
   - Spinner/loading indicators
   - Disabled states during operations
   - Success/error messaging

3. **Multi-Step Wizards**
   - Step tracking with state
   - Progress indicators
   - Validation per step
   - Navigation controls

### UI Component Library

All flows use shadcn/ui components:
- Button, Badge, Card
- Input, Textarea, Select
- Tabs, Dialog, Alert
- ScrollArea, Progress
- Switch, Checkbox, Slider

Icons from lucide-react library used throughout.

---

## Integration Points

### Flow Relationships

**Primary Flows:**
- **DispatchControlFlow**: Central hub connecting to most other flows
- **DispatchManageTeamFlow**: Team management affecting all flows
- **DispatchSystemConfigFlow**: Settings applied across all flows

**Communication Flows:**
- ContactShipmentFlow ↔ DriverContactFlow (similar functionality)
- Both integrate with DispatchControlFlow and DispatchMonitorShipmentFlow

**Data Flows:**
1. **Scheduling → Monitoring → Tracking**
   - DispatchScheduleDeliveryFlow creates shipments
   - DispatchMonitorShipmentFlow tracks active deliveries
   - DispatchTrackPackagesFlow provides fulfillment view

2. **Route Management**
   - DispatchAssignRoutesFlow assigns routes
   - DispatchControlFlow monitors execution
   - DispatchMonitorShipmentFlow tracks performance

3. **Team & Fleet Management**
   - DispatchManageTeamFlow manages personnel
   - DispatchFleetConfigFlow manages vehicles
   - Both feed into DispatchControlFlow

### API Integration Points

While flows currently use mock data, they are structured for API integration:

**Common Integration Needs:**
- Real-time WebSocket for live updates
- REST APIs for CRUD operations
- Third-party APIs (Google Maps, Twilio, SendGrid)
- File upload for documents and signatures
- GPS tracking services
- Payment processing

**Data Synchronization:**
- Shipment status updates
- Driver location updates
- Vehicle telemetry
- Message delivery
- Call records
- Performance metrics

---

## Flow 13: Print Packing Slip Flow

### Purpose
Multi-step wizard for generating and printing packing slips with customizable print options, preview capability, and printer selection.

### Location
**File:** `src/components/flows/dispatch/PrintPackingSlipFlow.tsx`

### Props

```typescript
interface PrintPackingSlipFlowProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
  orderDetails?: OrderDetails;
}

interface OrderDetails {
  id: string;
  merchantName: string;
  shippingAddress: string;
  itemCount: number;
  totalWeight?: string;
  dimensions?: string;
  items?: Array<{ name: string; sku: string; quantity: number }>;
}
```

### User Interactions

#### Three-Step Process

**Step 1: Review Order Details**
- View order ID and merchant information
- See item list with SKU and warehouse location
- Review shipping address
- View special instructions if available
- Navigate to configuration step

**Step 2: Configure Print Settings**
- Print Options:
  - Include/exclude item prices
  - Include/exclude order barcode
  - Include/exclude packing instructions
  - Select number of copies (1-4)
- Printer Selection:
  - Choose from available printers
  - View printer status (online/offline)
  - See printer names and descriptions
  - Disabled selection for offline printers

**Step 3: Preview & Print**
- View full packing slip preview (mock format)
- Shows warehouse info and ship-to address
- Displays item details in table format
- Shows special instructions and barcode
- Download PDF option available
- Configure button to adjust settings
- Select printer for final output
- Print button initiates printing

### State Management

**Local State:**
- `currentStep`: Current wizard step ('review' | 'configure' | 'preview' | 'print')
- `selectedPrinter`: Selected printer ID
- `printOptions`: Object with configuration settings
  - `includePrices`: Boolean
  - `includeBarcode`: Boolean
  - `includeInstructions`: Boolean
  - `copies`: Number (1-4)
- `isGenerating`: Boolean for preview generation
- `isPrinting`: Boolean for print operation

**Mock Data:**
- Order with 3 items (POS terminal, printer, cash drawer)
- Shipping address (Tech Solutions Inc, NY)
- 3 available printers (Zebra, HP, Brother)

**Navigation:**
- Review → Configure → Preview
- Back buttons on each step except first
- Cancel available until print
- Print initiates async operation with toast notification

### Related Flows
- **PrintPackingSlipPopup**: Simplified quick-print variant
- **DispatchScheduleDeliveryFlow**: Order creation
- **DispatchShipmentDetailsFlow**: Shipment information

---

## Flow 14: Print Packing Slip Popup

### Purpose
Quick-access popup dialog for printing packing slips with minimal configuration. Provides faster workflow for standard printing needs.

### Location
**File:** `src/components/flows/dispatch/PrintPackingSlipPopup.tsx`

### Props

```typescript
interface PrintPackingSlipPopupProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
  orderDetails?: PackingSlipOrderDetails;
}

interface PackingSlipOrderDetails {
  id: string;
  merchantName: string;
  itemCount: number;
  totalValue: string;
  specialInstructions: string;
}
```

### User Interactions

#### Single-Screen Interface

**Order Summary Card:**
- Order ID and merchant name
- Item count and total value
- Order status badge
- Compact information display

**Quick Actions:**
- Quick Print button (uses default printer/settings)
- Download PDF button
- Both actions available immediately

**Printer Selection:**
- Dropdown with available printers
- Shows printer name, type, and status
- Status indicator (online/offline colored dot)
- Type badges (thermal, laser, receipt)
- Disabled selection for offline printers

**Print Options:**
- Checkbox: Include item prices
- Checkbox: Include order barcode
- Checkbox: Include packing instructions
- Number of copies selector (1-5)
- All options in compact layout

**Special Instructions Alert:**
- Yellow alert box if instructions present
- Warning icon
- Bold label with instruction text

### State Management

**Local State:**
- `selectedPrinter`: Selected printer ID
- `printOptions`: Configuration object
  - `includePrices`, `includeBarcode`, `includeInstructions`: Booleans
  - `copies`: Number (1-5)
- `isPrinting`: Print operation status

**Mock Data:**
- Default order (ORD-2024-001)
- 4 available printers with types
- Order value and special instructions

**Actions:**
- Quick Print: Auto-selects first online printer
- Print Now: Validates printer selection
- Both show toast notifications with printer name

### Related Flows
- **PrintPackingSlipFlow**: Full wizard version
- **DispatchScheduleDeliveryFlow**: Order preparation
- **PrintShippingLabelFlow**: Related printing functionality

---

## Flow 15: Print Shipping Label Flow

### Purpose
Comprehensive shipping label generation with carrier selection, service level configuration, package details input, and label preview before printing.

### Location
**File:** `src/components/flows/dispatch/PrintShippingLabelFlow.tsx`

### Props

```typescript
interface PrintShippingLabelFlowProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
  orderDetails?: OrderDetailsData;
}
```

### User Interactions

#### Three-Step Wizard

**Step 1: Package Details**
- Dimensions & Weight Section:
  - Weight input with item weight reference
  - Length, width, height inputs (inches)
  - Scale and ruler icons
- Additional Services:
  - Insurance checkbox (calculated % of value)
  - Signature required checkbox (+$3.50)
  - Saturday delivery checkbox (+$15.00)
- Shipping Address Display:
  - Full recipient address shown
  - Read-only display in card

**Step 2: Carrier Selection**
- Carrier Cards (FedEx, UPS, USPS):
  - Carrier logo emoji
  - Clickable card selection
  - Visual highlight when selected
  - Service selection dropdown appears
- Service Options by Carrier:
  - Ground, Express, Next Day variants
  - Delivery time estimates
  - Cost displayed per service
- Traffic/weight alert shown

**Step 3: Preview & Print**
- Mock Shipping Label Display:
  - Carrier header with tracking number
  - From/To addresses
  - Package details (weight, dimensions)
  - Service type badge
  - Barcode simulation
  - Special services badges
- Cost Summary Alert:
  - Total shipping cost displayed
  - Includes base + services
- Printer Selection:
  - Dropdown for thermal/laser printers
  - Status indicators
- Action Buttons:
  - Download label as PDF
  - Change service (return to step 2)
  - Print label (final action)

### State Management

**Local State:**
- `currentStep`: 'details' | 'carrier' | 'preview'
- `selectedCarrier`: Carrier ID (ups/fedex/usps)
- `selectedService`: Service type ID
- `selectedPrinter`: Printer ID
- `packageDetails`: Object with weight, dimensions, services
- `isGenerating`: Boolean for label generation
- `isPrinting`: Boolean for print operation
- `estimatedCost`: Number | null

**Carrier Data:**
- 3 carriers with logos and services
- Each service has: id, name, days, cost
- Calculated costs include services

**Mock Data:**
- Order items with weights
- Shipping address structure
- Warehouse from address
- Available printers (3)

**Calculations:**
- Total weight: items + package weight
- Shipping cost: base + insurance + signature + Saturday
- Insurance: 1% of order value

### Related Flows
- **PrintPackingSlipFlow**: Related printing workflow
- **RequestPickupFlow**: Carrier coordination
- **ShippingLabelPreviewFlow**: Detailed preview

---

## Flow 16: Request Pickup Flow

### Purpose
Four-step wizard for scheduling carrier pickups with package configuration, carrier selection, time scheduling, and confirmation.

### Location
**File:** `src/components/flows/dispatch/RequestPickupFlow.tsx`

### Props

```typescript
interface RequestPickupFlowProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
  orderDetails?: OrderDetails;
}
```

### User Interactions

#### Four-Step Process

**Step 1: Package Details**
- Order Summary Card:
  - Merchant info, items, weight, dimensions
  - Delivery address with map pin
- Package Configuration:
  - Number of packages (input)
  - Estimated weight (dropdown ranges)
  - Package type (radio buttons):
    - Box, Envelope, Tube, Pallet
    - Each with description
- Progress indicator at top

**Step 2: Select Carrier**
- Carrier Cards (UPS, FedEx, DHL, USPS):
  - Logo emoji and rating stars
  - Estimated cost display
  - Click to select
  - CheckCircle when selected
- Service Type Dropdown:
  - Shows carrier-specific services
  - Ground, Express, etc.
- Priority Level Selector:
  - Standard, Urgent, Emergency

**Step 3: Schedule Pickup**
- Pickup Date:
  - Date picker (minimum today)
- Time Slot Selection:
  - Morning, Afternoon, Evening, Anytime
  - Cards show time ranges
  - Availability badges
  - Disabled for unavailable slots
- Contact Information:
  - Contact person name
  - Phone number
- Access Instructions:
  - Optional textarea
  - Loading dock info, codes, directions

**Step 4: Review & Confirm**
- Pickup Summary Card:
  - Carrier and service
  - Date and time
  - Package count and weight
- Additional Options:
  - Add shipping insurance checkbox (+$2.50)
  - Require signature checkbox
- Special Instructions:
  - Optional textarea
- Cost Estimate Display:
  - Base cost + insurance
  - "Final cost may vary" note

### State Management

**Local State:**
- `currentStep`: Number (1-4)
- `isSubmitting`: Boolean for final submission
- `pickupRequest`: Comprehensive object with all form data
  - carrier, serviceType, pickupDate, timeSlot
  - contactPerson, contactPhone
  - specialInstructions, accessInstructions
  - packageCount, estimatedWeight, packageType
  - priority, insurance, signatureRequired

**Validation:**
- Step 1: packageCount > 0 and estimatedWeight
- Step 2: carrier and serviceType selected
- Step 3: pickupDate and timeSlot selected
- Step 4: Always valid

**Mock Data:**
- 4 carriers with ratings and costs
- 4 time slots with availability
- 4 package types with descriptions
- Order summary information

**Navigation:**
- Previous button (hidden on step 1)
- Next button (validates current step)
- Confirm button (final step)
- Progress circles show completion

### Related Flows
- **PrintShippingLabelFlow**: Label generation before pickup
- **DispatchScheduleDeliveryFlow**: Delivery coordination
- **DeliveryHandoverFlow**: Handover process

---

## Flow 17: Route Details Flow

### Purpose
Comprehensive route information viewer displaying overview, stops, performance metrics, and historical data with multiple tabs and interactive elements.

### Location
**File:** `src/components/flows/dispatch/RouteDetailsFlow.tsx`

### Props

```typescript
interface RouteDetailsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  routeId?: string;
  routeData?: RouteData;
}
```

### User Interactions

#### Three Main Tabs

**Overview Tab:**
- Route Summary Statistics:
  - Total stops, completed stops
  - Estimated time, distance
  - Circular icons with metrics
- Route Progress Card:
  - Progress bar with percentage
  - Efficiency, on-time rate, rating
- Assignment Details:
  - Driver with rating stars
  - Vehicle information
  - Start/end times
- Route Conditions:
  - Traffic status
  - Weather information
  - Icons with status

**Route Stops Tab:**
- Header Actions:
  - View Map button
  - Navigate button
- Stop Cards (Timeline View):
  - Sequential numbering
  - Type icon (pickup/delivery/checkpoint)
  - Address and status badges
  - Priority and difficulty indicators
  - Time windows and ETA
  - Merchant information
  - Instructions and notes
  - Action buttons (navigate, call, view)
  - Connected with timeline lines
- Stop Details Dialog:
  - Full stop information
  - Contact options
  - Navigation link

**Analytics Tab:**
- Performance Metrics Grid:
  - Miles traveled, total time
  - Average speed, on-time rate
  - Delivery success, merchant rating
- Cost & Efficiency:
  - Fuel used and cost
  - Cost per mile
  - CO2 emissions
  - Traffic delay
- Historical Performance:
  - Previous route executions
  - Performance comparisons
  - Issues and improvements listed
  - Date-based entries

### State Management

**Local State:**
- `activeTab`: 'overview' | 'stops' | 'metrics'
- `routeStops`: Array of stop objects
- `routeMetrics`: Performance metrics object
- `routeHistory`: Historical executions array
- `selectedStop`: Current stop selection
- `showStopDetails`: Boolean for dialog
- `showShareDialog`: Boolean for share
- `isRefreshing`: Boolean for refresh

**Data Structures:**
- RouteStop: Full stop details with status
- RouteMetrics: Comprehensive performance data
- RouteHistory: Past performance records

**Utility Functions:**
- getStatusColor(): Returns color classes
- getPriorityColor(): Priority styling
- getDifficultyColor(): Difficulty styling
- getTypeIcon(): Returns icon component

### Related Flows
- **RouteEditFlow**: Edit route details
- **RouteNavigationFlow**: Active navigation
- **RouteOptimizationFlow**: Route optimization
- **DispatchControlFlow**: Parent flow

---

## Flow 18: Route Edit Flow

### Purpose
Advanced route editor with stop management, sequence reordering, settings configuration, and optimization controls.

### Location
**File:** `src/components/flows/dispatch/RouteEditFlow.tsx`

### Props

```typescript
interface RouteEditFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  routeId?: string;
  routeData?: RouteData;
}
```

### User Interactions

#### Three Configuration Tabs

**Route Details Tab:**
- Route Information Card:
  - Route name input
  - Priority selector
  - Driver dropdown
  - Vehicle dropdown
  - Start/end time inputs
- All fields editable
- Changes tracked automatically

**Stops Editor Tab:**
- Header Controls:
  - Reorder mode toggle
  - Optimize route button
  - Add stop button
- Stop Cards with Actions:
  - Sequence number display
  - Up/down move buttons (reorder mode)
  - Status, priority, difficulty badges
  - Edit button per stop
  - Delete button (disabled if completed)
  - View button
  - Modified/New badges
- Stop Reordering:
  - Enable drag mode
  - Up/down buttons appear
  - Sequences auto-update
  - Changes marked as edited

**Settings Tab:**
- Route Optimization:
  - Priority selector (time/distance/fuel/custom)
  - Avoid tolls checkbox
  - Avoid highways checkbox
  - Allow U-turns checkbox
- Timing Settings:
  - Max driving time
  - Rest break interval
  - Default service time
  - Buffer time
- Vehicle Constraints:
  - Weight limit
  - Height limit

### State Management

**Local State:**
- `activeTab`: 'details' | 'stops' | 'settings'
- `routeStops`: Editable stops array
- `routeSettings`: Configuration object
- `editingStop`: Currently edited stop
- `showStopDialog`: Add/edit dialog
- `showOptimizeDialog`: Optimization confirmation
- `showSaveDialog`: Save confirmation
- `hasUnsavedChanges`: Change tracking flag
- `isOptimizing`: Optimization in progress
- `isDragMode`: Reorder mode active

**Route Basic Details:**
- routeName, routePriority
- routeDriver, routeVehicle
- routeStartTime, routeEndTime

**Dialogs:**
- Add/Edit Stop Dialog: Full stop form
- Optimize Dialog: Confirmation with stats
- Save Dialog: Changes summary

**Change Tracking:**
- Unsaved changes badge in header
- BeforeUnload warning if unsaved
- Modified stops marked with badge
- New stops marked differently

### Related Flows
- **RouteDetailsFlow**: View route information
- **RouteOptimizationFlow**: Optimization process
- **DispatchAssignRoutesFlow**: Route assignment

---

## Flow 19: Route Navigation Flow

### Purpose
Real-time GPS navigation with turn-by-turn directions, live updates, vehicle status monitoring, and driver communication.

### Location
**File:** `src/components/flows/dispatch/RouteNavigationFlow.tsx`

### Props

```typescript
interface RouteNavigationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  routeId?: string;
  routeData?: RouteData;
}
```

### User Interactions

#### Three Primary Tabs

**Navigation Tab:**
- Current Navigation Status Card:
  - Active/Paused indicator
  - Current location display
  - Start/Pause/Stop buttons
- Next Instruction Card:
  - Large direction icon
  - Instruction text
  - ETA and stop progress
  - Voice toggle button
  - Recenter map button
- Route Progress:
  - Overall progress percentage
  - Progress bar
  - Elapsed/remaining time
  - Average speed
  - Stop count
- Turn-by-Turn Directions:
  - Step-by-step list
  - Direction icons
  - Street names
  - Distance and duration
  - Completed indicators

**Live Updates Tab:**
- Real-time Event Stream:
  - Location updates
  - Traffic alerts
  - Weather conditions
  - Arrival/departure events
  - Severity badges
  - Timestamps and locations
  - Event type icons
- Refresh button
- Auto-updates every 30 seconds

**Vehicle Status Tab:**
- Vehicle Status Metrics:
  - Fuel level (%)
  - Battery level (%)
  - Temperature (°C)
  - GPS signal strength
- Driver Communication:
  - Driver info with photo placeholder
  - Call driver button
  - Message button
- Navigation Settings:
  - Voice guidance toggle
  - Fullscreen map toggle
  - Auto-recenter toggle

### State Management

**Local State:**
- `activeTab`: 'navigation' | 'updates' | 'vehicle'
- `navigationSteps`: Array of directions
- `liveUpdates`: Real-time events array
- `routeProgress`: Progress metrics
- `isNavigationActive`: Boolean
- `isVoiceEnabled`: Boolean
- `currentLocation`: String
- `nextInstruction`: String
- `isFullscreen`: Boolean
- `showShareDialog`: Boolean

**Navigation Steps:**
- id, instruction, distance, duration
- icon type, street name
- isCompleted flag

**Live Updates:**
- id, timestamp, type, message
- severity, location
- Auto-updates with intervals

**Vehicle Telemetry:**
- Real-time metrics
- Connection status
- GPS accuracy

### Related Flows
- **RouteDetailsFlow**: Route information
- **DriverContactFlow**: Driver communication
- **DispatchControlFlow**: Central monitoring

---

## Flow 20: Route Optimization Flow

### Purpose
AI-powered route optimization with multi-step processing, visual progress tracking, savings calculation, and confirmation workflow.

### Location
**File:** `src/components/flows/dispatch/RouteOptimizationFlow.tsx`

### Props

```typescript
interface RouteOptimizationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

### User Interactions

#### Four-Stage Process

**Stage 1: Analysis**
- Current Routes Statistics:
  - Active routes count
  - Total orders
  - Total distance and duration
- Optimization Factors Checklist:
  - Minimize distance
  - Balance workload
  - Consider traffic
  - Respect priorities
  - Match specializations
  - Optimize fuel
- Start Optimization button

**Stage 2: Processing**
- Progress Percentage Display:
  - Large percentage number
  - Progress bar
- Step-by-Step Status:
  - 5 optimization steps
  - Icons change per status
  - Analyzing, traffic checking, constraints, calculating, validating
  - Animated spinner for active step
  - Checkmark for completed
- Real-time progress updates

**Stage 3: Results**
- Total Savings Summary:
  - Time saved
  - Distance saved
  - Cost saved
  - Average efficiency
- Optimized Routes Cards:
  - Route name and driver
  - Original vs optimized metrics
  - Time/cost savings
  - Efficiency percentage
  - Order assignments
  - Changes list with arrows
- Actions:
  - Reject Changes button
  - Apply Optimization button

**Stage 4: Confirmation**
- Success Icon and Message
- Final Savings Display
- Action Buttons:
  - Export Report
  - Continue to Dashboard

### State Management

**Local State:**
- `currentStep`: 'analysis' | 'processing' | 'results' | 'confirmation'
- `processingProgress`: Number (0-100)
- `optimizationSteps`: Array with status
- `optimizedRoutes`: Results array
- `totalSavings`: Object with metrics

**Optimization Steps:**
- Each step has: id, title, status, duration
- Status: pending → processing → completed
- Simulated async processing

**Mock Results:**
- 3 optimized routes
- Before/after comparisons
- Changes descriptions
- Savings calculations

**Processing Logic:**
- Iterates through steps
- Updates progress incrementally
- Shows results after completion
- Confirmation after apply

### Related Flows
- **RouteEditFlow**: Manual route editing
- **DispatchAssignRoutesFlow**: Route assignment
- **RouteDetailsFlow**: View optimized routes

---

## Flow 21: Shipping Label Preview Flow

### Purpose
Full-screen preview dialog for shipping labels with detailed package information, tracking number management, and print/download capabilities.

### Location
**File:** `src/components/flows/dispatch/ShippingLabelPreviewFlow.tsx`

### Props

```typescript
interface ShippingLabelPreviewFlowProps {
  open: boolean;
  onClose: () => void;
  onLabelPrinted?: () => void;
  order: OrderData;
}
```

### User Interactions

#### Two-Column Layout

**Left Column: Label Preview**
- 4" x 6" Label Format:
  - Carrier header with branding
  - Tracking number display
  - From/To address sections
  - Ship date, weight, order ref
  - Main recipient address (large)
  - Special handling badges
  - Service type badge (black)
  - Barcode visualization
  - Reference and item count
- Actual label dimensions maintained
- Print-ready format

**Right Column: Package Details**
- Tracking Number Card:
  - Large monospace display
  - Copy button with success state
  - Toast notification on copy
- Shipment Info Grid (4 cards):
  - Carrier and service level
  - Ship date
  - Weight
  - Dimensions
- Order Summary Card:
  - Order ID
  - Total items
  - Priority badge with color
- Recipient Card:
  - Full name and address
  - Phone and email
  - Contact information

### State Management

**Local State:**
- `isPrinting`: Boolean for print operation
- `isDownloading`: Boolean for download
- `copied`: Boolean for copy feedback

**Generated Data:**
- Tracking number (auto-generated if missing)
- Carrier (defaults to FedEx)
- Service level (defaults to Ground)
- Ship date (current date formatted)

**Actions:**
- Print: Simulated 1.5s delay with toast
- Download: Simulated 1s delay with toast
- Copy: Clipboard API with 2s feedback reset

### Related Flows
- **PrintShippingLabelFlow**: Label creation
- **DispatchShipmentDetailsFlow**: Shipment info
- **RequestPickupFlow**: Pickup scheduling

---

## Flow 22: Track and Contact Flow

### Purpose
Unified tracking and communication hub combining real-time shipment monitoring with multi-channel contact options for drivers, merchants, and dispatch.

### Location
**File:** `src/components/flows/dispatch/TrackAndContactFlow.tsx`

### Props

```typescript
interface TrackAndContactFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  shipmentData?: ShipmentData;
}
```

### User Interactions

#### Three-Step Workflow

**Step 1: Track & Monitor**
- Shipment Overview Card:
  - Shipment and order IDs
  - Status and priority badges
  - Merchant, driver, vehicle info
  - ETA and distance
  - Refresh button
- Three Sub-tabs:
  - **Live Tracking**: Map placeholder, distance/time/speed metrics, delivery timeline with icons
  - **Contact Options**: 4 contact cards (driver, merchant, dispatch, support) with availability status
  - **Communication History**: Event log with call/SMS/email records, direction badges, timestamps

**Step 2: Contact & Communicate**
- Selected Contact Display:
  - Contact info header
  - Phone and email
  - Availability badge
- Communication Methods:
  - Call button (tel: link)
  - SMS button (focuses input)
  - Email button (mailto: link)
- Message Templates:
  - 5 quick templates (delay, damage, location, merchant issue, rescheduling)
  - Click to fill message
  - Templates use shipment ID
- Message Composition:
  - Contact reason selector
  - Message textarea
  - Attach file button
  - Add photo button

**Step 3: Confirmation**
- Success Header:
  - Green checkmark icon
  - Success message
- Message Summary:
  - Sent to, method, reason, timestamp
  - Message content display
- What's Next Info:
  - Response notifications
  - Logged conversation
  - Tracking continues
  - Automatic notifications
- Quick Actions:
  - Continue tracking button
  - Send another message button

### State Management

**Local State:**
- `currentStep`: 1 | 2 | 3
- `activeTab`: 'tracking' | 'contact' | 'history'
- `contactMethod`: Selected contact ID
- `messageText`: Message content
- `contactReason`: Reason selection
- `refreshing`: Refresh status

**Mock Data:**
- Shipment with full details
- 5 tracking history events
- 4 communication records
- 4 contact options
- 5 message templates

**Navigation:**
- Step indicators (dots)
- Previous button (steps 2-3)
- Send Message button (step 2)
- Done button (step 3)

### Related Flows
- **TrackShipmentFlow**: Dedicated tracking
- **ContactShipmentFlow**: Communication hub
- **DispatchMonitorShipmentFlow**: Real-time monitoring

---

## Flow 23: Track Shipment Flow

### Purpose
Dedicated real-time shipment tracking with timeline visualization, vehicle telemetry, delivery details, and merchant notification management.

### Location
**File:** `src/components/flows/dispatch/TrackShipmentFlow.tsx`

### Props

```typescript
interface TrackShipmentFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  shipmentId?: string;
  shipmentData?: ShipmentData;
}
```

### User Interactions

#### Three Information Tabs

**Timeline Tab:**
- Tracking Points Timeline:
  - 5 sequential tracking events
  - Icon per status (departed, in-transit, checkpoint, approaching, delivered)
  - Location with coordinates
  - Timestamp display
  - Description text
  - Actual vs estimated arrival
  - Delay indicators
  - Notes display
  - Connected timeline lines
  - Color-coded completion
- Loading skeleton on initial load

**Vehicle Status Tab:**
- Real-time Metrics Card:
  - Speed (mph) with gauge icon
  - Fuel level (%) with progress bar
  - Battery level (%) with progress bar
  - Temperature (°C)
  - Color-coded metric boxes
- Connection Information:
  - WiFi/signal strength icon
  - Connectivity status
  - Last update timestamp
- Engine & Security:
  - Engine status badge
  - Door lock status badge
  - GPS accuracy with progress bar
- Auto-updates every 30 seconds

**Delivery Details Tab:**
- Delivery Information:
  - Shipment and order IDs
  - Driver and vehicle
  - Full destination address
  - Delivery progress bar with percentage
- Timing Information:
  - Departed at timestamp
  - Estimated arrival
  - Package count
  - Priority badge
- Merchant Notifications:
  - Notification checklist
  - Dispatch, in-transit, approaching, delivery
  - Status icons per notification
  - Send custom update button

### State Management

**Local State:**
- `activeTab`: 'timeline' | 'vehicle' | 'details'
- `isLoading`: Initial load state
- `isRefreshing`: Refresh operation
- `trackingPoints`: Array of tracking events
- `vehicleTelemetry`: Real-time metrics object
- `showNotifications`: Boolean
- `showShareDialog`: Boolean

**Tracking Points:**
- id, timestamp, location, coordinates
- status, description
- estimatedArrival, actualArrival
- delay, notes

**Vehicle Telemetry:**
- speed, fuelLevel, batteryLevel, temperature
- connectivity, lastUpdate
- engineStatus, doorStatus, gpsAccuracy

**Real-time Updates:**
- Simulated speed changes every 30s
- Auto-refresh capability
- Loading states with skeletons

### Related Flows
- **TrackAndContactFlow**: Combined tracking/contact
- **DispatchMonitorShipmentFlow**: Advanced monitoring
- **DispatchShipmentDetailsFlow**: Complete details
- **ContactShipmentFlow**: Communication

---


## Summary

The 23 dispatch flows provide a comprehensive solution for warehouse dispatch operations:

1. **ContactShipmentFlow** - Multi-channel communication
2. **DeliveryHandoverFlow** - Carrier handover process
3. **DispatchAssignRoutesFlow** - Route assignment & optimization
4. **DispatchControlFlow** - Central command center
5. **DispatchFleetConfigFlow** - Fleet management
6. **DispatchManageTeamFlow** - Team administration
7. **DispatchMonitorShipmentFlow** - Real-time monitoring
8. **DispatchScheduleDeliveryFlow** - Delivery scheduling
9. **DispatchShipmentDetailsFlow** - Comprehensive shipment info
10. **DispatchSystemConfigFlow** - System-wide settings
11. **DispatchTrackPackagesFlow** - Package tracking
12. **DriverContactFlow** - Driver communication
13. **PrintPackingSlipFlow** - Packing slip printing wizard
14. **PrintPackingSlipPopup** - Quick packing slip printing
15. **PrintShippingLabelFlow** - Shipping label generation
16. **RequestPickupFlow** - Carrier pickup scheduling
17. **RouteDetailsFlow** - Comprehensive route information
18. **RouteEditFlow** - Advanced route editor
19. **RouteNavigationFlow** - Real-time GPS navigation
20. **RouteOptimizationFlow** - AI route optimization
21. **ShippingLabelPreviewFlow** - Label preview dialog
22. **TrackAndContactFlow** - Unified tracking and communication
23. **TrackShipmentFlow** - Dedicated shipment tracking

These flows work together to provide end-to-end dispatch management with consistent UX patterns, comprehensive functionality, and clear integration points.

---

**Document Version:** 1.0.0
**Last Updated:** January 2025
**Maintained By:** A2Z POS Development Team
