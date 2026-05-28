# A2Z POS Warehouse Management Application

Production-ready warehouse management system built with React, TypeScript, and Tailwind CSS.

![Demo](docs/screenshots/FINAL-100-PERCENT-DEMO-READY.png)

## Overview

Comprehensive warehouse management solution featuring:
- **Order Management**: Full lifecycle from creation to fulfillment
- **Inventory Management**: Real-time tracking, stock control, and analytics
- **HRMS Module**: Scheduling, timesheets, leave management, geofencing
- **Role-Based Access**: Admin, Manager, and Fulfillment Staff roles
- **Dark Mode**: WCAG AA compliant with 7:1+ contrast ratios
- **26 Client Features**: Fully implemented and tested

## Features

### Order Management (Epic 1)
- Replacement order workflows
- Three distinct cancellation flows (pre-pick, post-pick, post-ship)
- Supplier return processes
- Auto-assignment system
- Full-screen order details
- Advanced filtering and search
- Batch operations
- Real-time status tracking

### Inventory (Epic 2)
- Real-time inventory tracking with scan field
- Supplier return integration
- Merchant return workflows
- Stock adjustments and auditing
- Location-based management
- Advanced filtering and pagination

### HRMS (Epic 3)
- Team scheduling with bulk operations
- Timesheet management with inline editing
- Leave request system with chat functionality
- Geofencing for mobile check-in/check-out
- Employee detail pages with performance metrics
- Full-page schedule creator
- Week selector with conflict detection

### UI/UX (Epic 4)
- Responsive design (mobile, tablet, desktop)
- Professional dark mode throughout
- Standardized terminology and components
- Accessibility compliant (WCAG AA)
- Role-based navigation
- Unified dialog system

## Tech Stack

- **Frontend**: React 18.3, TypeScript
- **Build**: Vite 6.3
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI, shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React
- **State Management**: React hooks
- **Theme**: next-themes (dark/light mode)

## Getting Started

### Prerequisites
- Node.js 20+
- npm or yarn

### Installation

```bash
# Clone repository
git clone https://github.com/A2Zinc/a2z-warehouseapp-reactjs
cd a2z-warehouseapp-reactjs

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

Output will be in `/build` directory.

## Project Structure

```
src/
├── components/
│   ├── flows/       # 181 dialog and wizard components
│   ├── pages/       # Main page components
│   ├── ui/          # Reusable UI components
│   └── ...
├── utils/           # Utility functions
└── App.tsx          # Main application
```

## Documentation

- [Project Overview](docs/PROJECT-OVERVIEW.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Features](docs/features/)
- [Module Guides](docs/modules/)
- [Completion Summary](docs/handoff/PROJECT-COMPLETION-SUMMARY.md)

## Development Status

✅ **Production Ready**
- 26/26 client features complete
- 100% dark mode compliant
- WCAG AA accessibility
- Comprehensive testing
- Full documentation

## Screenshots

### Order Management
![Order Management](docs/screenshots/batch1-01-order-management.png)

### Role Management
![Create Role Feature](docs/screenshots/create-role-feature-complete.png)

### Dark Mode
![Dark Mode](docs/screenshots/phase3-VERIFIED-dark-mode-complete.png)

## License

Proprietary - A2Z POS

## Support

For support, please contact A2Z POS team.
