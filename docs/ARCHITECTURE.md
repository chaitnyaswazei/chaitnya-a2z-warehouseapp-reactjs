# 🏗️ A2Z POS Warehouse Management System - Architecture Documentation

## 📋 Table of Contents

1. [System Overview](#system-overview)
2. [Technology Stack](#technology-stack)
3. [Application Architecture](#application-architecture)
4. [Component Architecture](#component-architecture)
5. [State Management](#state-management)
6. [Data Flow & Communication](#data-flow--communication)
7. [Module Organization](#module-organization)
8. [Design System Integration](#design-system-integration)
9. [Security Architecture](#security-architecture)
10. [Performance Considerations](#performance-considerations)
11. [Scalability Patterns](#scalability-patterns)
12. [Development Guidelines](#development-guidelines)

---

## 🎯 System Overview

The A2Z POS Warehouse Management System is a modern, React-based web application designed for fulfillment staff, warehouse managers, and super administrators. The system provides comprehensive warehouse operations management with real-time insights, productivity gamification, and operational clarity.

### Key Features
- **Real-time Dashboard**: Performance metrics, critical alerts, and workload tracking
- **End-to-End Operations**: From receiving to dispatch workflow management
- **Multi-Role Support**: RBAC system supporting three distinct user roles
- **Command Palette**: Quick actions accessible via Ctrl+K shortcut
- **Responsive Design**: Optimized for desktop-first with mobile considerations
- **Modern UI**: Purple-blue gradient theme with glassmorphism effects

### Target Users
- **Fulfillment Staff**: Basic operational access with task-focused interface
- **Warehouse Manager**: Supervisory access with management controls  
- **Super Admin**: Full system access with configuration capabilities

---

## 💻 Technology Stack

### Frontend Core
- **React 18+**: Component-based UI library with hooks
- **TypeScript**: Type-safe JavaScript with enhanced developer experience
- **Tailwind CSS v4**: Utility-first CSS framework with custom design tokens
- **Vite**: Fast build tool and development server

### UI & Components
- **shadcn/ui**: Pre-built accessible React components
- **Lucide React**: Modern icon library
- **Recharts**: Chart and visualization library
- **Motion/React**: Animation library for smooth interactions
- **Sonner**: Toast notification system

### State Management
- **Redux Toolkit + Redux Saga**: Canonical container state via the
  `containers/<Feature>/` 6-file module pattern (`constants`, `actions`,
  `reducer`, `selectors`, `saga`, `index`) injected at runtime through
  [`redux-injectors`](https://github.com/react-boilerplate/redux-injectors).
- **Root slice (`src/root/`)**: Global auth, dialog, toast, loading, and
  network status. Sagas dispatch `showRootDialog` / `showRootToast` from
  any feature module via [`src/root/actions`](../src/root/actions.ts).
- **React Context (legacy)**: `AuthContext`, `ErrorContext`, and
  `NetworkContext` remain wired during the migration. `AuthBridge`
  (`src/root/AuthBridge.tsx`) mirrors `AuthContext` state into the root
  Redux slice so new containers can use selectors today.
- **Local component state**: Reserved for purely-UI concerns (open/close
  flags, form drafts before submission).
- **Local Storage**: `SessionService` (`src/utilities/SessionService.ts`)
  owns auth tokens and warehouse context.

### Development Tools
- **ESLint**: Code quality and consistency
- **Prettier**: Code formatting
- **TypeScript Compiler**: Type checking and compilation

---

## 🏛️ Application Architecture

### Architectural Pattern

The warehouse app now follows the **a2zpos-web-reactjs Redux + Saga
architecture** layered on top of a Vite + TypeScript build. The structure
mirrors the `a2zpos` source-of-truth project so engineers can navigate either
codebase with the same mental model.

```
┌──────────────────────────────────────────────────────────────┐
│                    src/main.tsx                              │
│         renders <RootProviders><App /></RootProviders>       │
└─────────────────────────┬────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
┌───────▼───────┐ ┌───────▼───────┐ ┌───────▼───────┐
│  root/        │ │ configuration/│ │ containers/   │
│  (global slice│ │ store, network│ │ feature 6-file│
│  + overlays)  │ │ FetchService) │ │ Redux modules │
└───────────────┘ └───────────────┘ └───────┬───────┘
                                            │
                          ┌─────────────────┼─────────────────┐
                          │                 │                 │
                 ┌────────▼─────────┐ ┌─────▼──────┐ ┌────────▼────────┐
                 │ components/pages │ │ components/│ │ utilities/      │
                 │ presentational   │ │ flows      │ │ SessionService, │
                 │ feature pages    │ │ modals     │ │ helpers         │
                 └──────────────────┘ └────────────┘ └─────────────────┘
```

### Core Layers

#### 1. Root Layer (`/src/root/`)
- `index.tsx` exports `RootProviders`, which wires the Redux Provider,
  registers `FetchInterceptor` hooks (`configuration/network/bootstrap`),
  and renders the global `Loader`, `RootDialog`, and `CustomToast`.
- `reducer.ts` owns `rootDialogDTO`, `rootToastDTO`, `authDTO`, `isLoading`,
  `pendingFetches`, and `isOnline`.
- `saga.ts` handles `apiLogin`, `apiLogout`, and `sessionExpired`.
- `AuthBridge.tsx` syncs legacy `AuthContext` into the root slice during
  the incremental migration.

#### 2. Configuration Layer (`/src/configuration/`)
- `store/index.ts` — `configureStore` + `createInjectorsEnhancer` for
  dynamic feature reducer/saga registration.
- `network/Constants.ts` — base URL, timeouts, public endpoints, env flags.
- `network/path.ts` — domain-grouped API path catalogue (`AUTH`, `ORDERS`,
  `INVENTORY`, `HRMS`, `DASHBOARD`, `ADMIN`, `WAREHOUSES`, `SUPPLIERS`).
- `network/FetchService.ts` — `apiFetch` (auth header, warehouse header,
  timeout via AbortController, interceptor lifecycle).
- `network/FetchInterceptor.ts` — pluggable hooks for request lifecycle.
- `network/bootstrap.ts` — translates HTTP 401 → `sessionExpired`,
  403 → `permissionDenied`, and connection errors → root dialog.

#### 3. Container Layer (`/src/containers/`)
Each wired feature has a 6-file module:

```
containers/<Feature>/
  constants.ts   # pageName + ActionTypes from keyMirror
  reducer.ts     # createFeatureReducer({ classDTO, responseDTO })
  actions.ts     # updateClassDTO / updateResponseDTO / resetData / api*
  selectors.ts   # getClassDTO() / getResponseDTO()
  saga.ts        # takeLatest + apiFetch + loadingInterceptor
  index.tsx      # injectReducer + injectSaga + render presentational page
```

Helpers: [`utilities/createFeatureReducer`](../src/utilities/createFeatureReducer.ts),
[`utilities/createScaffoldContainer`](../src/utilities/createScaffoldContainer.tsx),
[`utilities/createContainer`](../src/utilities/createContainer.tsx) for the
full `compose` boilerplate.

#### 4. Presentational Layer (`/src/components/pages/` + `/src/components/`)
- **Pages**: Renderers that receive props from their container. May still
  hold local UI state (form drafts, open/close flags). Long-term these
  should accept all data via props; the migration to that model is
  ongoing.
- **Shared overlays** (`components/Shared/Loader`, `RootDialog`,
  `CustomToast`): Redux-driven global UI.
- **shadcn/ui** (`components/ui/`): unchanged presentational primitives.
- **Flows** (`components/flows/`): modal/step flows that dispatch saga
  `api*` actions on their parent container.

#### 5. Utilities Layer (`/src/utilities/`)
- `SessionService` — unified token + warehouse session storage.
- `LoadingInterceptor` — saga wrapper that toggles the global loader.
- `CommonValidators`, `CommonConstants` — shared runtime helpers.
- `keyMirror` — typed key mirror for `ActionTypes`.
- `withSuspense`, `withRouter` — HOCs used by `createContainer`.

#### 6. Routing Layer (`/src/routes/`)
- `constants.ts` — canonical `PageType` and `UserRole` types. `App.tsx`
  re-exports both for backward compatibility with existing imports.
- `index.tsx` — currently a thin re-export; will own the active page
  switch when `App.tsx` is fully decomposed.

---

## 🧩 Component Architecture

### Component Hierarchy

```
App
├── Sidebar
│   ├── Logo Component
│   ├── Navigation Items
│   └── User Profile Section
├── TopNavBar
│   ├── Breadcrumb Navigation
│   ├── Quick Actions Button
│   └── User Profile Dropdown
├── Page Components
│   ├── DashboardPage
│   │   ├── WelcomeCard
│   │   ├── TodaysWorkload
│   │   ├── CriticalAlerts
│   │   └── PerformanceAnalytics
│   ├── HardwareOrdersPage
│   ├── PicklistsPage
│   ├── InventoryPage
│   ├── DevicesPage
│   ├── DispatchPage
│   ├── MerchantUploadsPage
│   ├── ReportsPage
│   ├── AuditLogsPage
│   └── SettingsPage
└── QuickActions (Modal)
    ├── Command Input
    ├── Search Results
    └── Action Categories
```

### Component Design Principles

#### 1. Single Responsibility
- Each component has one clear purpose
- Separation of UI logic from business logic
- Minimal component coupling

#### 2. Composition Over Inheritance
- Use React composition patterns
- Reusable component building blocks
- Flexible prop interfaces

#### 3. Accessibility First
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatibility
- Focus management

#### 4. Performance Optimization
- Lazy loading for large components
- Memoization for expensive calculations
- Efficient re-rendering strategies

---

## 🔄 State Management

### State Architecture Strategy

The application uses Redux Toolkit and Redux Saga with runtime
`redux-injectors` for code-split feature modules, mirroring the a2zpos
architecture. State is organised in three tiers:

#### 1. Root slice — `src/root/`
Cross-cutting concerns shared by every feature: auth, dialog, toast,
loader, network status. Any saga can dispatch `showRootDialog`,
`showRootToast`, or `sessionExpired` without coupling to a specific
feature reducer.

```typescript
import { showRootDialog, sessionExpired } from "src/root/actions";
import { ROOT_DIALOG_TYPE } from "src/root/constants";

yield put(showRootDialog({ type: ROOT_DIALOG_TYPE.WARNING, message }));
```

#### 2. Feature container modules — `src/containers/<Feature>/`
Every wired feature owns a Redux module with the standard 6-file shape:

```typescript
// containers/Inventory/saga.ts (excerpt)
function* apiGetItems(action: ApiAction<Record<string, unknown>>): SagaIterator {
  yield put(updateClassDTO({ isLoading: true, errorMessage: null }));
  const response: Response = yield call(apiFetch, INVENTORY.LIST, { method: "GET" });
  if (!response.ok) {
    yield put(showRootDialog({ type: ROOT_DIALOG_TYPE.WARNING, message }));
    return;
  }
  const json = yield call([response, "json"]);
  yield put(updateResponseDTO({ items: json.data, total: json.total }));
}
```

Container components mount the reducer + saga via `useInjectReducer` /
`useInjectSaga` (or the `createScaffoldContainer` / `createContainer`
helpers in `src/utilities/`).

#### 3. Local component state
Reserved for UI-only concerns (e.g. open/close flags, draft form input
before submission). Persistent or shared state must live in Redux.

### Migration seams
- `AuthBridge` mirrors the legacy `AuthContext` into the root slice so
  containers can read `authDTO` today; pages still call `useAuth()` until
  they migrate.
- `tokenService` (`src/services/api`) and `tokenManager`
  (`src/api/client/interceptors`) are thin facades over `SessionService`.
- `FetchInterceptor` lets sagas opt into uniform 401/403/connection
  handling without touching individual `apiFetch` call sites.

### State Categories

#### UI State
- Modal visibility
- Form input values  
- Loading states
- Error states

#### Application State
- Current active page
- User preferences
- Navigation state
- Global settings

#### Server State (Future)
- API data caching
- Real-time updates
- Synchronization status
- Error handling

---

## 📡 Data Flow & Communication

### Current Data Flow Pattern

```
┌─────────────┐    Props    ┌─────────────┐
│   App.tsx   │ ──────────▶ │   Sidebar   │
│             │             │             │
│ currentPage │◀──────────── │ onPageChange│
└─────────────┘  Callbacks  └─────────────┘
```

### Communication Patterns

#### 1. Parent-to-Child (Props)
```typescript
// App.tsx passing props to child components
<Sidebar 
  currentPage={currentPage} 
  onPageChange={setCurrentPage} 
/>
```

#### 2. Child-to-Parent (Callbacks)
```typescript
// Child component calling parent callback
const handleNavigation = (page: string) => {
  onPageChange(page);
};
```

#### 3. Sibling Communication (Lift State Up)
```typescript
// State lifted to common parent (App.tsx)
const [quickActionsOpen, setQuickActionsOpen] = useState(false);
```

### Future API Integration

#### RESTful API Pattern
```typescript
// Future API integration structure
interface APIResponse<T> {
  data: T;
  status: 'success' | 'error';
  message?: string;
}

// Service layer for API calls
class WarehouseAPI {
  static async getOrders(): Promise<Order[]> { }
  static async updateInventory(data: InventoryUpdate): Promise<void> { }
}
```

#### Real-time Updates
```typescript
// WebSocket integration for live updates
useEffect(() => {
  const ws = new WebSocket('ws://api/warehouse-updates');
  ws.onmessage = (event) => {
    // Handle real-time updates
  };
}, []);
```

---

## 📦 Module Organization

### Directory Structure Philosophy

```
/src
├── /components          # Reusable components
│   ├── /ui             # shadcn/ui components
│   ├── /pages          # Page-level components  
│   └── /figma          # Design system assets
├── /styles             # Global styling
├── /docs               # Module documentation
├── /types              # TypeScript definitions
└── /utils              # Utility functions
```

### Module Boundaries

Each page module (`/components/pages/`) is designed as a **self-contained unit**:

#### 1. Page Responsibility
- **Data Management**: Fetch and manage page-specific data
- **User Interactions**: Handle all user actions within the module
- **State Management**: Maintain page-level state
- **Error Handling**: Graceful error states and recovery

#### 2. Module Independence
- **No Cross-Dependencies**: Modules don't directly depend on each other
- **Shared Components**: Use common UI components for consistency
- **API Abstraction**: Shared API layer for backend communication

#### 3. Module Structure Pattern
```typescript
// Example: HardwareOrdersPage.tsx
export function HardwareOrdersPage() {
  // 1. State management
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  
  // 2. Data fetching
  useEffect(() => {
    fetchOrders();
  }, []);
  
  // 3. Event handlers
  const handleOrderUpdate = (order: Order) => { };
  
  // 4. Render UI
  return (
    <div className="page-container">
      {/* Page content */}
    </div>
  );
}
```

---

## 🎨 Design System Integration

### Design Token Architecture

#### 1. CSS Custom Properties (`/styles/globals.css`)
```css
:root {
  /* Core Design Tokens */
  --font-size: 14px;
  --radius: 0.625rem;
  --font-weight-medium: 500;
  --font-weight-normal: 400;
  
  /* Color System */
  --primary: #030213;
  --background: #ffffff;
  /* ... additional tokens */
}
```

#### 2. Tailwind Integration
```css
@theme inline {
  --color-primary: var(--primary);
  --radius-lg: var(--radius);
  /* Token mapping for Tailwind */
}
```

### Component Theming Strategy

#### 1. Consistent Base Styles
- Typography hierarchy with semantic meaning
- Standardized spacing and sizing
- Color system with semantic naming

#### 2. Custom Gradient System
```css
/* Primary gradient: #568EF5 → #4B36BF */
.gradient-primary {
  background: linear-gradient(135deg, #568EF5 0%, #4B36BF 100%);
}
```

#### 3. Component Variants
- Primary, secondary, and tertiary button styles
- Status indicators with semantic colors
- Interactive states (hover, active, focus, disabled)

---

## 🔐 Security Architecture

### Current Security Measures

#### 1. Client-Side Security
- **Type Safety**: TypeScript prevents runtime errors
- **Input Validation**: Form validation and sanitization
- **XSS Prevention**: React's built-in XSS protection
- **Secure Routing**: Client-side route protection

#### 2. Planned Security Features

#### Role-Based Access Control (RBAC)
```typescript
// User role definitions
enum UserRole {
  FULFILLMENT_STAFF = 'fulfillment_staff',
  WAREHOUSE_MANAGER = 'warehouse_manager',
  SUPER_ADMIN = 'super_admin'
}

// Permission system
interface Permission {
  module: string;
  actions: ('create' | 'read' | 'update' | 'delete')[];
}

// Role-based component rendering
const ProtectedComponent = ({ requiredRole, children }) => {
  const userRole = useUserRole();
  return hasPermission(userRole, requiredRole) ? children : null;
};
```

#### API Security
- **Authentication**: JWT token-based authentication
- **Authorization**: Role-based endpoint access
- **Rate Limiting**: API request throttling
- **Data Validation**: Server-side input validation

#### Data Protection
- **Sensitive Data**: No PII collection in client-side storage
- **Encryption**: HTTPS-only communication
- **Session Management**: Secure session handling
- **Audit Logging**: All user actions tracked

---

## ⚡ Performance Considerations

### Current Optimizations

#### 1. Bundle Optimization
- **Tree Shaking**: Unused code elimination
- **Code Splitting**: Route-based lazy loading (planned)
- **Asset Optimization**: Efficient image and SVG handling

#### 2. Component Performance
```typescript
// Memo for expensive computations
const expensiveCalculation = useMemo(() => {
  return calculateMetrics(data);
}, [data]);

// Callback memoization
const handleClick = useCallback((id: string) => {
  onItemClick(id);
}, [onItemClick]);
```

#### 3. Rendering Optimization
- **Virtual Scrolling**: For large data lists (planned)
- **Pagination**: Large dataset handling
- **Debounced Search**: Efficient search implementations
- **Optimistic Updates**: Immediate UI feedback

### Performance Monitoring

#### Key Metrics
- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **First Input Delay (FID)**: < 100ms

#### Monitoring Strategy
- **Core Web Vitals**: Regular performance auditing
- **Bundle Analysis**: Monitor bundle size growth
- **User Experience**: Real user monitoring (planned)

---

## 📈 Scalability Patterns

### Current Scalability Approach

#### 1. Modular Architecture
- **Horizontal Scaling**: Easy to add new modules
- **Component Reusability**: Shared UI components across modules
- **Clear Boundaries**: Module isolation prevents coupling

#### 2. State Management Evolution
```typescript
// Current: Simple prop passing
// Future: Context API for complex state
const WarehouseContext = createContext<WarehouseState>();

// Advanced: External state management
import { create } from 'zustand';
const useWarehouseStore = create<WarehouseState>(() => ({}));
```

### Future Scalability Considerations

#### 1. Micro-Frontend Architecture (Long-term)
```typescript
// Module federation for large teams
const ModuleFederationConfig = {
  name: 'warehouse-dashboard',
  remotes: {
    inventory: 'inventory@/modules/inventory.js',
    orders: 'orders@/modules/orders.js'
  }
};
```

#### 2. Progressive Web App (PWA)
- **Service Workers**: Offline functionality
- **Caching Strategies**: Performance optimization
- **Push Notifications**: Real-time updates

#### 3. Advanced Data Management
- **GraphQL**: Efficient data fetching
- **Real-time Subscriptions**: Live updates
- **Optimistic Updates**: Immediate user feedback

---

## 🛠️ Development Guidelines

### Code Organization Principles

#### 1. File Naming Conventions
```
PascalCase: Components (e.g., DashboardPage.tsx)
camelCase: Utilities and hooks (e.g., useWarehouseData.ts)
kebab-case: CSS files and assets (e.g., warehouse-styles.css)
UPPER_CASE: Constants (e.g., API_ENDPOINTS.ts)
```

#### 2. Component Structure
```typescript
// Standard component structure
import { useState, useEffect } from 'react';
import { Button } from './ui/button';

interface ComponentProps {
  // Props interface
}

export function ComponentName({ prop }: ComponentProps) {
  // 1. State hooks
  const [state, setState] = useState();
  
  // 2. Effect hooks  
  useEffect(() => {}, []);
  
  // 3. Event handlers
  const handleEvent = () => {};
  
  // 4. Render
  return <div>{/* JSX */}</div>;
}
```

#### 3. Import Organization
```typescript
// 1. React and hooks
import { useState, useEffect } from 'react';

// 2. Third-party libraries
import { Button } from './ui/button';

// 3. Internal components
import { CustomComponent } from './components/CustomComponent';

// 4. Types and utilities
import { ComponentProps } from './types';
```

### Testing Strategy (Planned)

#### 1. Unit Testing
- **Component Testing**: React Testing Library
- **Utility Testing**: Jest for pure functions
- **Coverage Goals**: 80%+ test coverage

#### 2. Integration Testing
- **User Flow Testing**: End-to-end critical paths
- **API Integration**: Mock API responses
- **Cross-browser Testing**: Chrome, Firefox, Safari

#### 3. Performance Testing
- **Bundle Size**: Monitor and alert on size increases
- **Core Web Vitals**: Automated performance testing
- **Memory Leaks**: Component cleanup verification

---

## 🔮 Future Architecture Evolution

### Phase 1: Enhanced Features (Current)
- ✅ Basic CRUD operations
- ✅ Real-time dashboard
- ✅ Role-based UI rendering
- 🔄 API integration layer
- 🔄 Advanced filtering and search

### Phase 2: Advanced Capabilities
- 📋 Offline functionality (PWA)
- 📋 Real-time WebSocket integration
- 📋 Advanced analytics and reporting
- 📋 Mobile-responsive optimization
- 📋 Advanced RBAC implementation

### Phase 3: Enterprise Scale
- 📋 Micro-frontend architecture
- 📋 Multi-tenant support
- 📋 Advanced monitoring and observability
- 📋 Automated testing pipeline
- 📋 Performance optimization

---

## 📚 Related Documentation

- **[Guidelines.md](./Guidelines.md)**: Design system and development guidelines
- **[PRD.md](./PRD.md)**: Product requirements and specifications
- **[BRD.md](./BRD.md)**: Business requirements documentation
- **[Sitemap.md](./sitemap.md)**: Application structure and user flows
- **[/docs/](./docs/)**: Individual module specifications

---

**Last Updated**: January 2025  
**Architecture Version**: 1.0  
**Maintained By**: Development Team

---

This architecture document serves as the foundation for the A2Z POS Warehouse Management System. It should be updated as the system evolves and new architectural decisions are made.