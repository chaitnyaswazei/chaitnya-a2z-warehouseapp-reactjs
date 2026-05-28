import React, { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { Button } from "./components/ui/button";
import { Sidebar } from "./components/Sidebar";
import { TopNavBar } from "./components/TopNavBar";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Notification } from "./components/constants/notificationData";
import { LoginPage } from "./components/pages/LoginPage";
import { checkHRMSAccess, BYPASS_GEOFENCE_FOR_TESTING } from "./utils/geofencing";
import { initializeTheme } from "./utils/theme";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./components/ui/alert-dialog";

// Error, Network, and Auth providers for global state management
import { ErrorProvider } from "./contexts/ErrorContext";
import { NetworkProvider } from "./contexts/NetworkContext";
import { AuthProvider } from "./contexts/AuthContext";
import AuthBridge from "./root/AuthBridge";

// Lazy load pages to improve initial bundle size and loading performance
const DashboardPage = lazy(() => import("./containers/Dashboard"));
const OrderManagementPage = lazy(() => import("./containers/OrderManagement"));
const OrderDetailsPage = lazy(() => import("./containers/OrderDetails"));
const InventoryPage = lazy(() => import("./containers/Inventory"));
const ReportsPage = lazy(() => import("./containers/Reports"));
const SLACompliancePage = lazy(() => import("./containers/SLACompliance"));
const SettingsPage = lazy(() => import("./containers/Settings"));
const UserManagementPage = lazy(() => import("./containers/UserManagement"));
const HRMSPage = lazy(() => import("./containers/HRMS"));
const OrderWorkflowDetailPage = lazy(() => import("./components/pages/OrderWorkflowDetailPage").then(m => ({ default: m.OrderWorkflowDetailPage })));
const ManagerWorkflowDetailPage = lazy(() => import("./components/pages/ManagerWorkflowDetailPage").then(m => ({ default: m.ManagerWorkflowDetailPage })));
const AdminWorkflowDetailPage = lazy(() => import("./components/pages/AdminWorkflowDetailPage").then(m => ({ default: m.AdminWorkflowDetailPage })));
const ManagerDashboardPage = lazy(() => import("./containers/ManagerDashboard"));
const AdminDashboardPage = lazy(() => import("./containers/AdminDashboard"));
const QualityScoreDetailPage = lazy(() => import("./components/pages/QualityScoreDetailPage").then(m => ({ default: m.QualityScoreDetailPage })));
const SLAPerformanceDetailPage = lazy(() => import("./components/pages/SLAPerformanceDetailPage").then(m => ({ default: m.SLAPerformanceDetailPage })));
const ProductivityDetailPage = lazy(() => import("./components/pages/ProductivityDetailPage").then(m => ({ default: m.ProductivityDetailPage })));
const CancellationProcessPage = lazy(() => import("./components/pages/CancellationProcessPage").then(m => ({ default: m.CancellationProcessPage })));
const ReturnInspectionPage = lazy(() => import("./components/pages/ReturnInspectionPage").then(m => ({ default: m.ReturnInspectionPage })));
const ReturnHandlingPage = lazy(() => import("./components/pages/ReturnHandlingPage").then(m => ({ default: m.ReturnHandlingPage })));
const TeamEfficiencyDetailPage = lazy(() => import("./components/pages/TeamEfficiencyDetailPage").then(m => ({ default: m.TeamEfficiencyDetailPage })));
const OpenIssuesDetailPage = lazy(() => import("./components/pages/OpenIssuesDetailPage").then(m => ({ default: m.OpenIssuesDetailPage })));
const ProcessingRateDetailPage = lazy(() => import("./components/pages/ProcessingRateDetailPage").then(m => ({ default: m.ProcessingRateDetailPage })));
const DailyOperationsDetailPage = lazy(() => import("./components/pages/DailyOperationsDetailPage").then(m => ({ default: m.DailyOperationsDetailPage })));
const PreShippingCancellationWorkflowPage = lazy(() => import("./components/pages/PreShippingCancellationWorkflowPage").then(m => ({ default: m.PreShippingCancellationWorkflowPage })));
const CancelOrderManagementPage = lazy(() => import("./components/pages/CancelOrderManagementPage").then(m => ({ default: m.CancelOrderManagementPage })));
const UnifiedCancellationWorkflowPage = lazy(() => import("./components/pages/UnifiedCancellationWorkflowPage").then(m => ({ default: m.UnifiedCancellationWorkflowPage })));
const OrderCancellationPage = lazy(() => import("./components/pages/OrderCancellationPage").then(m => ({ default: m.OrderCancellationPage })));
const StaffUtilizationDetailPage = lazy(() => import("./components/pages/StaffUtilizationDetailPage").then(m => ({ default: m.StaffUtilizationDetailPage })));
const OrderFulfillmentDetailPage = lazy(() => import("./components/pages/OrderFulfillmentDetailPage").then(m => ({ default: m.OrderFulfillmentDetailPage })));
const MerchantReturnPage = lazy(() => import("./components/pages/MerchantReturnPage").then(m => ({ default: m.MerchantReturnPage })));
const CreateOrderPage = lazy(() => import("./components/pages/CreateOrderPage").then(m => ({ default: m.CreateOrderPage })));
const FilteredOrdersPage = lazy(() => import("./components/pages/FilteredOrdersPage").then(m => ({ default: m.FilteredOrdersPage })));
const ReceiveInventoryPage = lazy(() => import("./components/pages/ReceiveInventoryPage").then(m => ({ default: m.ReceiveInventoryPage })));
const SupportFlow = lazy(() => import("./components/flows/support/SupportFlow").then(m => ({ default: m.SupportFlow })));
const CreateSchedulePage = lazy(() => import("./components/pages/CreateSchedulePage").then(m => ({ default: m.CreateSchedulePage })));
const CreateCancelOrderPage = lazy(() => import("./components/pages/CreateCancelOrderPage").then(m => ({ default: m.CreateCancelOrderPage })));
const GetHelpPage = lazy(() => import("./components/pages/GetHelpPage").then(m => ({ default: m.GetHelpPage })));
const SupplierManagementPage = lazy(() => import("./containers/SupplierManagement"));


