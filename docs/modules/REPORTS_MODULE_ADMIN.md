# Reports Module - Warehouse Admin (Super Admin) Documentation

## Overview
The Reports module for Warehouse Admin users provides comprehensive strategic analytics, business intelligence, and performance metrics across all warehouse operations. This is an advanced reporting interface designed for high-level decision-making and strategic oversight.

---

## Module Access
- **User Role Required**: `super-admin` (Warehouse Admin)
- **Page Route**: `/reports`
- **Navigation**: Accessible from main sidebar under "Reports & Analytics"

---

## Page Layout & Structure

### Top-Level Layout
The Reports page consists of:
1. **Page Header** (fixed at top)
2. **Tab Navigation Card** (3 tabs)
3. **Tab Content Area** (changes based on active tab)

### Page Header
Located at the top of the page with the following elements:

#### Left Section
- **Module Icon**: Gradient-filled icon (gradient from #568EF5 → #4B36BF) with BarChart3 icon
  - Size: 8x8 (w-8 h-8)
  - Rounded corners: xl
  - Shadow effect: shadow-lg with indigo tint
  
- **Title & Description**:
  - **Title**: "Reports & Analytics"
    - Font: text-xl font-bold text-gray-900
    - Tracking: tracking-tight
  
  - **Subtitle**: "Strategic warehouse analytics and business intelligence"
    - Font: text-sm text-gray-600 font-medium

#### Right Section
- **Date Range Selector Dropdown**:
  - Component: Select dropdown
  - Width: w-40 (160px)
  - Background: white with border
  - Border: border-gray-200, hover effect: hover:border-primary/50
  
  **Date Range Options**:
  1. **Last 24h** (value: "1d")
  2. **Last 7 days** (value: "7d") - DEFAULT
  3. **Last 30 days** (value: "30d")
  4. **Last 3 months** (value: "90d")
  
  **Interaction**: 
  - Clicking dropdown opens options list
  - Selecting option updates all data across all tabs
  - Toast notification appears: "Date range updated - Now showing data for: [selected range]"

---

## Tab Navigation

### Tab Container
- Wrapped in a Card component
- Border: border-gray-200/60
- Shadow: shadow-sm
- Padding: CardHeader with pb-3

### Tab List
- Layout: Grid with 3 equal columns (grid-cols-3)
- Height: h-12 (48px)

### Available Tabs

#### Tab 1: Warehouse Performance
- **Icon**: Warehouse (w-4 h-4)
- **Label**: "Warehouse Performance"
- **Value**: "warehouse-performance"
- **Default**: YES (opens by default for admins)

#### Tab 2: Inventory Analytics
- **Icon**: Package (w-4 h-4)
- **Label**: "Inventory Analytics"
- **Value**: "inventory-analytics"

#### Tab 3: Workforce
- **Icon**: Users (w-4 h-4)
- **Label**: "Workforce"
- **Value**: "workforce"

**Tab Interaction**:
- Clicking a tab switches the content below
- Active tab is highlighted with primary color
- Tab state persists while on page
- All tabs are always accessible

---

## Tab 1: Warehouse Performance

### Layout
The Warehouse Performance tab contains:
1. Strategic Metrics Grid (4 metric cards)
2. Strategic Performance Trends Chart

---

### 1. Strategic Metrics Grid

**Layout**: Grid with 4 columns (grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4)

#### Metric Card Structure
Each metric card is an `EnhancedMetricCard` component with:
- Border: border-gray-200/60
- Shadow: shadow-sm with hover:shadow-md transition
- Cursor: pointer with group hover effects
- Padding: p-4

**Card Content Layout**:
- **Left Section** (flex-1):
  - Title: text-sm font-medium text-gray-600
  - Value: text-2xl font-bold text-gray-900
  
- **Right Section**:
  - Icon container: 12x12 rounded-xl with colored background
  - Icon: 6x6 with matching color
  - Hover effect: group-hover:scale-105 transition

---

### Strategic Metrics (Changes with Date Range)

#### Metric 1: Total Orders Processed
**Icon**: Package (text-blue-600, bg-blue-100)

**Values by Date Range**:
- **Last 24h**: "251" | Change: "+3.2%" (up) | Period: "vs yesterday"
- **Last 7 days**: "1,252" | Change: "+8.4%" (up) | Period: "vs last week"
- **Last 30 days**: "6,402" | Change: "+12.8%" (up) | Period: "vs last month"
- **Last 3 months**: "14,216" | Change: "+18.3%" (up) | Period: "vs last quarter"

**Purpose**: Shows total number of orders processed in selected time period

---

#### Metric 2: Avg Processing Time
**Icon**: Clock (text-green-600, bg-green-100)

**Values by Date Range**:
- **Last 24h**: "2.3h" | Change: "-8.5%" (down - good) | Period: "vs yesterday"
- **Last 7 days**: "2.1h" | Change: "-12.3%" (down - good) | Period: "vs last week"
- **Last 30 days**: "1.9h" | Change: "-15.7%" (down - good) | Period: "vs last month"
- **Last 3 months**: "2.0h" | Change: "-10.8%" (down - good) | Period: "vs last quarter"

**Purpose**: Shows average time to process orders (lower is better)

---

#### Metric 3: SLA Compliance Rate
**Icon**: Target (text-purple-600, bg-purple-100)

**Values by Date Range**:
- **Last 24h**: "96.8%" | Change: "+0.4%" (up) | Period: "vs yesterday"
- **Last 7 days**: "97.2%" | Change: "+1.1%" (up) | Period: "vs last week"
- **Last 30 days**: "96.7%" | Change: "+2.3%" (up) | Period: "vs last month"
- **Last 3 months**: "96.4%" | Change: "+3.1%" (up) | Period: "vs last quarter"

**Purpose**: Percentage of orders meeting SLA requirements

---

#### Metric 4: Quality Score
**Icon**: Star (text-amber-600, bg-amber-100)

**Values by Date Range**:
- **Last 24h**: "98.2%" | Change: "+0.3%" (up) | Period: "vs yesterday"
- **Last 7 days**: "98.7%" | Change: "+0.6%" (up) | Period: "vs last week"
- **Last 30 days**: "98.4%" | Change: "+1.2%" (up) | Period: "vs last month"
- **Last 3 months**: "98.9%" | Change: "+1.8%" (up) | Period: "vs last quarter"

**Purpose**: Overall quality score of warehouse operations

---

### 2. Strategic Performance Trends Chart

**Component**: Card with Chart
- Border: border-gray-200/60
- Shadow: shadow-sm

#### Chart Header
**Title**: "Strategic Performance Trends"
- Icon: TrendingUpIcon (w-4 h-4)

**Description** (changes with date range):
- **Last 24h**: "Hourly performance trends for the last 24 hours"
- **Last 7 days**: "Daily performance trends for the last 7 days"
- **Last 30 days**: "Weekly performance trends for the last 30 days"
- **Last 3 months**: "Monthly performance trends for the last 3 months"

#### Chart Type
**ComposedChart** (Combination of Bar and Line charts)
- Height: h-80 (320px)
- Library: Recharts with ResponsiveContainer

#### Chart Elements
1. **CartesianGrid**: Dashed lines with opacity 0.3
2. **XAxis**: Shows time periods (dataKey: "period")
3. **YAxis** (left): For bar chart values
4. **YAxis** (right): For line chart percentages (hidden)
5. **Tooltip**: Interactive hover tooltips
6. **Legend**: Shows all data series

#### Data Series

**Bar Chart** (yAxisId: "left"):
- **Orders Processed**: 
  - Color: Gradient fill (url(#gradient))
  - Gradient: #568EF5 (0%) → #4B36BF (100%)
  - Name: "Orders Processed"

**Line Charts** (yAxisId: "right"):
- **SLA Compliance %**:
  - Color: #10b981 (green)
  - Stroke width: 3
  - Type: monotone
  
- **Cancellation %**:
  - Color: #ef4444 (red)
  - Stroke width: 2
  - Type: monotone
  
- **Returns %**:
  - Color: #f59e0b (amber)
  - Stroke width: 2
  - Type: monotone

#### Data Points by Date Range

**Last 24h** (8 data points - 3-hour intervals):
```
00:00, 03:00, 06:00, 09:00, 12:00, 15:00, 18:00, 21:00
Sample: 
- 00:00: 234 processed, 2.8% cancel, 4.1% returns, 96.7% SLA
- 12:00: 634 processed, 2.7% cancel, 3.9% returns, 97.0% SLA
```

**Last 7 days** (7 data points):
```
Mon, Tue, Wed, Thu, Fri, Sat, Sun
Sample:
- Mon: 2,890 processed, 2.8% cancel, 4.1% returns, 96.7% SLA
- Fri: 3,456 processed, 2.5% cancel, 3.7% returns, 97.4% SLA
```

**Last 30 days** (4 data points - weekly):
```
Week 1, Week 2, Week 3, Week 4
Sample:
- Week 1: 14,250 processed, 3.2% cancel, 4.5% returns, 95.1% SLA
- Week 3: 17,642 processed, 2.8% cancel, 4.1% returns, 96.7% SLA
```

**Last 3 months** (3 data points - monthly):
```
Month 1, Month 2, Month 3
Sample:
- Month 1: 47,892 processed, 3.1% cancel, 4.4% returns, 95.5% SLA
- Month 2: 52,134 processed, 2.8% cancel, 4.1% returns, 96.7% SLA
```

---

## Tab 2: Inventory Analytics

### Layout
The Inventory Analytics tab contains:
1. Inventory Metrics Grid (4 metric cards)
2. Inventory Trends & Stock Levels Chart
3. Inventory Breakdown by Category Table

---

### 1. Inventory Metrics Grid

**Layout**: Grid with 4 columns (same as Warehouse Performance)

#### Metric 1: Total Inventory Value
**Icon**: DollarSign (text-blue-600, bg-blue-100)

**Values by Date Range**:
- **Last 24h**: "$1,842K" | Change: "+4.2%" (up) | Period: "vs yesterday"
- **Last 7 days**: "$1,856K" | Change: "+4.2%" (up) | Period: "vs last week"
- **Last 30 days**: "$1,923K" | Change: "+4.2%" (up) | Period: "vs last month"
- **Last 3 months**: "$2,087K" | Change: "+4.2%" (up) | Period: "vs last quarter"

**Purpose**: Total dollar value of all inventory on hand

---

#### Metric 2: Stock Turnover Rate
**Icon**: RotateCcw (text-green-600, bg-green-100)

**Values by Date Range**:
- **Last 24h**: "12.4x" | Change: "+0.8%" (up) | Period: "vs yesterday"
- **Last 7 days**: "12.8x" | Change: "+0.8%" (up) | Period: "vs last week"
- **Last 30 days**: "13.2x" | Change: "+0.8%" (up) | Period: "vs last month"
- **Last 3 months**: "14.1x" | Change: "+0.8%" (up) | Period: "vs last quarter"

**Purpose**: How many times inventory turns over in the period

---

#### Metric 3: Low Stock Items
**Icon**: AlertTriangle (text-amber-600, bg-amber-100)

**Values by Date Range**:
- **Last 24h**: "23" | Change: "-21.7%" (down - good) | Period: "vs yesterday"
- **Last 7 days**: "18" | Change: "-21.7%" (down - good) | Period: "vs last week"
- **Last 30 days**: "15" | Change: "-21.7%" (down - good) | Period: "vs last month"
- **Last 3 months**: "12" | Change: "-21.7%" (down - good) | Period: "vs last quarter"

**Purpose**: Number of SKUs below reorder point

---

#### Metric 4: Inventory Accuracy
**Icon**: CheckCircle (text-purple-600, bg-purple-100)

**Values by Date Range**:
- **Last 24h**: "98.7%" | Change: "+0.4%" (up) | Period: "vs yesterday"
- **Last 7 days**: "98.9%" | Change: "+0.4%" (up) | Period: "vs last week"
- **Last 30 days**: "99.1%" | Change: "+0.4%" (up) | Period: "vs last month"
- **Last 3 months**: "99.3%" | Change: "+0.4%" (up) | Period: "vs last quarter"

**Purpose**: Accuracy of physical counts vs system records

---

### 2. Inventory Trends & Stock Levels Chart

**Component**: Card with Composed Chart
- Border: border-gray-200/60
- Shadow: shadow-sm

#### Chart Header
**Title**: "Inventory Trends & Stock Levels"
- Icon: TrendingUpIcon (w-4 h-4)

**Description** (changes with date range):
- **Last 24h**: "Hourly inventory patterns for the last 24 hours"
- **Last 7 days**: "Daily inventory patterns for the last 7 days"
- **Last 30 days**: "Weekly inventory patterns for the last 30 days"
- **Last 3 months**: "Monthly inventory patterns for the last 3 months"

#### Chart Configuration
**Type**: ComposedChart
- Height: h-80 (320px)

#### Chart Elements
1. **CartesianGrid**: Dashed with opacity 0.3
2. **XAxis**: Time periods (dataKey: "period")
3. **YAxis (left)**: Stock Value in $K
   - Label: "Value ($K)" positioned inside left
4. **YAxis (right)**: Units / Rate
   - Label: "Units / Rate" positioned inside right
5. **Tooltip**: Interactive hover
6. **Legend**: All series

#### Data Series

**Bar Chart** (yAxisId: "left"):
- **Stock Value ($K)**:
  - Fill: Gradient (url(#inventoryGradient))
  - Gradient: #568EF5 (0%) → #4B36BF (100%)
  - Shows dollar value of inventory

**Line Charts** (yAxisId: "right"):
- **Turnover Rate**:
  - Color: #10b981 (green)
  - Stroke width: 3
  - Type: monotone
  
- **Low Stock Items**:
  - Color: #f59e0b (amber)
  - Stroke width: 2
  - Type: monotone

#### Sample Data Points

**Last 7 days**:
```
Mon: $1,823K value, 2,434 units, 12.6x turnover, 21 low stock
Tue: $1,831K value, 2,445 units, 12.7x turnover, 20 low stock
Wed: $1,842K value, 2,458 units, 12.8x turnover, 19 low stock
Thu: $1,838K value, 2,452 units, 12.9x turnover, 18 low stock
Fri: $1,849K value, 2,467 units, 12.9x turnover, 18 low stock
Sat: $1,854K value, 2,474 units, 12.8x turnover, 18 low stock
Sun: $1,856K value, 2,477 units, 12.8x turnover, 18 low stock
```

---

### 3. Inventory Breakdown by Category Table

**Component**: Card with Data Table
- Border: border-gray-200/60
- Shadow: shadow-sm

#### Table Header
**Title**: "Inventory Breakdown by Category"
- Icon: Layers (w-4 h-4)

**Description** (changes with date range):
- **Last 24h**: "Current stock value and units by category"
- **Last 7 days**: "Weekly average stock value and units by category"
- **Last 30 days**: "Monthly average stock value and units by category"
- **Last 3 months**: "Quarterly average stock value and units by category"

#### Table Columns

**Column 1: Category**
- Alignment: Left
- Font: font-medium

**Column 2: Stock Value**
- Alignment: Right (text-right)
- Font: font-medium
- Tooltip: Info icon with help text
  - **Tooltip Text**: "Total dollar value of inventory on hand for this category"

**Column 3: % of Total**
- Alignment: Right (text-right)
- Font: text-gray-600
- Tooltip: Info icon with help text
  - **Tooltip Text**: "Percentage of this category's value relative to total inventory value"

**Column 4: Units on Hand**
- Alignment: Right (text-right)
- Font: text-gray-600
- Tooltip: Info icon with help text
  - **Tooltip Text**: "Total number of units currently in stock"

**Column 5: Days on Hand**
- Alignment: Right (text-right)
- Font: text-gray-600
- Tooltip: Info icon with help text
  - **Tooltip Text**: "Average number of days current inventory will last at current sales rate"

**Column 6: Trend**
- Alignment: Right (text-right)
- Shows trend icon and percentage change
- Tooltip: Info icon with help text
  - **Tooltip Text**: "Inventory value trend compared to previous period. ↑ indicates increasing stock (blue), ↓ indicates decreasing stock (amber), - indicates stable levels"

#### Table Data (5 Categories)

**Category 1: POS Terminals**
- **Last 7 days**: $831K | 44.8% | 189 units | $4,399 avg | 13 days | ↑ +2.8% (blue)
- **Trend**: Up (increasing stock)

**Category 2: Card Readers & Peripherals**
- **Last 7 days**: $461K | 24.8% | 417 units | $1,107 avg | 17 days | - +0.2% (gray)
- **Trend**: Stable

**Category 3: Accessories & Stands**
- **Last 7 days**: $315K | 17.0% | 901 units | $350 avg | 21 days | ↑ +1.5% (blue)
- **Trend**: Up (increasing stock)

**Category 4: Cables & Connectors**
- **Last 7 days**: $176K | 9.5% | 1,617 units | $109 avg | 24 days | ↓ -1.2% (amber)
- **Trend**: Down (decreasing stock)

**Category 5: Miscellaneous Hardware**
- **Last 7 days**: $73K | 3.9% | 234 units | $312 avg | 30 days | - +0.1% (gray)
- **Trend**: Stable

#### Trend Icon Colors
- **Up Arrow** (↑): text-blue-600 (increasing inventory)
- **Down Arrow** (↓): text-amber-600 (decreasing inventory)
- **Minus** (-): text-gray-600 (stable inventory)

---

## Tab 3: Workforce

### Layout
The Workforce tab contains:
1. HRMS Summary Cards (4 cards)
2. Workforce HRMS Analytics Table
3. Leave Management Chart

---

### 1. HRMS Summary Cards

**Layout**: Grid with 4 columns (grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4)

#### Card Structure
Each card has:
- Border: border-gray-200/60
- Shadow: shadow-sm
- Padding: p-4
- Layout: flex items-center justify-between

**Left Section**:
- Label: text-sm font-medium text-gray-600
- Value: text-2xl font-bold text-gray-900

**Right Section**:
- Icon container: w-10 h-10 rounded-lg with colored background
- Icon: w-5 h-5 with matching color

---

#### Card 1: Total Staff
**Icon**: Users (text-blue-600, bg-blue-100)
**Value**: "5" (static - doesn't change with date range)
**Label**: "Total Staff"

---

#### Card 2: Attendance Rate
**Icon**: CheckCircle (text-green-600, bg-green-100)

**Values by Date Range**:
- **Last 24h**: "100%" | Change: "+0%" | Period: "today"
- **Last 7 days**: "94.0%" | Change: "+2.1%" | Period: "this week"
- **Last 30 days**: "94.8%" | Change: "+1.5%" | Period: "this month"
- **Last 3 months**: "95.2%" | Change: "+2.8%" | Period: "this quarter"

**Label**: "Attendance Rate"

---

#### Card 3: Pending Leaves
**Icon**: Calendar (text-amber-600, bg-amber-100)

**Values by Date Range**:
- **Last 24h**: "0" | Change: "No new requests" | Period: "today"
- **Last 7 days**: "3" | Change: "Awaiting approval" | Period: "this week"
- **Last 30 days**: "8" | Change: "Monthly total" | Period: "this month"
- **Last 3 months**: "15" | Change: "Quarterly total" | Period: "this quarter"

**Label**: "Pending Leaves"

---

#### Card 4: Overtime Hours
**Icon**: Clock (text-purple-600, bg-purple-100)

**Values by Date Range**:
- **Last 24h**: "1.0h" | Change: "Today only" | Period: "current shift"
- **Last 7 days**: "4.5h" | Change: "This week" | Period: "weekly total"
- **Last 30 days**: "22h" | Change: "Monthly total" | Period: "this month"
- **Last 3 months**: "57h" | Change: "Quarterly total" | Period: "this quarter"

**Label**: "Overtime Hours"

---

### 2. Workforce HRMS Analytics Table

**Component**: DataTable component
- Title: "Workforce HRMS Analytics"
- Icon: Database (w-4 h-4)
- Search: YES (searchable)
- Export: NO (exportable: false)

#### Table Features

**Search Bar** (top right):
- Input field with search icon
- Placeholder: "Search..."
- Width: w-48 (192px)
- Height: h-8 (32px)
- Icon: Search (w-4 h-4 text-gray-400)
- Position: absolute left-3
- Searches across all columns

**Sorting**:
- Clickable column headers with sort icons
- Shows ↑ (ArrowUp) or ↓ (ArrowDown) when sorted
- Toggle between ascending/descending

#### Table Columns

**Column 1: Staff Member**
- Key: 'name'
- Sortable: YES
- Padding: pl-6 (left padding)
- Example: "Sarah Chen", "John Smith", "Maria Garcia"

**Column 2: Hours Worked**
- Key: 'hoursWorked'
- Sortable: YES
- Render: Custom component showing:
  - **Hours worked** (font-medium): e.g., "38.5h"
  - **Scheduled hours** (text-xs text-gray-500): "/ 40h"
  - Layout: flex items-center gap-2

**Column 3: Attendance**
- Key: 'attendance'
- Sortable: YES
- Render: Colored percentage based on value:
  - **≥95%**: text-green-600 (excellent)
  - **90-94%**: text-yellow-600 (good)
  - **<90%**: text-red-600 (needs attention)
  - Font: font-medium

**Column 4: Overtime**
- Key: 'overtime'
- Sortable: YES
- Render: Conditional display:
  - **If overtime > 0**:
    - Clock icon (w-3 h-3 text-purple-600)
    - Hours (font-medium text-purple-600): e.g., "2.5h"
  - **If overtime = 0**:
    - Badge with "None" (variant: outline, text-xs)

**Column 5: Leave Status**
- Key: 'leaveStatus'
- Sortable: YES
- Render: Badge component with variants:
  - **"None"**: variant="outline" (gray)
  - **Contains "Sick"**: variant="destructive" (red)
  - **Other**: variant="secondary" (blue)
  - Font: text-xs

#### Sample Data (Last 7 days)

**Staff Member 1: Sarah Chen**
- Hours: 38.5h / 40h
- Attendance: 95.2% (green)
- Overtime: 2.5h (purple with clock)
- Leave Status: None (gray badge)

**Staff Member 2: John Smith**
- Hours: 40.0h / 40h
- Attendance: 100% (green)
- Overtime: None (gray badge)
- Leave Status: None (gray badge)

**Staff Member 3: Maria Garcia**
- Hours: 36.0h / 40h
- Attendance: 90.0% (yellow)
- Overtime: None (gray badge)
- Leave Status: Sick Leave (red badge)

**Staff Member 4: David Kim**
- Hours: 35.0h / 40h
- Attendance: 87.5% (red - needs attention)
- Overtime: None (gray badge)
- Leave Status: Personal Leave (blue badge)

**Staff Member 5: Lisa Wong**
- Hours: 42.0h / 40h
- Attendance: 97.5% (green)
- Overtime: 2.0h (purple with clock)
- Leave Status: None (gray badge)

---

### 3. Leave Management Chart

**Component**: Card with Composed Chart
- Border: border-gray-200/60
- Shadow: shadow-sm

#### Chart Header
**Title** (changes with date range):
- **Last 24h**: "Hourly Leave Request Metrics"
- **Last 7 days**: "Daily Leave Request Metrics"
- **Last 30 days**: "Weekly Leave Request Metrics"
- **Last 3 months**: "Monthly Leave Request Metrics"

**Icon**: Calendar (w-4 h-4)

**Description** (changes with date range):
- **Last 24h**: "Track hourly leave request submissions and decisions"
- **Last 7 days**: "Track daily leave request patterns"
- **Last 30 days**: "Track weekly leave request trends"
- **Last 3 months**: "Track monthly leave request trends"

#### Chart Type
**ComposedChart** with Bar charts
- Height: h-80 (320px)

#### Chart Elements
1. **CartesianGrid**: Dashed with opacity 0.3
2. **XAxis**: Time periods (dataKey: "name")
3. **YAxis**: Count of requests
4. **Tooltip**: Interactive hover
5. **Legend**: All data series

#### Data Series (All Bar Charts)

**Bar 1: Applied**
- Fill: #3b82f6 (blue)
- Name: "Applied"
- Shows total leave requests submitted

**Bar 2: Approved**
- Fill: #10b981 (green)
- Name: "Approved"
- Shows leave requests approved

**Bar 3: Rejected**
- Fill: #ef4444 (red)
- Name: "Rejected"
- Shows leave requests rejected

#### Sample Data (Last 7 days)

```
Monday: 3 applied, 2 approved, 1 rejected
Tuesday: 2 applied, 1 approved, 1 rejected
Wednesday: 4 applied, 3 approved, 1 rejected
Thursday: 1 applied, 1 approved, 0 rejected
Friday: 5 applied, 3 approved, 2 rejected
Saturday: 0 applied, 0 approved, 0 rejected
Sunday: 0 applied, 0 approved, 0 rejected
```

**Insight**: Friday has highest request volume, weekends have no activity

---

## Interactive Elements & Actions

### Date Range Selector
**Location**: Top right of page header

**Behavior**:
1. Click dropdown to open options
2. Select a date range option
3. **Toast notification appears**: "Date range updated - Now showing data for: [selected range]"
4. **All metrics update** across all 3 tabs simultaneously
5. **All charts refresh** with new data
6. Dropdown closes automatically

**Data Update**:
- All metric values change
- All change percentages recalculate
- All period labels update (vs yesterday, vs last week, etc.)
- Chart axes update
- Chart data points change

---

### Tab Switching
**Location**: Tab navigation card

**Behavior**:
1. Click on any tab (Warehouse Performance, Inventory Analytics, Workforce)
2. **Tab highlights** with primary color
3. **Content below switches** to selected tab
4. Previous tab content is hidden
5. No toast notification
6. Selected date range persists

**State Retention**:
- Date range selection is maintained
- Scroll position resets to top
- Any in-progress searches in tables are maintained

---

### Table Sorting
**Location**: DataTable components (in Inventory Analytics & Workforce tabs)

**Behavior**:
1. Click column header (only sortable columns)
2. **First click**: Sorts ascending (↑ arrow appears)
3. **Second click**: Sorts descending (↓ arrow appears)
4. **Third click**: Returns to original order (arrow disappears)
5. Only one column can be sorted at a time

**Sortable Columns**:
- Workforce Table: All columns (Staff Member, Hours Worked, Attendance, Overtime, Leave Status)
- Inventory Table: Not applicable (static category order)

---

### Table Search
**Location**: Workforce HRMS Analytics Table

**Behavior**:
1. Click search input field
2. Type search term
3. **Table filters instantly** as you type
4. Searches across: name, hours, attendance %, overtime, leave status
5. **No results**: Shows "No data found" message with Database icon
6. Clear search to show all results

**Search Tips**:
- Case-insensitive
- Partial matches work
- Example: "sar" finds "Sarah Chen"
- Example: "sick" finds anyone with "Sick Leave" status

---

### Chart Tooltips
**Location**: All charts (on hover)

**Behavior**:
1. Hover mouse over any data point on chart
2. **Tooltip appears** showing:
   - Period/time label
   - All data series values for that point
   - Formatted with proper units ($, %, x, h, etc.)
3. Move mouse to different point
4. Tooltip updates to new point
5. Move mouse away from chart
6. Tooltip disappears

**Example Tooltip** (Warehouse Performance Chart):
```
12:00 PM
Orders Processed: 634
SLA Compliance %: 97.0
Cancellation %: 2.7
Returns %: 3.9
```

---

### Chart Legend
**Location**: Bottom of each chart

**Behavior**:
1. **Hover over legend item**: Highlights corresponding line/bar in chart
2. **Click legend item**: Toggles visibility of that data series
3. **Click again**: Shows data series again
4. Useful for focusing on specific metrics

---

### Enhanced Metric Cards
**Location**: All metric grids

**Behavior**:
1. **Hover**: Card shadow increases (shadow-sm → shadow-md)
2. **Icon scales up** slightly (group-hover:scale-105)
3. Cursor changes to pointer
4. **Click**: Currently no action (prepared for drill-down feature)

---

### Info Tooltips
**Location**: Table column headers in Inventory Breakdown table

**Behavior**:
1. Hover over Info icon (ⓘ) next to column header
2. **Tooltip appears** with detailed explanation
3. Tooltip positioned above icon (side="top")
4. Max width: max-w-xs
5. Move mouse away
6. Tooltip disappears after brief delay

**Available Tooltips**:
- Stock Value
- % of Total
- Units on Hand
- Days on Hand
- Trend

---

## Data Refresh & Updates

### Auto-Refresh
**Interval**: Every 30 seconds
**Behavior**:
- Background data refresh (console log only in current implementation)
- No visual indication
- No interruption to user interaction
- Data updates seamlessly

### Manual Refresh
**Not Currently Implemented**
- No manual refresh button available
- Data refreshes only when:
  1. Page loads
  2. Date range changes
  3. Auto-refresh interval (30s)

---

## Responsive Behavior

### Desktop (≥1024px)
- All grids show 4 columns
- Full table widths
- Charts use full container width

### Tablet (768px - 1023px)
- Metric grids: 2 columns (md:grid-cols-2)
- Tables: Horizontal scroll if needed
- Charts: Responsive width

### Mobile (<768px)
- Metric grids: 1 column (grid-cols-1)
- Tables: Horizontal scroll enabled
- Tab labels may wrap
- Date selector: Full width dropdown

---

## Color Scheme & Styling

### Primary Gradient
- Start: #568EF5
- End: #4B36BF
- Used in: Charts (bar fills), page icon

### Metric Icon Colors

**Blue** (text-blue-600, bg-blue-100):
- Total Orders Processed
- Total Inventory Value
- Total Staff

**Green** (text-green-600, bg-green-100):
- Avg Processing Time
- Stock Turnover Rate
- Attendance Rate

**Purple** (text-purple-600, bg-purple-100):
- SLA Compliance Rate
- Inventory Accuracy
- Overtime Hours

**Amber** (text-amber-600, bg-amber-100):
- Quality Score
- Low Stock Items
- Pending Leaves

### Chart Colors

**Bar Charts**:
- Primary bars: Gradient (#568EF5 → #4B36BF)
- Applied leaves: #3b82f6 (blue)
- Approved leaves: #10b981 (green)
- Rejected leaves: #ef4444 (red)

**Line Charts**:
- SLA Compliance: #10b981 (green, stroke-3)
- Cancellation Rate: #ef4444 (red, stroke-2)
- Returns Rate: #f59e0b (amber, stroke-2)
- Turnover Rate: #10b981 (green, stroke-3)
- Low Stock: #f59e0b (amber, stroke-2)

### Border & Shadow
- Card border: border-gray-200/60
- Card shadow: shadow-sm
- Hover shadow: shadow-md
- Gradient icon shadow: shadow-lg shadow-indigo-500/25

---

## Performance Considerations

### Data Loading
- All data is pre-loaded (no API calls in current implementation)
- Instant date range switching
- No loading states needed
- Data calculations happen client-side

### Chart Rendering
- Recharts library with ResponsiveContainer
- Efficient re-renders on data change
- Smooth animations on chart updates

### Table Performance
- Client-side filtering and sorting
- Performant with small datasets (<100 rows)
- Instant search results

---

## Accessibility Features

### Keyboard Navigation
- Tab key navigates through interactive elements
- Enter key activates buttons/tabs
- Arrow keys work in dropdowns
- Focus indicators visible on all interactive elements

### Screen Reader Support
- Proper heading hierarchy (h1, h2, etc.)
- ARIA labels on icons
- Alt text on important visual elements
- Table headers properly associated

### Color Contrast
- All text meets WCAG AA standards
- Trend colors distinguishable without color (icons used)
- Focus indicators high contrast

---

## Error Handling

### No Data Scenarios
**Table Empty State**:
- Shows Database icon (w-12 h-12, opacity-40)
- Message: "No data found"
- Centered in table body

**Chart Validation**:
- Charts require data array
- Falls back to default dataset if missing
- No error messages shown to user

### Search No Results
- Shows same "No data found" state as empty table
- Clear search to return to full dataset

---

## Future Enhancement Opportunities

### Export Functionality
- Currently prepared but not fully implemented
- Export button visible on some tables
- Clicking shows toast: "Exporting data as CSV - Your export will be ready shortly"
- No actual file download occurs

### Drill-Down Reports
- Metric cards have pointer cursor (prepared for click)
- No action currently configured
- Could navigate to detailed report pages

### Real-Time Updates
- Auto-refresh interval exists
- Could be connected to WebSocket for live data
- Could show "last updated" timestamp

### Custom Date Ranges
- Currently limited to 4 preset ranges
- Could add date picker for custom ranges
- Could add "Compare to previous period" option

---

## Technical Implementation Details

### State Management
```typescript
const [activeTab, setActiveTab] = useState("warehouse-performance");
const [dateRange, setDateRange] = useState("7d");
const [isRefreshing, setIsRefreshing] = useState(false);
const [showGenerateReport, setShowGenerateReport] = useState(false);
```

### Data Functions
All data is generated dynamically based on `dateRange`:
- `getWarehouseMetricsData(dateRange)`
- `getInventoryAnalyticsData(dateRange)`
- `getInventoryTrendsData(dateRange)`
- `getInventoryBreakdownData(dateRange)`
- `getDataByDateRange(dataSet)` - Helper function
- `getHRMSSummaryData()` - Uses dateRange internally

### Component Structure
```
ReportsPage
├── Page Header
│   ├── Icon + Title + Description
│   └── Date Range Selector
├── Tab Navigation Card
│   └── TabsList (3 tabs)
└── Tab Content
    ├── Warehouse Performance Tab
    │   ├── Metrics Grid (4 cards)
    │   └── Performance Trends Chart
    ├── Inventory Analytics Tab
    │   ├── Metrics Grid (4 cards)
    │   ├── Trends Chart
    │   └── Breakdown Table
    └── Workforce Tab
        ├── HRMS Summary Cards (4)
        ├── Analytics Table
        └── Leave Management Chart
```

### Helper Components
- `EnhancedMetricCard` - Reusable metric card with icon
- `DataTable` - Sortable/searchable table component

### Chart Configuration
- Library: Recharts
- Wrapper: ResponsiveContainer
- Grid: CartesianGrid with dashed lines
- Axes: XAxis, YAxis (multiple for different scales)
- Interactive: Tooltip, Legend
- Gradients: Defined via `<defs>` with linearGradient

---

## Best Practices for Users

### Using Date Ranges Effectively
1. **Last 24h**: Real-time monitoring, immediate issues
2. **Last 7 days**: Weekly trends, short-term planning
3. **Last 30 days**: Monthly patterns, staffing decisions
4. **Last 3 months**: Strategic planning, long-term trends

### Reading Metrics
- **Green changes** (▲): Positive improvements
- **Red changes** (▼): Negative trends (except processing time where lower is better)
- Compare metrics across date ranges for context

### Using Tables
- Sort by critical columns (attendance, overtime)
- Search for specific staff members quickly
- Look for patterns in leave status

### Chart Insights
- **Warehouse Performance**: Track order volume vs SLA compliance
- **Inventory Analytics**: Monitor turnover rate with stock value
- **Leave Management**: Plan for peak request periods

---

## Module Integration

### Related Modules
- **User Management**: Staff data feeds Workforce tab
- **Inventory**: Stock data feeds Inventory Analytics
- **Order Management**: Order data feeds Warehouse Performance
- **HRMS**: Leave data feeds Workforce tab

### Navigation
- Access from sidebar: "Reports & Analytics"
- No back button (always accessible from sidebar)
- Breadcrumb: Home > Reports & Analytics

---

## Support & Troubleshooting

### Common Questions

**Q: Why don't I see real-time data?**
A: Data refreshes every 30 seconds. Change date range to force immediate refresh.

**Q: Can I export reports?**
A: Export buttons appear but download functionality is not yet implemented.

**Q: How do I see individual staff details?**
A: Use the HRMS module for detailed staff management. Reports show aggregated data.

**Q: Why can't I sort the Inventory Breakdown table?**
A: This table is ordered by category value for consistency. Use search if needed.

---

## Conclusion

The Reports module for Warehouse Admin provides comprehensive strategic insights across:
- Warehouse operational performance
- Inventory management and analytics
- Workforce productivity and attendance

All data is dynamically filtered by date range and presented through interactive charts, tables, and metric cards for data-driven decision-making.

---

**Document Version**: 1.0  
**Last Updated**: Current as of project state  
**Module**: Reports & Analytics  
**User Role**: Warehouse Admin (super-admin)