// Canonical definitions live in `src/routes/constants` so containers can
// import them without depending on `App.tsx`. Re-exported here so existing
// `import { UserRole } from "../../App"` paths keep working during the
// migration to per-feature container modules.
export type { PageType, UserRole } from "./routes/constants";
import type { PageType, UserRole } from "./routes/constants";

interface ReturnOrderNavigation {
  id: string;
  merchantName: string;
  status: string;
  returnReason?: string;
}

interface CancellationOrderNavigation {
  id: string;
  merchantName: string;
  status: string;
  cancellationReason?: string;
}

interface NavigationHandlers {
  onNavigateToWorkflow: (orderId: string) => void;
  onNavigateToManagerWorkflow: (orderId: string) => void;
  onNavigateToAdminWorkflow: (orderId: string) => void;
  onNavigateToCancellationProcess: (orderId: string) => void;
  onNavigateToPreShippingCancellation: (orderId: string) => void;
  onNavigateToPreShippingCancellationWorkflow: (orderId: string) => void;
  onNavigateToPostShippingCancellation: (orderId: string) => void;
  onNavigateToPostPickingCancellation: (orderId: string) => void;
  onNavigateToUnifiedCancellationWorkflow: (orderId: string, stage: "before-pick" | "after-pick" | "after-ship") => void;
  onNavigateToCancelManagement: () => void;
  onNavigateToCreateCancelOrder: () => void;
  onNavigateToCreateOrder: () => void;
  onNavigateToReturnInspection: (orderId: string) => void;
  onNavigateToReturnHandling: (returnOrder: ReturnOrderNavigation) => void;
  onNavigateToOrderCancellation: (cancellationOrder: CancellationOrderNavigation) => void;
  onNavigateToMerchantReturn: () => void;
  onNavigateToReceiveInventory: () => void;
  onNavigateToOrderDetails: (orderId: string) => void;
  onNavigateToFilteredOrders: (filterType: string) => void;
  onBack: () => void;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageType>("order-management");
  const [currentRole, setCurrentRole] = useState<UserRole>("fulfillment-staff");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState<string>("");
  const [selectedReturnOrder, setSelectedReturnOrder] = useState<ReturnOrderNavigation | null>(null);
  const [selectedCancellationOrder, setSelectedCancellationOrder] = useState<CancellationOrderNavigation | null>(null);
  const [unifiedCancellationOrderId, setUnifiedCancellationOrderId] = useState<string>("");
  const [unifiedCancellationStage, setUnifiedCancellationStage] = useState<"before-pick" | "after-pick" | "after-ship">("before-pick");
  const [currentFilterType, setCurrentFilterType] = useState<string>("");
  const [cancelledOrders, setCancelledOrders] = useState<Array<{
    originalOrderId: string;
    newOrderId: string;
    cancelReason: string;
    cancelledAt: string;
  }>>([]);

  // Geofencing state for HRMS access control
  const [isCheckingLocation, setIsCheckingLocation] = useState(false);
  const [geofenceError, setGeofenceError] = useState<string | null>(null);

  // Order cancellation handler
  const handleOrderCancellation = useCallback((orderId: string, cancelReason: string) => {
    console.log(`Cancelling order ${orderId} with reason: ${cancelReason}`);
    
    // Transform order ID from ORD-XXX to CNL-XXX
    const orderNumber = orderId.split('-').slice(1).join('-'); // Get "2025-001" from "ORD-2025-001"
    const newOrderId = `CNL-${orderNumber}`;
    
    // Create cancellation record
    const cancellationRecord = {
      originalOrderId: orderId,
      newOrderId: newOrderId,
      cancelReason: cancelReason,
      cancelledAt: new Date().toISOString()
    };
    
    // Add to cancelled orders list
    setCancelledOrders(prev => [...prev, cancellationRecord]);
    
    console.log(`Order ${orderId} transformed to ${newOrderId} and marked as cancelled`);
  }, []);

  // Navigation handlers with proper typing and role-based access control
  const navigationHandlers: NavigationHandlers = {
    onNavigateToWorkflow: (orderId: string) => {
      console.log(`Navigating to workflow for order: ${orderId}`);
      // Only fulfillment staff can access order workflow details
      if (currentRole === "fulfillment-staff") {
        setCurrentPage("order-workflow-detail");
      } else {
        console.warn("Access Denied: Order workflow details are only accessible to fulfillment staff.");
      }
    },
    onNavigateToManagerWorkflow: (orderId: string) => {
      console.log(`Navigating to manager workflow for order: ${orderId}`);
      // Only managers can access manager workflow (admins use admin workflow)
      if (currentRole === "warehouse-manager") {
        setCurrentPage("manager-workflow-detail");
      } else if (currentRole === "super-admin") {
        // Admins should use admin workflow instead
        setCurrentPage("admin-workflow-detail");
      } else {
        console.warn("Access Denied: Manager workflow details require manager privileges.");
      }
    },
    onNavigateToAdminWorkflow: (orderId: string) => {
      console.log(`Navigating to admin workflow for order: ${orderId}`);
      // Only admins can access admin workflow
      if (currentRole === "super-admin") {
        setCurrentPage("admin-workflow-detail");
      } else {
        console.warn("Access Denied: Admin workflow details require administrator privileges.");
      }
    },
    onNavigateToCancellationProcess: (orderId: string) => {
      console.log(`Navigating to cancellation process for order: ${orderId}`);
      // All roles can access cancellation processing
      setCurrentOrderId(orderId);
      setCurrentPage("cancellation-process");
    },
    onNavigateToPreShippingCancellation: (orderId: string) => {
      console.log(`Navigating to pre-shipping cancellation for order: ${orderId}`);
      setCurrentOrderId(orderId);
      setCurrentPage("pre-shipping-cancellation");
    },
    onNavigateToPreShippingCancellationWorkflow: (orderId: string) => {
      console.log(`Navigating to pre-shipping cancellation workflow for order: ${orderId}`);
      // All roles can access pre-shipping cancellation workflow
      setCurrentOrderId(orderId);
      setCurrentPage("pre-shipping-cancellation-workflow");
    },
    onNavigateToPostShippingCancellation: (orderId: string) => {
      console.log(`Navigating to post-shipping cancellation for order: ${orderId}`);
      setCurrentOrderId(orderId);
      setCurrentPage("post-shipping-cancellation");
    },
    onNavigateToPostPickingCancellation: (orderId: string) => {
      console.log(`Navigating to post-picking cancellation for order: ${orderId}`);
      setCurrentOrderId(orderId);
      setCurrentPage("cancellation-process");
    },
    onNavigateToCancelManagement: () => {
      console.log("Navigating to cancel order management");
      setCurrentPage("cancel-management");
    },
    onNavigateToCreateCancelOrder: () => {
      console.log("Navigating to create cancel order");
      setCurrentPage("create-cancel-order");
    },
    onNavigateToUnifiedCancellationWorkflow: (orderId: string, stage: "before-pick" | "after-pick" | "after-ship") => {
      console.log(`Navigating to unified cancellation workflow for order: ${orderId}, stage: ${stage}`);
      setUnifiedCancellationOrderId(orderId);
      setUnifiedCancellationStage(stage);
      setCurrentPage("unified-cancellation-workflow");
    },
    onNavigateToReturnInspection: (orderId: string) => {
      console.log(`Navigating to return inspection for order: ${orderId}`);
      // All roles can access return inspection
      setCurrentOrderId(orderId);
      setCurrentPage("return-inspection");
    },
    onNavigateToReturnHandling: (returnOrder: ReturnOrderNavigation) => {
      console.log(`Navigating to return handling for order: ${returnOrder?.id}`);
      // All roles can access return handling
      setSelectedReturnOrder(returnOrder);
      setCurrentPage("return-handling");
    },
    onNavigateToOrderCancellation: (cancellationOrder: CancellationOrderNavigation) => {
      console.log(`Navigating to order cancellation for order: ${cancellationOrder?.id}`);
      // All roles can access order cancellation
      setSelectedCancellationOrder(cancellationOrder);
      setCurrentPage("order-cancellation");
    },
    onNavigateToMerchantReturn: () => {
      console.log('Navigating to merchant return page');
      // All roles can access merchant returns
      setCurrentPage("merchant-return");
    },
    onNavigateToCreateOrder: () => {
      console.log('Navigating to create order page');
      // All roles can access create order
      setCurrentPage("create-order");
    },
    onNavigateToReceiveInventory: () => {
      console.log('Navigating to receive inventory page');
      // All roles can access inventory receiving
      setCurrentPage("receive-inventory");
    },
    onNavigateToFilteredOrders: (filterType: string) => {
      console.log(`Navigating to filtered orders with filter: ${filterType}`);
      // All roles can access filtered orders
      setCurrentFilterType(filterType);
      setCurrentPage("filtered-orders");
    },
    onNavigateToOrderDetails: (orderId: string) => {
      console.log(`Navigating to order details for order: ${orderId}`);
      if (currentRole === "warehouse-manager" || currentRole === "super-admin") {
        setCurrentOrderId(orderId);
        setCurrentPage("order-details");
      } else {
        console.warn("Full-screen order details accessible to managers and admins only.");
      }
    },
    onBack: () => {
      // Route back to appropriate page based on role and current page
      if (currentPage === "quality-score-detail" || currentPage === "sla-performance-detail" || currentPage === "productivity-detail" || currentPage === "team-efficiency-detail" || currentPage === "open-issues-detail" || currentPage === "processing-rate-detail" || currentPage === "daily-operations-detail" || currentPage === "staff-utilization-detail" || currentPage === "order-fulfillment-detail") {
        // Return to role-appropriate dashboard from detail pages
        if (currentRole === "fulfillment-staff") {
          setCurrentPage("order-management");
        } else if (currentRole === "warehouse-manager") {
          setCurrentPage("manager-dashboard");
        } else {
          setCurrentPage("admin-dashboard");
        }
      } else if (currentPage === "receive-inventory") {
        // Return to inventory from receive inventory page
        setCurrentPage("inventory");
      } else if (currentPage === "cancellation-process" || currentPage === "pre-shipping-cancellation" || currentPage === "pre-shipping-cancellation-workflow" || currentPage === "post-shipping-cancellation" || currentPage === "order-cancellation" || currentPage === "create-cancel-order" || currentPage === "return-inspection" || currentPage === "return-handling" || currentPage === "merchant-return" || currentPage === "create-order" || currentPage === "filtered-orders" || currentPage === "order-details") {
        // Return to order management from cancellation processing, return inspection, merchant returns, create order, or filtered orders
        setCurrentPage("order-management");
      } else if (currentRole === "fulfillment-staff") {
        setCurrentPage("order-management");
      } else if (currentRole === "warehouse-manager") {
        setCurrentPage("manager-dashboard");
      } else if (currentRole === "super-admin") {
        setCurrentPage("admin-dashboard");
      } else {
        setCurrentPage("order-management");
      }
    }
  };

  // Notification handlers with better error handling and role-based routing
  const handleNotificationClick = (notification: Notification) => {
    try {
      console.log('Notification action triggered:', notification);
      
      // Handle different types of notification actions
      if (notification.actionRequired && notification.actionId) {
        switch (notification.actionId) {
          case 'system-alert-001':
            console.log('Opening system health dashboard');
            setCurrentPage('reports');
            break;
          case 'hardware-order-156':
          case 'merchant-onboarding-001':
            console.log('Processing order notification');
            // Route based on role since Order Management is now staff-only
            if (currentRole === 'fulfillment-staff') {
              setCurrentPage('order-management');
            } else if (currentRole === 'warehouse-manager') {
              setCurrentPage('manager-dashboard');
            } else if (currentRole === 'super-admin') {
              setCurrentPage('admin-dashboard');
            }
            break;
          case 'inventory-reorder-001':
            console.log('Opening inventory management');
            setCurrentPage('inventory');
            break;
          case 'device-added':
            console.log('Device added successfully');
            break;
          default:
            console.log('No specific action handler for:', notification.actionId);
        }
      } else {
        console.log('Notification viewed - marked as read');
      }
    } catch (error) {
      console.error('Error handling notification click:', error);
    }
  };

  const handleOpenNotificationFlow = () => {
    console.log('Opening full notification view');
    // Could navigate to a dedicated notifications page
  };

  // Handle successful login
  const handleLoginSuccess = (role: UserRole) => {
    console.log('User logged in with role:', role);
    
    // Set user authentication and role
    setIsAuthenticated(true);
    setCurrentRole(role);
    
    // Set appropriate default page based on role
    if (role === "fulfillment-staff") {
      setCurrentPage("order-management");
    } else if (role === "warehouse-manager") {
      setCurrentPage("manager-dashboard");
    } else if (role === "super-admin") {
      setCurrentPage("admin-dashboard");
    }
  };

  // Handle user logout
  const handleLogout = () => {
    console.log('User logging out...');

    // Reset application state
    setIsAuthenticated(false);
    setCurrentRole("fulfillment-staff");
    setCurrentPage("order-management");
    setSupportOpen(false);
    setSidebarOpen(false);

    console.log('User logged out successfully');

    // In a real application, you would:
    // - Clear authentication tokens
    // - Clear local storage/session storage
    // - Make API call to invalidate session
  };



  // Initialize theme system on app load
  useEffect(() => {
    initializeTheme();
  }, []);

  // Enhanced responsive breakpoint detection with proper cleanup
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      const newIsMobile = width < 1024;
      setIsMobile(newIsMobile);
    };

    // Initial check
    checkScreenSize();

    // Add event listener with passive option for better performance
    window.addEventListener('resize', checkScreenSize, { passive: true });

    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  // Keyboard shortcuts with better event handling
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Prevent shortcuts when user is typing in input fields
      const target = event.target as HTMLElement;
      const isInputField = target.tagName === 'INPUT' ||
                          target.tagName === 'TEXTAREA' ||
                          target.contentEditable === 'true';

      if (isInputField) return;

      // ESC to close mobile sidebar
      if (event.key === 'Escape' && sidebarOpen && isMobile) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen, isMobile]);

  // Close mobile sidebar when page changes
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);


  // Role-based access control for pages
  const hasPageAccess = (page: PageType, role: UserRole): boolean => {
    const pageAccess: Record<PageType, UserRole[]> = {
      "dashboard": ["warehouse-manager", "super-admin"],
      "order-management": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "filtered-orders": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "inventory": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "receive-inventory": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "reports": ["warehouse-manager", "super-admin"],
      "sla-compliance": ["super-admin"],
      "user-management": ["super-admin"],
      "hrms": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "hrms-schedule": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "hrms-requests": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "hrms-timesheet": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "manager-dashboard": ["warehouse-manager"],
      "admin-dashboard": ["super-admin"],
      "order-workflow-detail": ["fulfillment-staff"],
      "manager-workflow-detail": ["warehouse-manager"],
      "admin-workflow-detail": ["super-admin"],
      "quality-score-detail": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "sla-performance-detail": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "productivity-detail": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "team-efficiency-detail": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "open-issues-detail": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "processing-rate-detail": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "daily-operations-detail": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "staff-utilization-detail": ["warehouse-manager", "super-admin"],
      "order-fulfillment-detail": ["super-admin"],
      "cancellation-process": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "pre-shipping-cancellation": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "pre-shipping-cancellation-workflow": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "post-shipping-cancellation": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "order-cancellation": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "unified-cancellation-workflow": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "cancel-management": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "create-cancel-order": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "return-inspection": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "return-handling": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "merchant-return": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "create-order": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "order-details": ["warehouse-manager", "super-admin"],
      "settings": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "get-help": ["fulfillment-staff", "warehouse-manager", "super-admin"],
      "supplier-management": ["super-admin"]
    };

    return pageAccess[page]?.includes(role) || false;
  };

  // Safe page change handler with role-based access control and geofencing for HRMS
  const handlePageChange = async (page: string) => {
    if (isValidPage(page)) {
      const pageType = page as PageType;

      // Check if user has access to this page
      if (!hasPageAccess(pageType, currentRole)) {
        console.warn(`Access Denied: You don't have permission to access ${page.replace('-', ' ')}.`);
        return;
      }

      // Check geofencing for HRMS access (all HRMS-related pages)
      const hrmsPages = ["hrms", "hrms-schedule", "hrms-requests", "hrms-timesheet"];
      if (hrmsPages.includes(pageType)) {
        // Bypass geofencing if debug mode is enabled
        if (BYPASS_GEOFENCE_FOR_TESTING) {
          console.warn("GEOFENCING BYPASSED FOR TESTING - This should be disabled in production");
          setCurrentPage(pageType);
          return;
        }

        // Show loading state while checking location
        setIsCheckingLocation(true);
        setGeofenceError(null);

        try {
          const result = await checkHRMSAccess();
          setIsCheckingLocation(false);

          if (result.allowed) {
            // Access granted - navigate to HRMS
            console.log(result.message);
            setCurrentPage(pageType);
          } else {
            // Access denied - show error message
            console.warn("HRMS Access Denied:", result.message);
            setGeofenceError(result.message);
          }
        } catch (error) {
          setIsCheckingLocation(false);
          const errorMsg = error instanceof Error ? error.message : "An unknown error occurred while checking location.";
          console.error("Geofencing check failed:", errorMsg);
          setGeofenceError(`Unable to verify your location: ${errorMsg}`);
        }
      } else {
        // Non-HRMS pages - navigate normally without geofencing
        setCurrentPage(pageType);
      }
    } else {
      console.warn(`Invalid page: ${page}, redirecting to default page`);
      // Redirect to role-appropriate default page
      if (currentRole === "fulfillment-staff") {
        setCurrentPage("order-management");
      } else if (currentRole === "warehouse-manager") {
        setCurrentPage("manager-dashboard");
      } else {
        setCurrentPage("admin-dashboard");
      }
    }
  };

  // Type guard for valid pages
  const isValidPage = (page: string): page is PageType => {
    const validPages: PageType[] = [
      "dashboard", "order-management", "filtered-orders", "inventory", "receive-inventory", "reports", "sla-compliance",
      "user-management", "hrms", "hrms-schedule", "hrms-requests", "hrms-timesheet", "manager-dashboard", "admin-dashboard",
      "order-workflow-detail", "manager-workflow-detail", "admin-workflow-detail",
      "quality-score-detail", "sla-performance-detail", "productivity-detail", "team-efficiency-detail",
      "open-issues-detail", "processing-rate-detail", "daily-operations-detail", "staff-utilization-detail", "order-fulfillment-detail", "cancellation-process", "pre-shipping-cancellation", "pre-shipping-cancellation-workflow", "post-shipping-cancellation", "order-cancellation", "create-cancel-order", "return-inspection", "return-handling", "merchant-return", "create-order", "order-details", "settings", "get-help", "supplier-management"
    ];
    return validPages.includes(page as PageType);
  };

  // Safe role change handler with proper page redirection
  const handleRoleChange = (role: UserRole) => {
    if (currentRole === role) return; // No change needed
    
    setCurrentRole(role);
    
    // Check if current page is still accessible with new role
    if (!hasPageAccess(currentPage, role)) {
      // Redirect to appropriate default page for the new role
      if (role === "fulfillment-staff") {
        setCurrentPage("order-management");
        console.log("Role changed to Fulfillment Staff - Redirected to Order Management");
      } else if (role === "warehouse-manager") {
        setCurrentPage("manager-dashboard");
        console.log("Role changed to Warehouse Manager - Redirected to Manager Dashboard");
      } else if (role === "super-admin") {
        setCurrentPage("admin-dashboard");
        console.log("Role changed to Warehouse Admin - Redirected to Admin Control Center");
      }
    } else {
      // Page is still accessible, just log role change
      const roleDisplayName = role === "fulfillment-staff" ? "Fulfillment Staff" : 
                             role === "warehouse-manager" ? "Warehouse Manager" : "Warehouse Admin";
      console.log(`Role changed to ${roleDisplayName}`);
      
      // Special handling if admin was on manager dashboard - redirect to admin dashboard
      if (role === "super-admin" && currentPage === "manager-dashboard") {
        setCurrentPage("admin-dashboard");
        console.log("Redirected to Admin Control Center - Manager Dashboard no longer available");
      }
    }
  };

  // Page rendering with error boundaries and role-based access control
  const renderPage = () => {
    try {
      // Double-check access before rendering
      if (!hasPageAccess(currentPage, currentRole)) {
        console.warn(`Access denied for page: ${currentPage} with role: ${currentRole}`);
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <DashboardPage currentRole={currentRole} onNavigate={handlePageChange} />
          </Suspense>
        );
      }

      switch (currentPage) {
        case "dashboard":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <DashboardPage currentRole={currentRole} onNavigate={handlePageChange} />
            </Suspense>
          );
        
        case "order-management":
          // Only render for fulfillment staff
          if (currentRole === "fulfillment-staff") {
            return (
              <Suspense fallback={<LoadingSpinner />}>
                <OrderManagementPage
                  currentRole={currentRole}
                  onNavigateToWorkflow={navigationHandlers.onNavigateToWorkflow}
                  onNavigateToManagerWorkflow={navigationHandlers.onNavigateToManagerWorkflow}
                  onNavigateToAdminWorkflow={navigationHandlers.onNavigateToAdminWorkflow}
                  onNavigateToCancellationProcess={navigationHandlers.onNavigateToCancellationProcess}
                  onNavigateToPreShippingCancellation={navigationHandlers.onNavigateToPreShippingCancellation}
                  onNavigateToPreShippingCancellationWorkflow={navigationHandlers.onNavigateToPreShippingCancellationWorkflow}
                  onNavigateToPostShippingCancellation={navigationHandlers.onNavigateToPostShippingCancellation}
                  onNavigateToPostPickingCancellation={navigationHandlers.onNavigateToPostPickingCancellation}
                  onNavigateToReturnInspection={navigationHandlers.onNavigateToReturnInspection}
                  onNavigateToReturnHandling={navigationHandlers.onNavigateToReturnHandling as any}
                  onNavigateToOrderCancellation={navigationHandlers.onNavigateToOrderCancellation as any}
                  onNavigateToMerchantReturn={navigationHandlers.onNavigateToMerchantReturn}
                  onNavigateToCreateOrder={navigationHandlers.onNavigateToCreateOrder}
                  onNavigateToFilteredOrders={navigationHandlers.onNavigateToFilteredOrders}
                  onNavigateToOrderDetails={navigationHandlers.onNavigateToOrderDetails}
                  onNavigateToCancelManagement={navigationHandlers.onNavigateToCancelManagement}
                  onNavigateToCreateCancelOrder={navigationHandlers.onNavigateToCreateCancelOrder}
                />
              </Suspense>
            );
          } else {
            // Redirect unauthorized users to their appropriate dashboard
            if (currentRole === "warehouse-manager") {
              setCurrentPage("manager-dashboard");
              return (
                <Suspense fallback={<LoadingSpinner />}>
                  <ManagerDashboardPage
                    currentRole={currentRole}
                    onNavigateToOrderDetails={navigationHandlers.onNavigateToOrderDetails}
                  />
                </Suspense>
              );
            } else {
              setCurrentPage("admin-dashboard");
              return (
                <Suspense fallback={<LoadingSpinner />}>
                  <AdminDashboardPage
                    currentRole={currentRole}
                    onNavigateToOrderDetails={navigationHandlers.onNavigateToOrderDetails}
                  />
                </Suspense>
              );
            }
          }

        case "filtered-orders":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <FilteredOrdersPage 
                currentRole={currentRole}
                filterType={currentFilterType}
                onBack={navigationHandlers.onBack}
                onNavigateToWorkflow={navigationHandlers.onNavigateToWorkflow}
                onNavigateToManagerWorkflow={navigationHandlers.onNavigateToManagerWorkflow}
                onNavigateToAdminWorkflow={navigationHandlers.onNavigateToAdminWorkflow}
              />
            </Suspense>
          );
        
        case "inventory":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <InventoryPage 
                currentRole={currentRole} 
                onNavigateToReceiveInventory={navigationHandlers.onNavigateToReceiveInventory}
              />
            </Suspense>
          );
        
        case "receive-inventory":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <ReceiveInventoryPage 
                onBack={navigationHandlers.onBack}
                currentRole={currentRole}
              />
            </Suspense>
          );
        
        case "reports":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <ReportsPage currentRole={currentRole} />
            </Suspense>
          );
        
        case "sla-compliance":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <SLACompliancePage currentRole={currentRole} />
            </Suspense>
          );
        
        case "user-management":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <UserManagementPage currentRole={currentRole} />
            </Suspense>
          );
        
        case "hrms":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <HRMSPage currentRole={currentRole} />
            </Suspense>
          );
        
        case "hrms-schedule":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <HRMSPage currentRole={currentRole} defaultTab="schedule" />
            </Suspense>
          );
        
        case "hrms-requests":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <HRMSPage currentRole={currentRole} defaultTab="requests" />
            </Suspense>
          );
        
        case "hrms-timesheet":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <HRMSPage currentRole={currentRole} defaultTab="timesheet" />
            </Suspense>
          );
        
        case "manager-dashboard":
          // Only render for warehouse managers
          if (currentRole === "warehouse-manager") {
            return (
              <Suspense fallback={<LoadingSpinner />}>
                <ManagerDashboardPage
                  currentRole={currentRole}
                  onNavigateToManagerWorkflow={navigationHandlers.onNavigateToManagerWorkflow}
                  onNavigateToMerchantReturn={navigationHandlers.onNavigateToMerchantReturn}
                  onNavigateToOrderDetails={navigationHandlers.onNavigateToOrderDetails}
                  onNavigateToCreateOrder={navigationHandlers.onNavigateToCreateOrder}
                />
              </Suspense>
            );
          } else {
            // Redirect unauthorized users (including super-admin)
            if (currentRole === "super-admin") {
              setCurrentPage("admin-dashboard");
              return (
                <Suspense fallback={<LoadingSpinner />}>
                  <AdminDashboardPage
                    currentRole={currentRole}
                    onNavigateToOrderDetails={navigationHandlers.onNavigateToOrderDetails}
                  />
                </Suspense>
              );
            } else {
              setCurrentPage("order-management");
              return (
                <Suspense fallback={<LoadingSpinner />}>
                  <OrderManagementPage
                    currentRole={currentRole}
                    onNavigateToWorkflow={navigationHandlers.onNavigateToWorkflow}
                    onNavigateToManagerWorkflow={navigationHandlers.onNavigateToManagerWorkflow}
                    onNavigateToAdminWorkflow={navigationHandlers.onNavigateToAdminWorkflow}
                    onNavigateToCancellationProcess={navigationHandlers.onNavigateToCancellationProcess}
                    onNavigateToPreShippingCancellation={navigationHandlers.onNavigateToPreShippingCancellation}
                    onNavigateToPreShippingCancellationWorkflow={navigationHandlers.onNavigateToPreShippingCancellationWorkflow}
                    onNavigateToPostShippingCancellation={navigationHandlers.onNavigateToPostShippingCancellation}
                    onNavigateToReturnInspection={navigationHandlers.onNavigateToReturnInspection}
                    onNavigateToReturnHandling={navigationHandlers.onNavigateToReturnHandling as any}
                    onNavigateToOrderCancellation={navigationHandlers.onNavigateToOrderCancellation as any}
                    onNavigateToMerchantReturn={navigationHandlers.onNavigateToMerchantReturn}
                    onNavigateToFilteredOrders={navigationHandlers.onNavigateToFilteredOrders}
                    onNavigateToOrderDetails={navigationHandlers.onNavigateToOrderDetails}
                    onNavigateToCancelManagement={navigationHandlers.onNavigateToCancelManagement}
                    onNavigateToCreateCancelOrder={navigationHandlers.onNavigateToCreateCancelOrder}
                  />
                </Suspense>
              );
            }
          }
        
        case "admin-dashboard":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <AdminDashboardPage
                currentRole={currentRole}
                onNavigateToMerchantReturn={navigationHandlers.onNavigateToMerchantReturn}
                onNavigateToOrderDetails={navigationHandlers.onNavigateToOrderDetails}
                onNavigateToCreateOrder={navigationHandlers.onNavigateToCreateOrder}
              />
            </Suspense>
          );
        
        case "order-workflow-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <OrderWorkflowDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
                onCancelOrder={handleOrderCancellation}
              />
            </Suspense>
          );
        
        case "manager-workflow-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <ManagerWorkflowDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "admin-workflow-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <AdminWorkflowDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "quality-score-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <QualityScoreDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "sla-performance-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <SLAPerformanceDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "productivity-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <ProductivityDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "team-efficiency-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <TeamEfficiencyDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "open-issues-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <OpenIssuesDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "processing-rate-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <ProcessingRateDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "daily-operations-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <DailyOperationsDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "staff-utilization-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <StaffUtilizationDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "order-fulfillment-detail":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <OrderFulfillmentDetailPage 
                currentRole={currentRole} 
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "cancellation-process":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <CancellationProcessPage 
                currentRole={currentRole} 
                orderId={currentOrderId}
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );        
        case "pre-shipping-cancellation-workflow":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <PreShippingCancellationWorkflowPage 
                currentRole={currentRole} 
                orderId={currentOrderId}
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
case "cancel-management":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <CancelOrderManagementPage
                currentRole={currentRole}
                onNavigateToCancellationWorkflow={navigationHandlers.onNavigateToUnifiedCancellationWorkflow}
                onNavigateToCreateCancelOrder={navigationHandlers.onNavigateToCreateCancelOrder}
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );

        case "create-cancel-order":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <CreateCancelOrderPage
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );

        case "unified-cancellation-workflow":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <UnifiedCancellationWorkflowPage
                currentRole={currentRole}
                orderId={unifiedCancellationOrderId}
                orderStage={unifiedCancellationStage}
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );

        case "return-inspection":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <ReturnInspectionPage 
                currentRole={currentRole} 
                orderId={currentOrderId}
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "return-handling":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <ReturnHandlingPage
                returnOrder={selectedReturnOrder as any}
                onBack={navigationHandlers.onBack}
                onNavigateToCreateOrder={navigationHandlers.onNavigateToCreateOrder}
              />
            </Suspense>
          );
        
        case "merchant-return":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <MerchantReturnPage
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );

        case "create-order":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <CreateOrderPage
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "order-cancellation":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <OrderCancellationPage 
                order={selectedCancellationOrder as any}
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "order-details":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <OrderDetailsPage 
                currentRole={currentRole}
                orderId={currentOrderId}
                onBack={navigationHandlers.onBack}
              />
            </Suspense>
          );
        
        case "settings":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <SettingsPage currentRole={currentRole} />
            </Suspense>
          );

        case "get-help":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <GetHelpPage currentRole={currentRole} />
            </Suspense>
          );

        case "supplier-management":
          return (
            <Suspense fallback={<LoadingSpinner />}>
              <SupplierManagementPage currentRole={currentRole} />
            </Suspense>
          );

        default:
          console.warn(`Unknown page: ${currentPage}, redirecting to default page`);
          // Redirect to role-appropriate default page
          if (currentRole === "fulfillment-staff") {
            setCurrentPage("order-management");
            return (
              <Suspense fallback={<LoadingSpinner />}>
                <OrderManagementPage 
                  currentRole={currentRole}
                  onNavigateToWorkflow={navigationHandlers.onNavigateToWorkflow}
                  onNavigateToManagerWorkflow={navigationHandlers.onNavigateToManagerWorkflow}
                  onNavigateToAdminWorkflow={navigationHandlers.onNavigateToAdminWorkflow}
                  onNavigateToCancellationProcess={navigationHandlers.onNavigateToCancellationProcess}
                  onNavigateToPreShippingCancellation={navigationHandlers.onNavigateToPreShippingCancellation}
                  onNavigateToPreShippingCancellationWorkflow={navigationHandlers.onNavigateToPreShippingCancellationWorkflow}
                  onNavigateToPostShippingCancellation={navigationHandlers.onNavigateToPostShippingCancellation}
                  onNavigateToReturnInspection={navigationHandlers.onNavigateToReturnInspection}
                  onNavigateToReturnHandling={navigationHandlers.onNavigateToReturnHandling as any}
                />
              </Suspense>
            );
          } else if (currentRole === "warehouse-manager") {
            setCurrentPage("manager-dashboard");
            return (
              <Suspense fallback={<LoadingSpinner />}>
                <ManagerDashboardPage 
                  currentRole={currentRole}
                  onNavigateToManagerWorkflow={navigationHandlers.onNavigateToManagerWorkflow}
                />
              </Suspense>
            );
          } else {
            setCurrentPage("admin-dashboard");
            return (
              <Suspense fallback={<LoadingSpinner />}>
                <AdminDashboardPage
                  currentRole={currentRole}
                  onNavigateToOrderDetails={navigationHandlers.onNavigateToOrderDetails}
                />
              </Suspense>
            );
          }
      }
    } catch (error) {
      console.error('Error rendering page:', error);
      return (
        <Suspense fallback={<LoadingSpinner />}>
          <DashboardPage currentRole={currentRole} onNavigate={handlePageChange} />
        </Suspense>
      );
    }
  };

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return (
      <ErrorProvider showToasts={true}>
        <NetworkProvider>
          <AuthProvider>
            <AuthBridge />
            <ErrorBoundary>
              <LoginPage onLoginSuccess={handleLoginSuccess} />
            </ErrorBoundary>
          </AuthProvider>
        </NetworkProvider>
      </ErrorProvider>
    );
  }

  return (
    <ErrorProvider showToasts={true}>
      <NetworkProvider>
        <AuthProvider>
          <AuthBridge />
          <ErrorBoundary>
          <div className="h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 flex overflow-hidden">
            {/* Mobile Sidebar Overlay */}
            {isMobile && sidebarOpen && (
              <div
                className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
              />
            )}

            {/* Desktop Sidebar - part of flex layout */}
            {!isMobile && (
              <Sidebar
                currentPage={currentPage}
                onPageChange={handlePageChange}
                currentRole={currentRole}
                isMobile={false}
                onClose={() => setSidebarOpen(false)}
                onGetSupport={() => setSupportOpen(true)}
                className="relative w-48 lg:w-56 xl:w-64 2xl:w-72 3xl:w-80 flex-shrink-0"
              />
            )}

            {/* Mobile Sidebar - fixed overlay, not in flex flow */}
            {isMobile && (
              <Sidebar
                currentPage={currentPage}
                onPageChange={handlePageChange}
                currentRole={currentRole}
                isMobile={true}
                onClose={() => setSidebarOpen(false)}
                onGetSupport={() => setSupportOpen(true)}
                className={`fixed inset-y-0 left-0 z-50 w-56 transform transition-transform duration-300 ease-in-out ${
                  sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
              />
            )}

            {/* Main Content with fluid layout */}
            <div className="flex-1 flex flex-col min-w-0 h-full">
              {/* Top Navigation with responsive constraints */}
              <div className="flex-shrink-0">
                <TopNavBar
                  currentRole={currentRole}
                  onRoleChange={handleRoleChange}
                  onSidebarToggle={() => {
                    console.log('Hamburger clicked! sidebarOpen:', sidebarOpen, '-> setting to:', !sidebarOpen);
                    setSidebarOpen(!sidebarOpen);
                  }}
                  sidebarOpen={sidebarOpen}
                  isMobile={isMobile}
                  onNotificationClick={handleNotificationClick}
                  onOpenNotificationFlow={handleOpenNotificationFlow}
                  onLogout={handleLogout}
                />
              </div>

              {/* Page Content with responsive container */}
              <div className="flex-1 overflow-auto bg-background">
                <ErrorBoundary fallback={
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center space-y-4">
                      <p className="text-destructive">Failed to load page</p>
                      <Button onClick={() => window.location.reload()}>Reload</Button>
                    </div>
                  </div>
                }>
                  {renderPage()}
                </ErrorBoundary>
              </div>
            </div>

            {/* Support Flow Dialog */}
      <ErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <SupportFlow
            open={supportOpen}
            onClose={() => setSupportOpen(false)}
            currentRole={currentRole}
          />
        </Suspense>
      </ErrorBoundary>

      {/* Location Check Loading Overlay */}
      {isCheckingLocation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-card rounded-lg p-6 shadow-xl max-w-sm mx-4">
            <div className="flex flex-col items-center gap-4">
              <LoadingSpinner />
              <div className="text-center">
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Checking Your Location
                </h3>
                <p className="text-sm text-muted-foreground">
                  Verifying you are at the office...
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

          {/* Geofencing Error Dialog */}
          <AlertDialog open={!!geofenceError} onOpenChange={(open: boolean) => !open && setGeofenceError(null)}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>HRMS Access Restricted</AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground whitespace-pre-line">
                  {geofenceError}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction onClick={() => setGeofenceError(null)}>
                  Understood
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          </div>
        </ErrorBoundary>
      </AuthProvider>
      </NetworkProvider>
    </ErrorProvider>
  );
}