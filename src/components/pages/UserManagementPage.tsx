import { useState, useEffect, useMemo, useCallback } from "react";
import {
  Users,
  UserPlus,
  Search,
  Filter,
  MoreHorizontal,
  MoreVertical,
  Edit,
  Trash2,
  UserMinus,
  UserCheck,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  EyeOff,
  Settings,
  Download,
  Upload,
  RefreshCw,
  Lock,
  Unlock,
  Crown,
  Zap,
  Clock,
  Plus,
  ChevronLeft,
  ChevronRight,
  User,
  FileText,
  Save,
  Mail,
  Phone,
  IdCard,
  Calendar
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Alert, AlertDescription } from "../ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Switch } from "../ui/switch";
import { UserRole } from "../../App";
import { toast } from "sonner";
import { UnifiedFormDialog, FormSection } from "../ui/unified-form-dialog";
import { UnifiedDialog } from "../ui/unified-dialog";
import { useIsMobile } from "../ui/use-mobile";
import { AsyncDataContainer } from "../ui/async-data-container";
import { adminService } from "../../services/api";
import { USE_MOCK_DATA } from "../../config/api";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole | string;
  status: "active" | "pending" | "inactive";
  lastLogin: string;
  dateCreated: string;
  permissions: string[];
  customRole?: CustomRole;
  department?: string;
  phoneNumber?: string;
  emergencyContact?: string;
  employeeId?: string;
  statusChangeDate?: string; // Last date for inactive users, rejoining date for active users
}

interface CustomRole {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  color: string;
  isDefault: boolean;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
  level: "read" | "write" | "admin";
}

interface UserManagementPageProps {
  currentRole: UserRole;
}

const mockUsers: User[] = [
  {
    id: "USR-001",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@a2zpos.com",
    role: "fulfillment-staff",
    status: "active",
    lastLogin: "2024-01-15 14:30",
    dateCreated: "2023-12-01",
    permissions: ["inventory.read", "orders.read", "picklists.write"],
    department: "Warehouse Operations",
    phoneNumber: "+1-555-0123",
    employeeId: "EMP-001",
    statusChangeDate: "2023-12-01" // Rejoining date (joined as active)
  },
  {
    id: "USR-002",
    firstName: "Sarah",
    lastName: "Chen",
    email: "sarah.chen@a2zpos.com",
    role: "warehouse-manager",
    status: "active",
    lastLogin: "2024-01-15 16:45",
    dateCreated: "2023-11-15",
    permissions: ["inventory.admin", "orders.admin", "reports.read", "team.admin"],
    department: "Operations Management",
    phoneNumber: "+1-555-0124",
    employeeId: "EMP-002",
    statusChangeDate: "2023-11-15" // Rejoining date (joined as active)
  },
  {
    id: "USR-003",
    firstName: "Mike",
    lastName: "Davis",
    email: "mike.davis@a2zpos.com",
    role: "fulfillment-staff",
    status: "inactive",
    lastLogin: "2024-01-10 09:15",
    dateCreated: "2024-01-01",
    permissions: ["inventory.read", "orders.read"],
    department: "Warehouse Operations",
    phoneNumber: "+1-555-0125",
    employeeId: "EMP-003"
    // No statusChangeDate - new user who was never activated
  },
  {
    id: "USR-004",
    firstName: "Emily",
    lastName: "Johnson",
    email: "emily.johnson@a2zpos.com",
    role: "fulfillment-staff",
    status: "active",
    lastLogin: "2024-01-15 11:20",
    dateCreated: "2023-10-20",
    permissions: ["inventory.read", "orders.read", "picklists.write"],
    department: "Warehouse Operations",
    phoneNumber: "+1-555-0126",
    employeeId: "EMP-004",
    statusChangeDate: "2023-10-20" // Rejoining date (joined as active)
  },
  {
    id: "USR-005",
    firstName: "Alex",
    lastName: "Rodriguez",
    email: "alex.rodriguez@a2zpos.com",
    role: "super-admin",
    status: "active",
    lastLogin: "2024-01-15 17:00",
    dateCreated: "2023-08-01",
    permissions: ["*"],
    department: "IT Administration",
    phoneNumber: "+1-555-0127",
    employeeId: "EMP-005",
    statusChangeDate: "2023-08-01" // Rejoining date (joined as active)
  },
  {
    id: "USR-006",
    firstName: "David",
    lastName: "Wilson",
    email: "david.wilson@a2zpos.com",
    role: "fulfillment-staff",
    status: "inactive",
    lastLogin: "2023-12-20 15:30",
    dateCreated: "2023-09-10",
    permissions: ["inventory.read", "orders.read"],
    department: "Warehouse Operations",
    phoneNumber: "+1-555-0128",
    employeeId: "EMP-006",
    statusChangeDate: "2023-12-20" // Last working date (was active, then deactivated)
  },
  {
    id: "USR-007",
    firstName: "Lisa",
    lastName: "Martinez",
    email: "lisa.martinez@a2zpos.com",
    role: "warehouse-manager",
    status: "inactive",
    lastLogin: "2024-01-05 10:45",
    dateCreated: "2023-07-15",
    permissions: ["inventory.admin", "orders.admin", "reports.read", "team.admin"],
    department: "Operations Management",
    phoneNumber: "+1-555-0129",
    employeeId: "EMP-007"
    // No statusChangeDate - new user who was never activated
  },
  {
    id: "USR-008",
    firstName: "Robert",
    lastName: "Taylor",
    email: "robert.taylor@a2zpos.com",
    role: "fulfillment-staff",
    status: "inactive",
    lastLogin: "2023-11-28 13:20",
    dateCreated: "2023-06-01",
    permissions: ["inventory.read", "orders.read", "picklists.write"],
    department: "Warehouse Operations",
    phoneNumber: "+1-555-0130",
    employeeId: "EMP-008",
    statusChangeDate: "2023-11-28" // Last working date (was active, then deactivated)
  },
  {
    id: "USR-009",
    firstName: "Jennifer",
    lastName: "Brown",
    email: "jennifer.brown@a2zpos.com",
    role: "fulfillment-staff",
    status: "inactive",
    lastLogin: "2023-12-15 09:00",
    dateCreated: "2023-05-20",
    permissions: ["inventory.read", "orders.read"],
    department: "Warehouse Operations",
    phoneNumber: "+1-555-0131",
    employeeId: "EMP-009"
    // No statusChangeDate - new user who was never activated
  },
  {
    id: "USR-010",
    firstName: "Thomas",
    lastName: "Anderson",
    email: "thomas.anderson@a2zpos.com",
    role: "warehouse-manager",
    status: "inactive",
    lastLogin: "2024-01-08 16:15",
    dateCreated: "2023-04-10",
    permissions: ["inventory.admin", "orders.admin", "reports.read", "team.admin"],
    department: "Operations Management",
    phoneNumber: "+1-555-0132",
    employeeId: "EMP-010",
    statusChangeDate: "2024-01-08" // Last working date (was active, then deactivated)
  },
  {
    id: "USR-011",
    firstName: "Patricia",
    lastName: "Garcia",
    email: "patricia.garcia@a2zpos.com",
    role: "fulfillment-staff",
    status: "inactive",
    lastLogin: "2023-10-30 14:25",
    dateCreated: "2023-03-15",
    permissions: ["inventory.read", "orders.read", "picklists.write"],
    department: "Warehouse Operations",
    phoneNumber: "+1-555-0133",
    employeeId: "EMP-011"
    // No statusChangeDate - new user who was never activated
  }
];

const mockCustomRoles: CustomRole[] = [];

const availablePermissions: Permission[] = [
  { id: "inventory.read", name: "View Inventory", description: "View inventory levels and locations", category: "Inventory", level: "read" },
  { id: "inventory.write", name: "Manage Inventory", description: "Update inventory levels and locations", category: "Inventory", level: "write" },
  { id: "inventory.admin", name: "Admin Inventory", description: "Full inventory management including configuration", category: "Inventory", level: "admin" },
  { id: "orders.read", name: "View Orders", description: "View order status and details", category: "Orders", level: "read" },
  { id: "orders.write", name: "Manage Orders", description: "Process and update orders", category: "Orders", level: "write" },
  { id: "orders.admin", name: "Admin Orders", description: "Full order management including configuration", category: "Orders", level: "admin" },
  { id: "team.read", name: "View Team", description: "View team performance and assignments", category: "Team", level: "read" },
  { id: "team.write", name: "Manage Team", description: "Assign tasks and manage team members", category: "Team", level: "write" },
  { id: "team.admin", name: "Admin Team", description: "Full team management including hiring", category: "Team", level: "admin" },
  { id: "reports.read", name: "View Reports", description: "View system reports and analytics", category: "Reports", level: "read" },
  { id: "reports.write", name: "Generate Reports", description: "Create and customize reports", category: "Reports", level: "write" },
  { id: "quality.read", name: "View Quality", description: "View quality reports and metrics", category: "Quality", level: "read" },
  { id: "quality.write", name: "Manage Quality", description: "Create and update quality reports", category: "Quality", level: "write" },
  { id: "system.admin", name: "System Admin", description: "Full system administration access", category: "System", level: "admin" }
];

export function UserManagementPage({ currentRole }: UserManagementPageProps) {
  const [pageIsLoading, setPageIsLoading] = useState(false);
  const [pageError, setPageError] = useState<Error | null>(null);

  const [users, setUsers] = useState<User[]>(mockUsers);
  const [customRoles, setCustomRoles] = useState<CustomRole[]>(mockCustomRoles);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<CustomRole | null>(null);
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false);
  const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isViewPermissionsDialogOpen, setIsViewPermissionsDialogOpen] = useState(false);
  const [isDeleteRoleDialogOpen, setIsDeleteRoleDialogOpen] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState<CustomRole | null>(null);
  const [isSystemRoleDialogOpen, setIsSystemRoleDialogOpen] = useState(false);
  const [selectedSystemRole, setSelectedSystemRole] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("users");
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showActiveOnly, setShowActiveOnly] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [bulkSelectedUsers, setBulkSelectedUsers] = useState<string[]>([]);
  const [isBulkDeleteDialogOpen, setIsBulkDeleteDialogOpen] = useState(false);
  const [isSuspendDialogOpen, setIsSuspendDialogOpen] = useState(false);
  const [userToSuspend, setUserToSuspend] = useState<User | null>(null);
  const [isBulkSuspendDialogOpen, setIsBulkSuspendDialogOpen] = useState(false);
  const [editFormData, setEditFormData] = useState<Record<string, any>>({});
  const [userFormData, setUserFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    employeeId: "",
    phoneNumber: "",
    role: "fulfillment-staff",
    status: "inactive",
    statusChangeDate: "",
    temporaryPassword: "",
    requirePasswordChange: true
  });

  // Password visibility state
  const [showPassword, setShowPassword] = useState(false);

  // Role form state
  const [roleFormData, setRoleFormData] = useState({
    name: "",
    description: "",
    color: "#747ED1",
    isDefault: false,
    inventoryPermissions: "none",
    ordersPermissions: "none",
    teamPermissions: "none",
    reportsAccess: false,
    qualityAccess: false,
    systemConfigAccess: false,
    auditAccess: false
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mobile detection for responsive form sizing
  const isMobile = useIsMobile();

  // Transform API user to local User type
  const transformApiUser = useCallback((raw: any): User => ({
    id: raw.id || "",
    firstName: raw.first_name || raw.full_name?.split(" ")[0] || "",
    lastName: raw.last_name || raw.full_name?.split(" ").slice(1).join(" ") || "",
    email: raw.email || "",
    role: raw.roles?.[0] || raw.role || "fulfillment-staff",
    status: raw.is_active ? "active" : "inactive",
    lastLogin: raw.last_login_at || "Never",
    dateCreated: raw.created_at || new Date().toISOString().split("T")[0],
    permissions: raw.permissions || [],
    department: raw.department || "",
    phoneNumber: raw.phone || "",
    employeeId: raw.employee_id || raw.id || "",
  }), []);

  // Fetch users from API
  const fetchUsers = useCallback(async () => {
    if (USE_MOCK_DATA) return;

    setPageIsLoading(true);
    try {
      const response = await adminService.getUsers({ page: 1, page_size: 50 });
      const apiUsers = response.data.map(transformApiUser);
      if (apiUsers.length > 0) {
        setUsers(apiUsers);
      }
    } catch (error) {
      console.error("[UserManagement] Failed to fetch users:", error);
      // Keep mock data as fallback
    } finally {
      setPageIsLoading(false);
    }
  }, [transformApiUser]);

  // Fetch users on mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Check admin access
  useEffect(() => {
    if (currentRole !== "super-admin") {
      toast.error("Access Denied", {
        description: "You don't have permission to access User Management"
      });
    }
  }, [currentRole]);

  // Reset state when role changes
  useEffect(() => {
    setActiveTab("users");
    setSearchTerm("");
    setRoleFilter("all");
    setStatusFilter("all");
    setCurrentPage(1);
    setSelectedUser(null);
    setSelectedRole(null);
    setBulkSelectedUsers([]);
  }, [currentRole]);

  // Populate user form when editing
  useEffect(() => {
    if (selectedUser && isUserDialogOpen) {
      setUserFormData({
        firstName: selectedUser.firstName,
        lastName: selectedUser.lastName,
        email: selectedUser.email,
        employeeId: selectedUser.employeeId || "",
        phoneNumber: selectedUser.phoneNumber || "",
        role: selectedUser.role as string,
        status: selectedUser.status,
        statusChangeDate: selectedUser.statusChangeDate || "",
        temporaryPassword: "",
        requirePasswordChange: false
      });
    } else if (!isUserDialogOpen) {
      // Reset form when dialog closes
      setUserFormData({
        firstName: "",
        lastName: "",
        email: "",
        employeeId: "",
        phoneNumber: "",
        role: "fulfillment-staff",
        status: "inactive",
        statusChangeDate: "",
        temporaryPassword: "",
        requirePasswordChange: true
      });
      setShowPassword(false);
    }
  }, [selectedUser, isUserDialogOpen]);

  const getRoleColor = (role: string) => {
    switch (role) {
      case "super-admin": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      case "warehouse-manager": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800";
      case "fulfillment-staff": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
      default: return "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-[#27AE60]";
      case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "inactive": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active": return <CheckCircle className="w-4 h-4" />;
      case "pending": return <Clock className="w-4 h-4" />;
      case "inactive": return <UserMinus className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getRoleDisplayName = (user: User) => {
    if (user.customRole) return user.customRole.name;
    switch (user.role) {
      case "super-admin": return "Warehouse Admin";
      case "warehouse-manager": return "Warehouse Manager";
      case "fulfillment-staff": return "Warehouse User";
      default: return user.role;
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.employeeId?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = roleFilter === "all" || user.role === roleFilter || user.customRole?.name === roleFilter;
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    const matchesToggle = showActiveOnly ? user.status === "active" : user.status === "inactive";

    return matchesSearch && matchesRole && matchesStatus && matchesToggle;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, roleFilter, statusFilter, showActiveOnly]);

  const handleCreateUser = () => {
    setSelectedUser(null);
    setIsUserDialogOpen(true);
  };

  const getCreateUserFormSections = (): FormSection[] => [
    {
      id: "basic-info",
      title: "Basic Information",
      fields: [
        {
          id: "firstName",
          label: "First Name",
          type: "text",
          placeholder: "Enter first name",
          required: true,
          width: "half"
        },
        {
          id: "lastName",
          label: "Last Name",
          type: "text",
          placeholder: "Enter last name",
          required: true,
          width: "half"
        },
        {
          id: "email",
          label: "Email Address",
          type: "email",
          placeholder: isMobile ? "email@a2zpos.com" : "user@a2zpos.com",
          required: true,
          validation: (value) => {
            if (value && users.some(u => u.email === value)) {
              return "Email address is already in use";
            }
            return null;
          }
        },
        {
          id: "employeeId",
          label: "Employee ID",
          type: "text",
          placeholder: "EMP-###",
          required: true,
          width: "half",
          validation: (value) => {
            if (value && users.some(u => u.employeeId === value)) {
              return "Employee ID is already in use";
            }
            return null;
          }
        },
        {
          id: "phoneNumber",
          label: "Phone Number",
          type: "text",
          placeholder: isMobile ? "+1-555-0123" : "+1-555-0123",
          width: "half"
        }
      ]
    },
    {
      id: "role-permissions",
      title: "Role & Permissions",
      fields: [
        {
          id: "role",
          label: "User Role",
          type: "select",
          required: true,
          options: [
            { value: "fulfillment-staff", label: "Warehouse User" },
            { value: "warehouse-manager", label: "Warehouse Manager" },
            { value: "super-admin", label: "Warehouse Admin" }
          ],
          description: isMobile ? "Sets user permissions" : "Determines the user's base permissions and access level"
        },
        {
          id: "status",
          label: "Initial Status",
          type: "select",
          defaultValue: "active",
          options: [
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" }
          ],
          description: isMobile ? "Account status" : "User account status - inactive accounts require admin approval"
        }
      ]
    },
    {
      id: "security",
      title: "Security Settings",
      description: isMobile ? "Password and login settings" : "Account security and authentication",
      fields: [
        {
          id: "temporaryPassword",
          label: "Temporary Password",
          type: "password",
          placeholder: isMobile ? "Min 8 characters" : "Enter temporary password",
          required: true,
          description: isMobile ? "User must change on first login" : "User will be required to change this on first login",
          validation: (value) => {
            if (!value || String(value).length < 8) {
              return "Password must be at least 8 characters long";
            }
            return null;
          }
        },
        {
          id: "requirePasswordChange",
          label: isMobile ? "Force Password Change" : "Require Password Change on First Login",
          type: "switch",
          defaultValue: true,
          description: isMobile ? "User sets new password at first login" : "Force user to set a new password on their first login"
        }
      ]
    }
  ];

  const getEditUserFormSections = (userToEdit: User, currentFormData?: Record<string, any>): FormSection[] => {
    const originalStatus = userToEdit.status;
    const currentStatus = currentFormData?.status || originalStatus;
    const statusChanged = currentStatus !== originalStatus;
    const hasExistingDate = !!userToEdit.statusChangeDate;

    // Determine date field label based on status and date existence
    let dateLabel = "Status Change Date";
    let dateDescription = "Date will be recorded when account status is changed";

    if (!hasExistingDate) {
      // New user without date - always "Start Date"
      dateLabel = "Start Date";
      dateDescription = "Start date for this user";
    } else if (statusChanged) {
      // Existing user with status change
      if (originalStatus === "active" && currentStatus === "inactive") {
        dateLabel = "Last Date";
        dateDescription = "Last working date for this user";
      } else if (originalStatus === "inactive" && currentStatus === "active") {
        dateLabel = "Rejoining Date";
        dateDescription = "Date when user rejoins";
      }
    } else {
      // Existing user without status change
      if (currentStatus === "active") {
        dateLabel = "Active Date";
        dateDescription = "Date when user became active";
      } else {
        dateLabel = "Inactive Date";
        dateDescription = "Date when user became inactive";
      }
    }

    return [
      {
        id: "basic-info",
        title: "Basic Information",
        fields: [
          {
            id: "firstName",
            label: "First Name",
            type: "text",
            placeholder: "Enter first name",
            required: true,
            width: "half"
          },
          {
            id: "lastName",
            label: "Last Name",
            type: "text",
            placeholder: "Enter last name",
            required: true,
            width: "half"
          },
          {
            id: "email",
            label: "Email Address",
            type: "email",
            placeholder: isMobile ? "email@a2zpos.com" : "user@a2zpos.com",
            required: true,
            validation: (value) => {
              if (value && users.some(u => u.email === value && u.id !== userToEdit.id)) {
                return "Email address is already in use";
              }
              return null;
            }
          },
          {
            id: "employeeId",
            label: "Employee ID",
            type: "text",
            placeholder: "EMP-###",
            required: true,
            width: "half",
            validation: (value) => {
              if (value && users.some(u => u.employeeId === value && u.id !== userToEdit.id)) {
                return "Employee ID is already in use";
              }
              return null;
            }
          },
          {
            id: "phoneNumber",
            label: "Phone Number",
            type: "text",
            placeholder: isMobile ? "+1-555-0123" : "+1-555-0123",
            width: "half"
          }
        ]
      },
      {
        id: "role-permissions",
        title: "Role & Permissions",
        fields: [
          {
            id: "role",
            label: "User Role",
            type: "select",
            required: true,
            options: [
              { value: "fulfillment-staff", label: "Warehouse User" },
              { value: "warehouse-manager", label: "Warehouse Manager" },
              { value: "super-admin", label: "Warehouse Admin" }
            ],
            description: isMobile ? "Sets user permissions" : "Determines the user's base permissions and access level"
          },
          {
            id: "status",
            label: "Account Status",
            type: "select",
            defaultValue: "active",
            width: "half",
            options: [
              { value: "active", label: "Active" },
              { value: "inactive", label: "Inactive" }
            ],
            description: isMobile ? "Account status" : "User account status - inactive accounts require admin approval"
          },
          {
            id: "statusChangeDate",
            label: dateLabel,
            type: "date",
            width: "half",
            required: statusChanged,
            disabled: !statusChanged,
            description: dateDescription
          }
        ]
      },
      {
        id: "security",
        title: "Security Settings",
        description: isMobile ? "Password and login settings" : "Account security and authentication",
      fields: [
        {
          id: "temporaryPassword",
          label: "New Temporary Password",
          type: "password",
          placeholder: isMobile ? "Leave blank to keep current" : "Leave blank to keep current password",
          required: false,
          description: isMobile ? "Optional - update user password" : "Optional - Provide a new temporary password if user needs to reset",
          validation: (value) => {
            if (value && String(value).length < 8) {
              return "Password must be at least 8 characters long";
            }
            return null;
          }
        },
        {
          id: "requirePasswordChange",
          label: isMobile ? "Force Password Change" : "Require Password Change on Next Login",
          type: "switch",
          defaultValue: false,
          description: isMobile ? "User sets new password at next login" : "Force user to set a new password on their next login"
        }
      ]
    }
  ];
  };

  const handleUserFormSubmit = async () => {
    // Validate required fields
    if (!userFormData.firstName || !userFormData.lastName || !userFormData.email || !userFormData.employeeId) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Validate password for new users
    if (!selectedUser && (!userFormData.temporaryPassword || userFormData.temporaryPassword.length < 8)) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    // Check for duplicate email
    if (users.some(u => u.email === userFormData.email && u.id !== selectedUser?.id)) {
      toast.error("Email address is already in use");
      return;
    }

    // Check for duplicate employee ID
    if (users.some(u => u.employeeId === userFormData.employeeId && u.id !== selectedUser?.id)) {
      toast.error("Employee ID is already in use");
      return;
    }

    try {
      setIsLoading(true);

      if (!USE_MOCK_DATA && selectedUser) {
        // Update user via API
        try {
          await adminService.updateUser(selectedUser.id, {
            first_name: userFormData.firstName,
            last_name: userFormData.lastName,
            email: userFormData.email,
            phone: userFormData.phoneNumber,
            roles: [userFormData.role],
          } as any);
        } catch (apiError) {
          console.error("[UserManagement] API update error:", apiError);
          if (!import.meta.env.DEV) {
            toast.error("Failed to update user", {
              description: apiError instanceof Error ? apiError.message : "Please try again"
            });
            return;
          }
        }
      } else if (!USE_MOCK_DATA && !selectedUser) {
        // Create user via API - use createEmployeeProfile
        try {
          await adminService.createEmployeeProfile("new", {
            first_name: userFormData.firstName,
            last_name: userFormData.lastName,
            email: userFormData.email,
            phone: userFormData.phoneNumber,
            role: userFormData.role,
            employee_id: userFormData.employeeId,
          } as any);
        } catch (apiError) {
          console.error("[UserManagement] API create error:", apiError);
          if (!import.meta.env.DEV) {
            toast.error("Failed to create user", {
              description: apiError instanceof Error ? apiError.message : "Please try again"
            });
            return;
          }
        }
      } else {
        // Mock mode: simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));
      }

      const newUser: User = {
        id: selectedUser?.id || `USR-${String(users.length + 1).padStart(3, '0')}`,
        firstName: userFormData.firstName,
        lastName: userFormData.lastName,
        email: userFormData.email,
        employeeId: userFormData.employeeId,
        role: userFormData.role,
        status: userFormData.status as "active" | "pending" | "inactive",
        phoneNumber: userFormData.phoneNumber || "",
        lastLogin: selectedUser?.lastLogin || "Never",
        dateCreated: selectedUser?.dateCreated || new Date().toISOString().split('T')[0],
        permissions: getDefaultPermissionsForRole(userFormData.role),
        statusChangeDate: userFormData.statusChangeDate
      };

      if (selectedUser) {
        // Update existing user
        setUsers(prev => prev.map(user =>
          user.id === selectedUser.id ? newUser : user
        ));
        toast.success("User Updated", {
          description: `${userFormData.firstName} ${userFormData.lastName} has been successfully updated`
        });
      } else {
        // Create new user
        setUsers(prev => [...prev, newUser]);
        toast.success("User Created", {
          description: `${userFormData.firstName} ${userFormData.lastName} has been successfully added to the system`
        });
      }

      // Refetch from API to sync
      if (!USE_MOCK_DATA) fetchUsers();

      setIsUserDialogOpen(false);
      setSelectedUser(null);

    } catch (error) {
      toast.error("Error", {
        description: selectedUser ? "Failed to update user" : "Failed to create user"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getDefaultPermissionsForRole = (role: UserRole | string): string[] => {
    switch (role) {
      case "super-admin":
        return ["*"];
      case "warehouse-manager":
        return ["inventory.admin", "orders.admin", "reports.read", "team.admin"];
      case "fulfillment-staff":
        return ["inventory.read", "orders.read", "picklists.write"];
      default:
        return ["inventory.read"];
    }
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setIsUserDialogOpen(true);
  };

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user);
    setIsDeleteDialogOpen(true);
  };

  const handleSuspendUser = async (userId: string) => {
    setIsLoading(true);

    const user = users.find(u => u.id === userId);
    const isDeactivating = user?.status === "active";

    if (!USE_MOCK_DATA) {
      try {
        if (isDeactivating) {
          await adminService.deactivateUser(userId);
        } else {
          await adminService.reactivateUser(userId);
        }
      } catch (error) {
        console.error("[UserManagement] Status change error:", error);
        if (!import.meta.env.DEV) {
          toast.error("Failed to update user status", {
            description: error instanceof Error ? error.message : "Please try again"
          });
          setIsLoading(false);
          return;
        }
      }
    } else {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    setUsers(prev => prev.map(u =>
      u.id === userId ? { ...u, status: u.status === "active" ? "inactive" as const : "active" as const } : u
    ));
    setIsLoading(false);
    toast.success("User status updated", {
      description: `User has been successfully ${isDeactivating ? "deactivated" : "reactivated"}`
    });
  };

  const getRoleFormSections = (): FormSection[] => [
    {
      id: "basic-info",
      title: "Role Information",
      description: isMobile ? "Role details" : "Basic role configuration and display settings",
      fields: [
        {
          id: "name",
          label: "Role Name",
          type: "text",
          placeholder: "Enter role name",
          required: true,
          validation: (value) => {
            const strValue = String(value);
            if (value && customRoles.some(r => r.name.toLowerCase() === strValue.toLowerCase() && r.id !== selectedRole?.id)) {
              return "Role name already exists";
            }
            if (value && strValue.length < 3) {
              return "Role name must be at least 3 characters long";
            }
            return null;
          }
        },
        {
          id: "description",
          label: "Description",
          type: "textarea",
          placeholder: isMobile ? "Role description" : "Describe the role's purpose and responsibilities",
          required: true,
          description: isMobile ? "Explains role purpose" : "Brief description of what this role is responsible for"
        },
        {
          id: "color",
          label: "Display Color",
          type: "select",
          required: true,
          width: "half",
          defaultValue: "#747ED1",
          options: [
            { value: "#747ED1", label: "Primary Blue" },
            { value: "#10b981", label: "Green" },
            { value: "#3b82f6", label: "Blue" },
            { value: "#8b5cf6", label: "Purple" },
            { value: "#f59e0b", label: "Orange" },
            { value: "#ef4444", label: "Red" },
            { value: "#6b7280", label: "Gray" }
          ],
          description: isMobile ? "Badge color" : "Color used for role badges and display"
        },
        {
          id: "isDefault",
          label: "Default Role",
          type: "switch",
          defaultValue: false,
          width: "half",
          description: isMobile ? "Auto-assign to new users" : "Automatically assign this role to new users"
        }
      ]
    },
    {
      id: "permissions",
      title: "Permissions Configuration",
      description: isMobile ? "Set role permissions" : "Configure specific permissions and access levels for this role",
      fields: [
        {
          id: "inventoryPermissions",
          label: "Inventory Permissions",
          type: "radio",
          required: true,
          options: [
            { value: "none", label: "No Access" },
            { value: "read", label: "Read Only - View inventory levels and locations" },
            { value: "write", label: "Read/Write - Update inventory levels and locations" },
            { value: "admin", label: "Full Admin - Complete inventory management including configuration" }
          ],
          defaultValue: "none"
        },
        {
          id: "ordersPermissions",
          label: "Orders Permissions",
          type: "radio",
          required: true,
          options: [
            { value: "none", label: "No Access" },
            { value: "read", label: "Read Only - View order status and details" },
            { value: "write", label: "Read/Write - Process and update orders" },
            { value: "admin", label: "Full Admin - Complete order management including configuration" }
          ],
          defaultValue: "none"
        },
        {
          id: "teamPermissions",
          label: "Team Management",
          type: "radio",
          required: true,
          options: [
            { value: "none", label: "No Access" },
            { value: "read", label: "Read Only - View team performance and assignments" },
            { value: "write", label: "Read/Write - Assign tasks and manage team members" },
            { value: "admin", label: "Full Admin - Complete team management including hiring" }
          ],
          defaultValue: "none"
        }
      ]
    },
    {
      id: "advanced-permissions",
      title: "Advanced Permissions",
      description: isMobile ? "Additional access settings" : "Additional system permissions and specialized access",
      collapsible: true,
      defaultExpanded: false,
      fields: [
        {
          id: "reportsAccess",
          label: "Reports & Analytics",
          type: "switch",
          defaultValue: false,
          description: isMobile ? "View reports" : "Access to system reports and analytics"
        },
        {
          id: "qualityAccess",
          label: "Quality Management",
          type: "switch",
          defaultValue: false,
          description: isMobile ? "Quality control access" : "Access to quality control and inspection features"
        },
        {
          id: "systemConfigAccess",
          label: "System Configuration",
          type: "switch",
          defaultValue: false,
          description: isMobile ? "System settings" : "Access to system configuration and settings"
        },
        {
          id: "auditAccess",
          label: "Audit Logs",
          type: "switch",
          defaultValue: false,
          description: isMobile ? "View audit logs" : "Access to system audit logs and activity tracking"
        }
      ]
    }
  ];

  const handleRoleFormSubmit = async (formData: Record<string, any>) => {
    try {
      setIsLoading(true);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Build permissions array based on form data
      const permissions: Permission[] = [];

      // Add inventory permissions
      if (formData.inventoryPermissions && formData.inventoryPermissions !== "none") {
        permissions.push({
          id: `inventory.${formData.inventoryPermissions}`,
          name: `${formData.inventoryPermissions === "read" ? "View" : formData.inventoryPermissions === "write" ? "Manage" : "Admin"} Inventory`,
          description: `${formData.inventoryPermissions === "read" ? "View inventory levels and locations" : formData.inventoryPermissions === "write" ? "Update inventory levels and locations" : "Full inventory management including configuration"}`,
          category: "Inventory",
          level: formData.inventoryPermissions as "read" | "write" | "admin"
        });
      }

      // Add orders permissions
      if (formData.ordersPermissions && formData.ordersPermissions !== "none") {
        permissions.push({
          id: `orders.${formData.ordersPermissions}`,
          name: `${formData.ordersPermissions === "read" ? "View" : formData.ordersPermissions === "write" ? "Manage" : "Admin"} Orders`,
          description: `${formData.ordersPermissions === "read" ? "View order status and details" : formData.ordersPermissions === "write" ? "Process and update orders" : "Full order management including configuration"}`,
          category: "Orders",
          level: formData.ordersPermissions as "read" | "write" | "admin"
        });
      }

      // Add team permissions
      if (formData.teamPermissions && formData.teamPermissions !== "none") {
        permissions.push({
          id: `team.${formData.teamPermissions}`,
          name: `${formData.teamPermissions === "read" ? "View" : formData.teamPermissions === "write" ? "Manage" : "Admin"} Team`,
          description: `${formData.teamPermissions === "read" ? "View team performance and assignments" : formData.teamPermissions === "write" ? "Assign tasks and manage team members" : "Full team management including hiring"}`,
          category: "Team",
          level: formData.teamPermissions as "read" | "write" | "admin"
        });
      }

      // Add advanced permissions
      if (formData.reportsAccess) {
        permissions.push({
          id: "reports.read",
          name: "View Reports",
          description: "View system reports and analytics",
          category: "Reports",
          level: "read"
        });
      }

      if (formData.qualityAccess) {
        permissions.push({
          id: "quality.write",
          name: "Manage Quality",
          description: "Create and update quality reports",
          category: "Quality",
          level: "write"
        });
      }

      if (formData.systemConfigAccess) {
        permissions.push({
          id: "system.admin",
          name: "System Admin",
          description: "Full system administration access",
          category: "System",
          level: "admin"
        });
      }

      if (formData.auditAccess) {
        permissions.push({
          id: "audit.read",
          name: "View Audit Logs",
          description: "Access to system audit logs and activity tracking",
          category: "Audit",
          level: "read"
        });
      }

      const newRole: CustomRole = {
        id: selectedRole?.id || `ROLE-${String(customRoles.length + 1).padStart(3, '0')}`,
        name: formData.name,
        description: formData.description,
        color: formData.color,
        isDefault: formData.isDefault || false,
        permissions
      };

      if (selectedRole) {
        // Update existing role
        setCustomRoles(prev => prev.map(role =>
          role.id === selectedRole.id ? newRole : role
        ));
        toast.success("Role Updated", {
          description: `${formData.name} has been successfully updated`
        });
      } else {
        // Create new role
        setCustomRoles(prev => [...prev, newRole]);
        toast.success("Role Created", {
          description: `${formData.name} has been successfully created`
        });
      }

      setIsRoleDialogOpen(false);
      setSelectedRole(null);

    } catch (error) {
      toast.error("Error", {
        description: selectedRole ? "Failed to update role" : "Failed to create role"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateRole = () => {
    setSelectedRole(null);
    setRoleFormData({
      name: "",
      description: "",
      color: "#747ED1",
      isDefault: false,
      inventoryPermissions: "none",
      ordersPermissions: "none",
      teamPermissions: "none",
      reportsAccess: false,
      qualityAccess: false,
      systemConfigAccess: false,
      auditAccess: false
    });
    setIsRoleDialogOpen(true);
  };

  const handleEditRole = (role: CustomRole) => {
    setSelectedRole(role);
    // Map permissions to form data
    const inventoryPerm = role.permissions.find(p => p.category === "Inventory");
    const ordersPerm = role.permissions.find(p => p.category === "Orders");
    const teamPerm = role.permissions.find(p => p.category === "Team");

    setRoleFormData({
      name: role.name,
      description: role.description,
      color: role.color,
      isDefault: role.isDefault,
      inventoryPermissions: inventoryPerm?.level || "none",
      ordersPermissions: ordersPerm?.level || "none",
      teamPermissions: teamPerm?.level || "none",
      reportsAccess: role.permissions.some(p => p.category === "Reports"),
      qualityAccess: role.permissions.some(p => p.category === "Quality"),
      systemConfigAccess: role.permissions.some(p => p.id === "system.admin"),
      auditAccess: role.permissions.some(p => p.id === "audit.read")
    });
    setIsRoleDialogOpen(true);
  };

  const handleEditSystemRole = (roleId: string) => {
    setSelectedSystemRole(roleId);
    // Initialize form data for system role
    const systemRoleData = getSystemRoleData(roleId);
    setRoleFormData({
      name: systemRoleData.name,
      description: systemRoleData.description,
      color: systemRoleData.color,
      isDefault: false,
      inventoryPermissions: systemRoleData.inventoryPermissions,
      ordersPermissions: systemRoleData.ordersPermissions,
      teamPermissions: systemRoleData.teamPermissions,
      reportsAccess: systemRoleData.reportsAccess,
      qualityAccess: systemRoleData.qualityAccess,
      systemConfigAccess: systemRoleData.systemConfigAccess,
      auditAccess: systemRoleData.auditAccess
    });
    setIsSystemRoleDialogOpen(true);
  };

  const getSystemRoleData = (roleId: string) => {
    switch (roleId) {
      case "super-admin":
        return {
          name: "Warehouse Admin",
          description: "Full system access and user management",
          color: "#ef4444",
          inventoryPermissions: "admin",
          ordersPermissions: "admin",
          teamPermissions: "admin",
          reportsAccess: true,
          qualityAccess: true,
          systemConfigAccess: true,
          auditAccess: true
        };
      case "warehouse-manager":
        return {
          name: "Warehouse Manager",
          description: "Manage operations and team members",
          color: "#3b82f6",
          inventoryPermissions: "admin",
          ordersPermissions: "admin",
          teamPermissions: "admin",
          reportsAccess: true,
          qualityAccess: true,
          systemConfigAccess: false,
          auditAccess: false
        };
      case "fulfillment-staff":
        return {
          name: "Warehouse User",
          description: "Basic warehouse operations and inventory",
          color: "#10b981",
          inventoryPermissions: "read",
          ordersPermissions: "read",
          teamPermissions: "none",
          reportsAccess: false,
          qualityAccess: false,
          systemConfigAccess: false,
          auditAccess: false
        };
      default:
        return {
          name: "",
          description: "",
          color: "#747ED1",
          inventoryPermissions: "none",
          ordersPermissions: "none",
          teamPermissions: "none",
          reportsAccess: false,
          qualityAccess: false,
          systemConfigAccess: false,
          auditAccess: false
        };
    }
  };

  const handleSaveRole = async () => {
    try {
      // Validate required fields
      if (!roleFormData.name || !roleFormData.description) {
        toast.error("Please fill in all required fields");
        return;
      }

      setIsLoading(true);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Build permissions array based on form data
      const permissions: Permission[] = [];

      // Add inventory permissions
      if (roleFormData.inventoryPermissions && roleFormData.inventoryPermissions !== "none") {
        permissions.push({
          id: `inventory.${roleFormData.inventoryPermissions}`,
          name: `${roleFormData.inventoryPermissions === "read" ? "View" : roleFormData.inventoryPermissions === "write" ? "Manage" : "Admin"} Inventory`,
          description: `${roleFormData.inventoryPermissions === "read" ? "View inventory levels and locations" : roleFormData.inventoryPermissions === "write" ? "Update inventory levels and locations" : "Full inventory management including configuration"}`,
          category: "Inventory",
          level: roleFormData.inventoryPermissions as "read" | "write" | "admin"
        });
      }

      // Add orders permissions
      if (roleFormData.ordersPermissions && roleFormData.ordersPermissions !== "none") {
        permissions.push({
          id: `orders.${roleFormData.ordersPermissions}`,
          name: `${roleFormData.ordersPermissions === "read" ? "View" : roleFormData.ordersPermissions === "write" ? "Manage" : "Admin"} Orders`,
          description: `${roleFormData.ordersPermissions === "read" ? "View order status and details" : roleFormData.ordersPermissions === "write" ? "Process and update orders" : "Full order management including configuration"}`,
          category: "Orders",
          level: roleFormData.ordersPermissions as "read" | "write" | "admin"
        });
      }

      // Add team permissions
      if (roleFormData.teamPermissions && roleFormData.teamPermissions !== "none") {
        permissions.push({
          id: `team.${roleFormData.teamPermissions}`,
          name: `${roleFormData.teamPermissions === "read" ? "View" : roleFormData.teamPermissions === "write" ? "Manage" : "Admin"} Team`,
          description: `${roleFormData.teamPermissions === "read" ? "View team performance and assignments" : roleFormData.teamPermissions === "write" ? "Assign tasks and manage team members" : "Full team management including hiring"}`,
          category: "Team",
          level: roleFormData.teamPermissions as "read" | "write" | "admin"
        });
      }

      // Add advanced permissions
      if (roleFormData.reportsAccess) {
        permissions.push({
          id: "reports.read",
          name: "View Reports",
          description: "View system reports and analytics",
          category: "Reports",
          level: "read"
        });
      }

      if (roleFormData.qualityAccess) {
        permissions.push({
          id: "quality.write",
          name: "Manage Quality",
          description: "Create and update quality reports",
          category: "Quality",
          level: "write"
        });
      }

      if (roleFormData.systemConfigAccess) {
        permissions.push({
          id: "system.admin",
          name: "System Admin",
          description: "Full system administration access",
          category: "System",
          level: "admin"
        });
      }

      if (roleFormData.auditAccess) {
        permissions.push({
          id: "audit.read",
          name: "View Audit Logs",
          description: "View system audit logs and activity tracking",
          category: "Audit",
          level: "read"
        });
      }

      if (selectedRole) {
        // Update existing role
        const updatedRoles = customRoles.map(r =>
          r.id === selectedRole.id
            ? {
                ...r,
                name: roleFormData.name,
                description: roleFormData.description,
                color: roleFormData.color,
                isDefault: roleFormData.isDefault,
                permissions
              }
            : r
        );
        setCustomRoles(updatedRoles);
        toast.success("Role Updated", {
          description: `${roleFormData.name} has been updated successfully`
        });
      } else {
        // Create new role
        const newRole: CustomRole = {
          id: `ROLE-${Date.now()}`,
          name: roleFormData.name,
          description: roleFormData.description,
          color: roleFormData.color,
          isDefault: roleFormData.isDefault,
          permissions
        };
        setCustomRoles([...customRoles, newRole]);
        toast.success("Role Created", {
          description: `${roleFormData.name} has been created successfully`
        });
      }

      setIsRoleDialogOpen(false);
      setSelectedRole(null);

    } catch (error) {
      toast.error("Error", {
        description: selectedRole ? "Failed to update role" : "Failed to create role"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveSystemRole = async () => {
    try {
      setIsLoading(true);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast.success("System Role Updated", {
        description: `${roleFormData.name} permissions have been updated successfully`
      });

      setIsSystemRoleDialogOpen(false);
      setSelectedSystemRole(null);

    } catch (error) {
      toast.error("Error", {
        description: "Failed to update system role"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSystemRoleFormSubmit = async (formData: Record<string, any>) => {
    try {
      setIsLoading(true);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast.success("System Role Updated", {
        description: `${formData.name} permissions have been updated successfully`
      });

      setIsSystemRoleDialogOpen(false);
      setSelectedSystemRole(null);

    } catch (error) {
      toast.error("Error", {
        description: "Failed to update system role"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewPermissions = (role: CustomRole) => {
    setSelectedRole(role);
    setIsViewPermissionsDialogOpen(true);
  };

  const handleDeleteRole = (role: CustomRole) => {
    // Check if role is being used by any users
    const usersWithRole = users.filter(user => user.customRole?.id === role.id);

    if (usersWithRole.length > 0) {
      toast.error("Cannot Delete Role", {
        description: `This role is assigned to ${usersWithRole.length} user${usersWithRole.length > 1 ? 's' : ''}. Please reassign users before deleting.`
      });
      return;
    }

    setRoleToDelete(role);
    setIsDeleteRoleDialogOpen(true);
  };

  const confirmDeleteRole = () => {
    if (!roleToDelete) return;

    try {
      setCustomRoles(prev => prev.filter(role => role.id !== roleToDelete.id));

      toast.success("Role Deleted", {
        description: `${roleToDelete.name} has been permanently removed from the system`
      });

      setIsDeleteRoleDialogOpen(false);
      setRoleToDelete(null);
    } catch (error) {
      toast.error("Error", {
        description: "Failed to delete role. Please try again."
      });
    }
  };

  const handleBulkAction = (action: string) => {
    if (bulkSelectedUsers.length === 0) {
      toast.warning("No users selected", {
        description: "Please select users to perform bulk actions"
      });
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      switch (action) {
        case "suspend":
          setUsers(prev => prev.map(user =>
            bulkSelectedUsers.includes(user.id) ? { ...user, status: "inactive" } : user
          ));
          break;
        case "activate":
          setUsers(prev => prev.map(user =>
            bulkSelectedUsers.includes(user.id) ? { ...user, status: "active" } : user
          ));
          break;
        case "deactivate":
          setUsers(prev => prev.map(user =>
            bulkSelectedUsers.includes(user.id) ? { ...user, status: "inactive" } : user
          ));
          break;
        case "delete":
          setUsers(prev => prev.filter(user => !bulkSelectedUsers.includes(user.id)));
          break;
      }
      setBulkSelectedUsers([]);
      setIsLoading(false);
      toast.success(`Bulk ${action} completed`, {
        description: `${bulkSelectedUsers.length} users have been ${action}d`
      });
    }, 1500);
  };

  const confirmBulkDelete = () => {
    if (bulkSelectedUsers.length === 0) return;

    setIsLoading(true);
    setTimeout(() => {
      setUsers(prev => prev.filter(user => !bulkSelectedUsers.includes(user.id)));
      const deletedCount = bulkSelectedUsers.length;
      setBulkSelectedUsers([]);
      setIsLoading(false);
      setIsBulkDeleteDialogOpen(false);
      toast.success("Users deleted", {
        description: `${deletedCount} user${deletedCount > 1 ? 's have' : ' has'} been permanently removed`
      });
    }, 1500);
  };

  const handleUserSelect = (userId: string, selected: boolean) => {
    setBulkSelectedUsers(prev =>
      selected
        ? [...prev, userId]
        : prev.filter(id => id !== userId)
    );
  };

  // Check if selected users are active
  const areSelectedUsersActive = () => {
    const selectedUsers = users.filter(user => bulkSelectedUsers.includes(user.id));
    if (selectedUsers.length === 0) return false;
    // Return true if all selected users are active
    return selectedUsers.every(user => user.status === "active");
  };

  const getUserStats = () => {
    const total = users.length;
    const active = users.filter(u => u.status === "active").length;
    const inactive = users.filter(u => u.status === "inactive").length;
    const admins = users.filter(u => u.role === "super-admin").length;

    return { total, active, inactive, admins };
  };

  const stats = getUserStats();

  // Memoize form sections to prevent unnecessary re-renders and dialog instability
  const createUserSections = useMemo(() => getCreateUserFormSections(), [isMobile, users]);
  const editUserSections = useMemo(() =>
    selectedUser ? getEditUserFormSections(selectedUser, editFormData) : [],
    [selectedUser, isMobile, users, editFormData]
  );

  // Restrict access to super-admin only
  if (currentRole !== "super-admin") {
    return (
      <div className="flex items-center justify-center h-full p-8">
        <Card className="max-w-md w-full border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
          <CardContent className="p-8 text-center">
            <Shield className="w-16 h-16 text-red-600 mx-auto mb-6" />
            <h2 className="text-xl font-bold text-red-900 mb-3">Access Restricted</h2>
            <p className="text-red-700 mb-6">
              User Management is only accessible to Warehouse Administrators.
            </p>
            <p className="text-sm text-red-600">
              Current Role: {currentRole === "warehouse-manager" ? "Warehouse Manager" : "Warehouse User"}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <AsyncDataContainer isLoading={pageIsLoading} error={pageError}>
    <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Users className="w-4 h-4 text-white" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
              User Management
            </h1>
            <p className="text-sm text-muted-foreground font-medium leading-tight">
              Manage users, roles, and permissions for the warehouse system
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">

          <Button
            onClick={handleCreateUser}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Total Users</p>
              <p className="text-2xl font-bold text-foreground">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950/30 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Active Users</p>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-950/30 rounded-xl flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Inactive</p>
              <p className="text-2xl font-bold text-muted-foreground">{stats.inactive}</p>
            </div>
            <div className="w-12 h-12 bg-gray-100 dark:bg-muted rounded-xl flex items-center justify-center">
              <UserMinus className="w-6 h-6 text-muted-foreground" />
            </div>
          </div>
        </Card>

        <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Administrators</p>
              <p className="text-2xl font-bold text-purple-600">{stats.admins}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-950/30 rounded-xl flex items-center justify-center">
              <Crown className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <Card className="border border-border/60 shadow-sm">
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="roles">Roles</TabsTrigger>
            </TabsList>

            {/* Users Tab */}
            <TabsContent value="users" className="space-y-4">

              {/* Filters and Search */}
              <div className="flex flex-col sm:flex-row gap-4 ">

                
                <div className="flex items-center w-full">
                  <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search users by name, email, or employee ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex items-center">
                  <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="super-admin">Warehouse Admin</SelectItem>
                      <SelectItem value="warehouse-manager">Warehouse Manager</SelectItem>
                      <SelectItem value="fulfillment-staff">Warehouse User</SelectItem>
                      {customRoles.map(role => (
                        <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 bg-muted p-1 rounded-lg">
                    <Button
                      variant={showActiveOnly ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setShowActiveOnly(true)}
                      className={showActiveOnly ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90" : "hover:bg-muted-foreground/10"}
                    >
                      <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
                      Active
                    </Button>
                    <Button
                      variant={!showActiveOnly ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setShowActiveOnly(false)}
                      className={!showActiveOnly ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90" : "hover:bg-muted-foreground/10"}
                    >
                      <XCircle className="w-3.5 h-3.5 mr-1.5" />
                      Inactive
                    </Button>
                  </div>
                </div>
              </div>

              {/* Bulk Actions */}
              {bulkSelectedUsers.length > 0 && (
                <div className="flex items-center gap-4 p-4 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <span className="text-sm font-medium text-blue-900">
                    {bulkSelectedUsers.length} user(s) selected
                  </span>
                  <div className="flex gap-2 ml-auto">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setIsBulkSuspendDialogOpen(true)}
                    >
                      {areSelectedUsersActive() ? (
                        <>
                          <UserMinus className="w-4 h-4 mr-1" />
                          Deactivate
                        </>
                      ) : (
                        <>
                          <UserCheck className="w-4 h-4 mr-1" />
                          Activate
                        </>
                      )}
                    </Button>

                    <Button size="sm" variant="destructive" onClick={() => setIsBulkDeleteDialogOpen(true)}>
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              )}

              {/* Users Table */}
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted hover:bg-muted">
                      <TableHead>Employee ID</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Login</TableHead>
                      <TableHead className="w-20">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          {/* <input
                            type="checkbox"
                            checked={bulkSelectedUsers.includes(user.id)}
                            onChange={(e) => handleUserSelect(user.id, e.target.checked)}
                            disabled={user.status === "active"}
                            className="rounded disabled:opacity-30 disabled:cursor-not-allowed"
                          /> */}
                          <span className="font-medium text-foreground">{user.employeeId}</span>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <p className="font-medium text-foreground">
                              {user.firstName} {user.lastName}
                            </p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getRoleColor(user.role)} variant="outline">
                            {user.customRole?.name ? (
                              <div className="flex items-center gap-1">
                                <div
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: user.customRole.color }}
                                />
                                {user.customRole.name}
                              </div>
                            ) : (
                              getRoleDisplayName(user)
                            )}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={`${getStatusColor(user.status)} px-0`} variant="secondary">
                            <div className="flex items-center gap-1">
                              {getStatusIcon(user.status)}
                              <span className="capitalize">{user.status}</span>
                            </div>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-muted-foreground">
                            {new Date(user.lastLogin).toLocaleDateString('en-US')}
                          </span>
                        </TableCell>
                        <TableCell>
                          {user.status === "active" ? (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditUser(user)}
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </Button>
                          ) : (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleEditUser(user)}>
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit User
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => handleDeleteUser(user)}
                                  className="text-red-600"
                                >
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete User
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {filteredUsers.length > 0 && (
                <div className="flex items-center justify-between mt-4">
                  <div className="text-sm text-muted-foreground">
                    Showing {startIndex + 1}-{Math.min(endIndex, filteredUsers.length)} of {filteredUsers.length} users
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </Button>
                    <div className="text-sm text-muted-foreground px-2">
                      Page {currentPage} of {totalPages}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="gap-1"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}

              {filteredUsers.length === 0 && (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No Users Found</h3>
                  <p className="text-muted-foreground mb-4">No users match your search criteria.</p>
                  <Button onClick={() => { setSearchTerm(""); setRoleFilter("all"); setStatusFilter("all"); }}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </TabsContent>

            {/* Roles Tab */}
            <TabsContent value="roles" className="space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground">Custom Roles</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">Create and manage custom roles with specific permissions</p>
                </div>
                <Button
                  onClick={handleCreateRole}
                  className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF] hover:from-[#4B7DD8] hover:to-[#3E2D9F] text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Role
                </Button>
              </div>

              {/* Default Roles */}
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Default System Roles</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { role: "super-admin", name: "Warehouse Admin", description: "Full system access and user management", color: "red" },
                    { role: "warehouse-manager", name: "Warehouse Manager", description: "Manage operations and team members", color: "blue" },
                    { role: "fulfillment-staff", name: "Warehouse User", description: "Basic warehouse operations and inventory", color: "green" }
                  ].map((defaultRole) => (
                    <Card key={defaultRole.role} className="border border-border">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <Badge className={getRoleColor(defaultRole.role)} variant="outline">
                            {defaultRole.name}
                          </Badge>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedSystemRole(defaultRole.role);
                                setIsSystemRoleDialogOpen(true);
                              }}
                              className="h-7 w-7 p-0"
                            >
                              <Edit className="w-3 h-3" />
                            </Button>

                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{defaultRole.description}</p>
                        <div className="text-xs text-muted-foreground">
                          Users: {users.filter(u => u.role === defaultRole.role).length}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Custom Roles */}
              {customRoles.length > 0 && (
                <div className="space-y-4 mt-6">
                  <h4 className="font-medium text-foreground">Custom Roles</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {customRoles.map((role) => (
                      <Card key={role.id} className="border-2" style={{ borderColor: role.color }}>
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: role.color }} />
                              <CardTitle className="text-base">{role.name}</CardTitle>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleEditRole(role)}>
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit Role
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleViewPermissions(role)}>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Permissions
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => {
                                    setRoleToDelete(role);
                                    setIsDeleteRoleDialogOpen(true);
                                  }}
                                  className="text-red-600"
                                >
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete Role
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-3">{role.description}</p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{role.permissions.length} permissions</span>
                            <span>Created {new Date((role as any).createdAt || Date.now()).toLocaleDateString()}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {customRoles.length === 0 && (
                <div className="mt-6 text-center py-12 border-2 border-dashed border-border rounded-lg">
                  <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-foreground mb-2">No Custom Roles Yet</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Create custom roles to define specific permissions for your team members
                  </p>
                  <Button
                    onClick={handleCreateRole}
                    className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF] hover:from-[#4B7DD8] hover:to-[#3E2D9F] text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Role
                  </Button>
                </div>
              )}

            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* User Create/Edit Dialog */}
      <Dialog open={isUserDialogOpen} onOpenChange={setIsUserDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-primary" />
              {selectedUser ? "Edit User" : "Create New User"}
            </DialogTitle>
            <DialogDescription>
              {selectedUser ? "Update user details and permissions" : "Add a new user to the warehouse management system"}
            </DialogDescription>
          </DialogHeader>

          <div className="overflow-y-auto flex-1 p-6 space-y-6">
            {/* Basic Information */}
            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                    <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  Basic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name <span className="text-red-500">*</span></Label>
                    <Input
                      id="firstName"
                      value={userFormData.firstName}
                      onChange={(e) => setUserFormData(prev => ({ ...prev, firstName: e.target.value }))}
                      placeholder="Enter first name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name <span className="text-red-500">*</span></Label>
                    <Input
                      id="lastName"
                      value={userFormData.lastName}
                      onChange={(e) => setUserFormData(prev => ({ ...prev, lastName: e.target.value }))}
                      placeholder="Enter last name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address <span className="text-red-500">*</span></Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={userFormData.email}
                      onChange={(e) => setUserFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="user@a2zpos.com"
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="employeeId">Employee ID <span className="text-red-500">*</span></Label>
                    <div className="relative">
                      <IdCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="employeeId"
                        value={userFormData.employeeId}
                        onChange={(e) => setUserFormData(prev => ({ ...prev, employeeId: e.target.value }))}
                        placeholder="EMP-###"
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="phoneNumber"
                        value={userFormData.phoneNumber}
                        onChange={(e) => setUserFormData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                        placeholder="+1-555-0123"
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Role & Permissions */}
            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900/30 dark:to-red-900/30 rounded-lg flex items-center justify-center">
                    <Shield className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                  </div>
                  Role & Permissions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                        <Crown className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium text-blue-900 dark:text-blue-100">User Role</p>
                        <p className="text-xs text-blue-600 dark:text-blue-400">Determines permissions and access level</p>
                      </div>
                    </div>
                    <Select value={userFormData.role} onValueChange={(value) => setUserFormData(prev => ({ ...prev, role: value }))}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fulfillment-staff">Warehouse User</SelectItem>
                        <SelectItem value="warehouse-manager">Warehouse Manager</SelectItem>
                        <SelectItem value="super-admin">Warehouse Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="font-medium text-green-900 dark:text-green-100">Account Status</p>
                        <p className="text-xs text-green-600 dark:text-green-400">User account status</p>
                      </div>
                    </div>
                    <Select value={userFormData.status} onValueChange={(value) => setUserFormData(prev => ({ ...prev, status: value }))}>
                      <SelectTrigger className="w-[140px]">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Status Change Date Field */}
                {(() => {
                  // Determine if status has changed
                  const originalStatus = selectedUser?.status;
                  const currentStatus = userFormData.status;
                  const statusChanged = selectedUser ? currentStatus !== originalStatus : true;
                  const hasExistingDate = selectedUser ? !!selectedUser.statusChangeDate : false;

                  // Determine date field label based on status and date existence
                  let dateLabel = "Status Change Date";
                  let dateDescription = "Date will be recorded when account status is changed";

                  if (!selectedUser) {
                    // New user - always "Start Date"
                    dateLabel = "Start Date";
                    dateDescription = "Start date for this user";
                  } else if (statusChanged) {
                    // Existing user with status change
                    if (originalStatus === "active" && currentStatus === "inactive") {
                      dateLabel = "Last Date";
                      dateDescription = "Last working date for this user";
                    } else if (originalStatus === "inactive" && currentStatus === "active") {
                      dateLabel = "Rejoining Date";
                      dateDescription = "Date when user rejoins";
                    }
                  } else {
                    // Existing user without status change
                    if (currentStatus === "active") {
                      dateLabel = "Start Date";
                      dateDescription = "Start date for this user";
                    } else {
                      // Inactive user - show Last Date
                      dateLabel = "Last Date";
                      dateDescription = "Last working date for this user";
                    }
                  }

                  const isDateRequired = !selectedUser || statusChanged;
                  const isDateDisabled = !!(selectedUser && !statusChanged);

                  return (
                    <div className={`p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg ${isDateDisabled ? 'opacity-60' : ''}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                            <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <p className="font-medium text-blue-900 dark:text-blue-100">
                              {dateLabel} {isDateRequired && <span className="text-red-500">*</span>}
                            </p>
                            <p className="text-xs text-blue-600 dark:text-blue-400">{dateDescription}</p>
                          </div>
                        </div>
                        <Input
                          type="date"
                          value={userFormData.statusChangeDate}
                          onChange={(e) => setUserFormData(prev => ({ ...prev, statusChangeDate: e.target.value }))}
                          disabled={isDateDisabled}
                          className="w-[160px]"
                        />
                      </div>
                    </div>
                  );
                })()}
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg flex items-center justify-center">
                    <Lock className="h-4 w-4 text-green-600 dark:text-green-400" />
                  </div>
                  Security Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="temporaryPassword">
                    {selectedUser ? "New Temporary Password" : "Temporary Password"} {!selectedUser && <span className="text-red-500">*</span>}
                  </Label>
                  <div className="relative">
                    <Input
                      id="temporaryPassword"
                      type={showPassword ? "text" : "password"}
                      value={userFormData.temporaryPassword}
                      onChange={(e) => setUserFormData(prev => ({ ...prev, temporaryPassword: e.target.value }))}
                      placeholder={selectedUser ? "Leave blank to keep current password" : "Min 8 characters"}
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {selectedUser ? "Optional - Provide a new temporary password if user needs to reset" : "User will be required to change this on first login"}
                  </p>
                </div>

                <div className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
                      <RefreshCw className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="font-medium text-purple-900 dark:text-purple-100">
                        {selectedUser ? "Require Password Change on Next Login" : "Require Password Change on First Login"}
                      </p>
                      <p className="text-xs text-purple-600 dark:text-purple-400">Force user to set a new password</p>
                    </div>
                  </div>
                  <Switch
                    checked={userFormData.requirePasswordChange}
                    onCheckedChange={(checked) => setUserFormData(prev => ({ ...prev, requirePasswordChange: checked }))}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Fixed Footer */}
          <div className="flex items-center justify-end px-6 py-4 border-t">
            <Button
              onClick={handleUserFormSubmit}
              disabled={isLoading}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
            >
              <Save className="w-4 h-4 mr-2" />
              {isLoading ? "Saving..." : (selectedUser ? "Update and Send Link" : "Create and Send Link")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Role Create/Edit Dialog */}
      <Dialog open={isRoleDialogOpen} onOpenChange={setIsRoleDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              {selectedRole ? "Edit Role" : "Create New Role"}
            </DialogTitle>
            <DialogDescription>
              {selectedRole ? "Update role permissions and details" : "Define a new role with specific permissions"}
            </DialogDescription>
          </DialogHeader>

          <div className="overflow-y-auto flex-1">
            <div className="p-6 space-y-6">
              {/* Basic Information */}
              <Card className="border-border/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                      <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    Role Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="roleName" className="text-sm font-medium">
                      Role Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="roleName"
                      value={roleFormData.name}
                      onChange={(e) => setRoleFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Inventory Specialist"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="roleDescription" className="text-sm font-medium">
                      Description <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="roleDescription"
                      value={roleFormData.description}
                      onChange={(e) => setRoleFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe the role's purpose and responsibilities..."
                      rows={3}
                      className="resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="roleColor" className="text-sm font-medium">
                        Display Color <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={roleFormData.color}
                        onValueChange={(value) => setRoleFormData(prev => ({ ...prev, color: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select color" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="#747ED1">Primary Blue</SelectItem>
                          <SelectItem value="#10b981">Green</SelectItem>
                          <SelectItem value="#3b82f6">Blue</SelectItem>
                          <SelectItem value="#8b5cf6">Purple</SelectItem>
                          <SelectItem value="#f59e0b">Orange</SelectItem>
                          <SelectItem value="#ef4444">Red</SelectItem>
                          <SelectItem value="#6b7280">Gray</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
                          <Crown className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <p className="font-medium text-purple-900 dark:text-purple-100 text-sm">Default Role</p>
                          <p className="text-xs text-purple-600 dark:text-purple-400">Auto-assign to new users</p>
                        </div>
                      </div>
                      <Switch
                        checked={roleFormData.isDefault}
                        onCheckedChange={(checked) => setRoleFormData(prev => ({ ...prev, isDefault: checked }))}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Permissions Configuration */}
              <Card className="border-border/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900/30 dark:to-red-900/30 rounded-lg flex items-center justify-center">
                      <Shield className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                    </div>
                    Permissions Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Inventory Permissions */}
                  <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                        <Settings className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium text-blue-900 dark:text-blue-100">Inventory Permissions</p>
                        <p className="text-xs text-blue-600 dark:text-blue-400">Manage inventory levels and locations</p>
                      </div>
                    </div>
                    <RadioGroup
                      value={roleFormData.inventoryPermissions}
                      onValueChange={(value) => setRoleFormData(prev => ({ ...prev, inventoryPermissions: value }))}
                      className="space-y-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="none" id="inv-none" />
                        <Label htmlFor="inv-none" className="text-sm">No Access</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="read" id="inv-read" />
                        <Label htmlFor="inv-read" className="text-sm">Read Only - View inventory levels and locations</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="write" id="inv-write" />
                        <Label htmlFor="inv-write" className="text-sm">Read/Write - Update inventory levels and locations</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="admin" id="inv-admin" />
                        <Label htmlFor="inv-admin" className="text-sm">Full Admin - Complete inventory management</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Orders Permissions */}
                  <div className="p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
                        <FileText className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="font-medium text-purple-900 dark:text-purple-100">Orders Permissions</p>
                        <p className="text-xs text-purple-600 dark:text-purple-400">Process and manage orders</p>
                      </div>
                    </div>
                    <RadioGroup
                      value={roleFormData.ordersPermissions}
                      onValueChange={(value) => setRoleFormData(prev => ({ ...prev, ordersPermissions: value }))}
                      className="space-y-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="none" id="ord-none" />
                        <Label htmlFor="ord-none" className="text-sm">No Access</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="read" id="ord-read" />
                        <Label htmlFor="ord-read" className="text-sm">Read Only - View order status and details</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="write" id="ord-write" />
                        <Label htmlFor="ord-write" className="text-sm">Read/Write - Process and update orders</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="admin" id="ord-admin" />
                        <Label htmlFor="ord-admin" className="text-sm">Full Admin - Complete order management</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Team Permissions */}
                  <div className="p-4 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div>
                        <p className="font-medium text-indigo-900 dark:text-indigo-100">Team Management</p>
                        <p className="text-xs text-indigo-600 dark:text-indigo-400">Manage team members and assignments</p>
                      </div>
                    </div>
                    <RadioGroup
                      value={roleFormData.teamPermissions}
                      onValueChange={(value) => setRoleFormData(prev => ({ ...prev, teamPermissions: value }))}
                      className="space-y-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="none" id="team-none" />
                        <Label htmlFor="team-none" className="text-sm">No Access</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="read" id="team-read" />
                        <Label htmlFor="team-read" className="text-sm">Read Only - View team performance</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="write" id="team-write" />
                        <Label htmlFor="team-write" className="text-sm">Read/Write - Assign tasks and manage members</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="admin" id="team-admin" />
                        <Label htmlFor="team-admin" className="text-sm">Full Admin - Complete team management</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </CardContent>
              </Card>

              {/* Advanced Permissions */}
              <Card className="border-border/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg flex items-center justify-center">
                      <Zap className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                    Advanced Permissions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                        <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium text-blue-900 dark:text-blue-100">Reports & Analytics</p>
                        <p className="text-xs text-blue-600 dark:text-blue-400">Access to system reports and analytics</p>
                      </div>
                    </div>
                    <Switch
                      checked={roleFormData.reportsAccess}
                      onCheckedChange={(checked) => setRoleFormData(prev => ({ ...prev, reportsAccess: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/50 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                      </div>
                      <div>
                        <p className="font-medium text-orange-900 dark:text-orange-100">Quality Management</p>
                        <p className="text-xs text-orange-600 dark:text-orange-400">Access to quality control features</p>
                      </div>
                    </div>
                    <Switch
                      checked={roleFormData.qualityAccess}
                      onCheckedChange={(checked) => setRoleFormData(prev => ({ ...prev, qualityAccess: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
                        <Settings className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="font-medium text-purple-900 dark:text-purple-100">System Configuration</p>
                        <p className="text-xs text-purple-600 dark:text-purple-400">Access to system settings</p>
                      </div>
                    </div>
                    <Switch
                      checked={roleFormData.systemConfigAccess}
                      onCheckedChange={(checked) => setRoleFormData(prev => ({ ...prev, systemConfigAccess: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center">
                        <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div>
                        <p className="font-medium text-indigo-900 dark:text-indigo-100">Audit Logs</p>
                        <p className="text-xs text-indigo-600 dark:text-indigo-400">Access to audit logs and activity tracking</p>
                      </div>
                    </div>
                    <Switch
                      checked={roleFormData.auditAccess}
                      onCheckedChange={(checked) => setRoleFormData(prev => ({ ...prev, auditAccess: checked }))}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Fixed Footer */}
          <div className="flex items-center justify-end px-6 py-4 border-t">
            <Button
              onClick={handleSaveRole}
              disabled={isLoading}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
            >
              <Save className="w-4 h-4 mr-2" />
              {selectedRole ? "Update Role" : "Create Role"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* System Role Edit Dialog */}
      {selectedSystemRole && (
        <Dialog open={isSystemRoleDialogOpen} onOpenChange={setIsSystemRoleDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Edit System Role
              </DialogTitle>
              <DialogDescription>
                Update system role permissions and details
              </DialogDescription>
            </DialogHeader>

            <div className="overflow-y-auto flex-1">
              <div className="p-6 space-y-6">
                {/* Basic Information */}
                <Card className="border-border/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                        <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      Role Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="sysRoleName" className="text-sm font-medium">
                        Role Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="sysRoleName"
                        value={roleFormData.name}
                        onChange={(e) => setRoleFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Inventory Specialist"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sysRoleDescription" className="text-sm font-medium">
                        Description <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="sysRoleDescription"
                        value={roleFormData.description}
                        onChange={(e) => setRoleFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Describe the role's purpose and responsibilities..."
                        rows={3}
                        className="resize-none"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Permissions Configuration */}
                <Card className="border-border/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900/30 dark:to-red-900/30 rounded-lg flex items-center justify-center">
                        <Shield className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                      </div>
                      Permissions Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Inventory Permissions */}
                    <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                          <Settings className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <p className="font-medium text-blue-900 dark:text-blue-100">Inventory Permissions</p>
                          <p className="text-xs text-blue-600 dark:text-blue-400">Manage inventory levels and locations</p>
                        </div>
                      </div>
                      <RadioGroup
                        value={roleFormData.inventoryPermissions}
                        onValueChange={(value) => setRoleFormData(prev => ({ ...prev, inventoryPermissions: value }))}
                        className="space-y-2"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="none" id="sys-inv-none" />
                          <Label htmlFor="sys-inv-none" className="text-sm">No Access</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="read" id="sys-inv-read" />
                          <Label htmlFor="sys-inv-read" className="text-sm">Read Only - View inventory levels and locations</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="write" id="sys-inv-write" />
                          <Label htmlFor="sys-inv-write" className="text-sm">Read/Write - Update inventory levels and locations</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="admin" id="sys-inv-admin" />
                          <Label htmlFor="sys-inv-admin" className="text-sm">Full Admin - Complete inventory management</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Orders Permissions */}
                    <div className="p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
                          <FileText className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <p className="font-medium text-purple-900 dark:text-purple-100">Orders Permissions</p>
                          <p className="text-xs text-purple-600 dark:text-purple-400">Process and manage orders</p>
                        </div>
                      </div>
                      <RadioGroup
                        value={roleFormData.ordersPermissions}
                        onValueChange={(value) => setRoleFormData(prev => ({ ...prev, ordersPermissions: value }))}
                        className="space-y-2"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="none" id="sys-ord-none" />
                          <Label htmlFor="sys-ord-none" className="text-sm">No Access</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="read" id="sys-ord-read" />
                          <Label htmlFor="sys-ord-read" className="text-sm">Read Only - View order status and details</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="write" id="sys-ord-write" />
                          <Label htmlFor="sys-ord-write" className="text-sm">Read/Write - Process and update orders</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="admin" id="sys-ord-admin" />
                          <Label htmlFor="sys-ord-admin" className="text-sm">Full Admin - Complete order management</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Team Permissions */}
                    <div className="p-4 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center">
                          <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div>
                          <p className="font-medium text-indigo-900 dark:text-indigo-100">Team Management</p>
                          <p className="text-xs text-indigo-600 dark:text-indigo-400">Manage team members and assignments</p>
                        </div>
                      </div>
                      <RadioGroup
                        value={roleFormData.teamPermissions}
                        onValueChange={(value) => setRoleFormData(prev => ({ ...prev, teamPermissions: value }))}
                        className="space-y-2"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="none" id="sys-team-none" />
                          <Label htmlFor="sys-team-none" className="text-sm">No Access</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="read" id="sys-team-read" />
                          <Label htmlFor="sys-team-read" className="text-sm">Read Only - View team performance</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="write" id="sys-team-write" />
                          <Label htmlFor="sys-team-write" className="text-sm">Read/Write - Assign tasks and manage members</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="admin" id="sys-team-admin" />
                          <Label htmlFor="sys-team-admin" className="text-sm">Full Admin - Complete team management</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </CardContent>
                </Card>

                {/* Advanced Permissions */}
                <Card className="border-border/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg flex items-center justify-center">
                        <Zap className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      Advanced Permissions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                          <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <p className="font-medium text-blue-900 dark:text-blue-100">Reports & Analytics</p>
                          <p className="text-xs text-blue-600 dark:text-blue-400">Access to system reports and analytics</p>
                        </div>
                      </div>
                      <Switch
                        checked={roleFormData.reportsAccess}
                        onCheckedChange={(checked) => setRoleFormData(prev => ({ ...prev, reportsAccess: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/50 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                        </div>
                        <div>
                          <p className="font-medium text-orange-900 dark:text-orange-100">Quality Management</p>
                          <p className="text-xs text-orange-600 dark:text-orange-400">Access to quality control features</p>
                        </div>
                      </div>
                      <Switch
                        checked={roleFormData.qualityAccess}
                        onCheckedChange={(checked) => setRoleFormData(prev => ({ ...prev, qualityAccess: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
                          <Settings className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <p className="font-medium text-purple-900 dark:text-purple-100">System Configuration</p>
                          <p className="text-xs text-purple-600 dark:text-purple-400">Access to system settings</p>
                        </div>
                      </div>
                      <Switch
                        checked={roleFormData.systemConfigAccess}
                        onCheckedChange={(checked) => setRoleFormData(prev => ({ ...prev, systemConfigAccess: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center">
                          <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div>
                          <p className="font-medium text-indigo-900 dark:text-indigo-100">Audit Logs</p>
                          <p className="text-xs text-indigo-600 dark:text-indigo-400">Access to audit logs and activity tracking</p>
                        </div>
                      </div>
                      <Switch
                        checked={roleFormData.auditAccess}
                        onCheckedChange={(checked) => setRoleFormData(prev => ({ ...prev, auditAccess: checked }))}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Fixed Footer */}
            <div className="flex items-center justify-end px-6 py-4 border-t">
              <Button
                onClick={handleSaveSystemRole}
                disabled={isLoading}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              >
                <Save className="w-4 h-4 mr-2" />
                Update Role
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}


      {/* View Permissions Dialog */}
      {selectedRole && (
        <Dialog open={isViewPermissionsDialogOpen} onOpenChange={setIsViewPermissionsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                {selectedRole.name} Permissions
              </DialogTitle>
              <DialogDescription>
                View all permissions and access levels for this role
              </DialogDescription>
            </DialogHeader>

            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              {/* Role Overview */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground mb-1 truncate">{selectedRole.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{selectedRole.description}</p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className="text-xs text-muted-foreground mb-1">Total Permissions</p>
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-sm font-semibold rounded-full">
                      {selectedRole.permissions.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Permissions by Category */}
              {selectedRole.permissions.length > 0 ? (
                <div className="space-y-4">
                  {Object.entries(
                    selectedRole.permissions.reduce((acc, permission) => {
                      const category = permission.category || 'General';
                      if (!acc[category]) acc[category] = [];
                      acc[category].push(permission);
                      return acc;
                    }, {} as Record<string, Permission[]>)
                  ).map(([category, permissions]) => (
                    <div key={category} className="border rounded-lg">
                      <div className="bg-muted px-4 py-3 border-b rounded-t-lg">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-foreground">{category}</h4>
                          <span className="text-xs text-muted-foreground bg-card px-2 py-1 rounded-full border">
                            {permissions.length} permission{permissions.length > 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>
                      <div className="p-4 space-y-3">
                        {permissions.map((permission) => (
                          <div key={permission.id} className="flex items-start gap-3 p-3 bg-card rounded-lg border border-border">
                            <div className="flex-shrink-0 mt-0.5">
                              {permission.level === 'admin' && (
                                <div className="w-2 h-2 bg-transparent dark:bg-red-950/200 rounded-full" title="Admin Level" />
                              )}
                              {permission.level === 'write' && (
                                <div className="w-2 h-2 bg-transparent dark:bg-orange-950/200 rounded-full" title="Write Level" />
                              )}
                              {permission.level === 'read' && (
                                <div className="w-2 h-2 bg-transparent dark:bg-green-950/200 rounded-full" title="Read Level" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h5 className="font-medium text-foreground text-sm truncate">{permission.name}</h5>
                                <Badge
                                  variant="outline"
                                  className={`text-xs px-2 py-0.5 ${
                                    permission.level === 'admin'
                                      ? 'bg-transparent dark:bg-red-950/20 text-red-700 border-red-200 dark:border-red-800'
                                      : permission.level === 'write'
                                      ? 'bg-transparent dark:bg-orange-950/20 text-orange-700 border-orange-200 dark:border-orange-800'
                                      : 'bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800'
                                  }`}
                                >
                                  {permission.level.toUpperCase()}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground leading-relaxed">{permission.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">No permissions assigned to this role</p>
                </div>
              )}

              {/* Role Usage */}
              <div className="bg-muted p-4 rounded-lg border">
                <h4 className="font-medium text-foreground mb-2">Role Usage</h4>
                <p className="text-sm text-muted-foreground">
                  This role is currently assigned to{' '}
                  <span className="font-semibold">
                    {users.filter(user => user.customRole?.id === selectedRole.id).length}
                  </span>{' '}
                  user{users.filter(user => user.customRole?.id === selectedRole.id).length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>

            {/* Fixed Footer */}
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button variant="outline" onClick={() => setIsViewPermissionsDialogOpen(false)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  setIsViewPermissionsDialogOpen(false);
                  handleEditRole(selectedRole);
                }}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Role
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Role Confirmation Dialog */}
      {roleToDelete && (
        <Dialog open={isDeleteRoleDialogOpen} onOpenChange={setIsDeleteRoleDialogOpen}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                Delete Role
              </DialogTitle>
              <DialogDescription className="text-left">
                Are you sure you want to delete the <strong>{roleToDelete.name}</strong> role?
                This action cannot be undone.
              </DialogDescription>
            </DialogHeader>

            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              {/* Role Info */}
              <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
                <div className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: roleToDelete.color }}
                  >
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-red-900 dark:text-red-100">{roleToDelete.name}</p>
                    <p className="text-xs text-red-700 dark:text-red-300 mt-1">{roleToDelete.description}</p>
                    <p className="text-xs text-red-600 dark:text-red-400 mt-2">
                      {roleToDelete.permissions.length} permission{roleToDelete.permissions.length !== 1 ? 's' : ''} will be removed
                    </p>
                  </div>
                </div>
              </div>

              {/* Warning */}
              <Alert className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <AlertDescription className="text-amber-800 dark:text-amber-200">
                  Make sure no users are currently assigned to this role before deletion.
                </AlertDescription>
              </Alert>
            </div>

            {/* Fixed Footer */}
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                variant="destructive"
                onClick={confirmDeleteRole}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Role
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete User Confirmation Dialog */}
      {isDeleteDialogOpen && selectedUser && (
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                Delete User
              </DialogTitle>
              <DialogDescription className="text-left">
                Are you sure you want to delete this user? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>

            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              {/* User Info */}
              <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-red-900 dark:text-red-100">
                      {selectedUser.firstName} {selectedUser.lastName}
                    </p>
                    <p className="text-xs text-red-700 dark:text-red-300 mt-0.5">{selectedUser.email}</p>
                    <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                      Employee ID: {selectedUser.employeeId}
                    </p>
                  </div>
                </div>
              </div>

              {/* Warning */}
              <Alert className="border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <AlertDescription className="text-amber-800 dark:text-amber-200">
                  This will remove all user data, permissions, and activity history.
                </AlertDescription>
              </Alert>
            </div>

            {/* Fixed Footer */}
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                variant="destructive"
                onClick={() => {
                  setUsers(prev => prev.filter(u => u.id !== selectedUser.id));
                  setIsDeleteDialogOpen(false);
                  setSelectedUser(null);
                  toast.success("User Deleted", {
                    description: `${selectedUser.firstName} ${selectedUser.lastName} has been removed from the system`
                  });
                }}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete User
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Suspend/Activate User Confirmation Dialog */}
      {isSuspendDialogOpen && userToSuspend && (
        <Dialog open={isSuspendDialogOpen} onOpenChange={setIsSuspendDialogOpen}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                {userToSuspend.status === "active" ? (
                  <Lock className="w-5 h-5 text-orange-600" />
                ) : (
                  <Unlock className="w-5 h-5 text-green-600" />
                )}
                {userToSuspend.status === "active" ? "Deactivate User" : "Activate User"}
              </DialogTitle>
              <DialogDescription className="text-left">
                {userToSuspend.status === "active"
                  ? "Are you sure you want to deactivate this user?"
                  : "Are you sure you want to activate this user?"}
              </DialogDescription>
            </DialogHeader>

            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              {/* User Info */}
              <div className={`p-4 rounded-lg border ${
                userToSuspend.status === "active"
                  ? "bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800"
                  : "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800"
              }`}>
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    userToSuspend.status === "active"
                      ? "bg-orange-100 dark:bg-orange-900/30"
                      : "bg-green-100 dark:bg-green-900/30"
                  }`}>
                    <Users className={`w-5 h-5 ${
                      userToSuspend.status === "active" ? "text-orange-600" : "text-green-600"
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${
                      userToSuspend.status === "active"
                        ? "text-orange-900 dark:text-orange-100"
                        : "text-green-900 dark:text-green-100"
                    }`}>
                      {userToSuspend.firstName} {userToSuspend.lastName}
                    </p>
                    <p className={`text-xs mt-0.5 ${
                      userToSuspend.status === "active"
                        ? "text-orange-700 dark:text-orange-300"
                        : "text-green-700 dark:text-green-300"
                    }`}>{userToSuspend.email}</p>
                    <p className={`text-xs mt-1 ${
                      userToSuspend.status === "active"
                        ? "text-orange-600 dark:text-orange-400"
                        : "text-green-600 dark:text-green-400"
                    }`}>
                      Current Status: <span className="font-medium capitalize">{userToSuspend.status}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Fixed Footer */}
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                variant={userToSuspend.status === "active" ? "destructive" : "default"}
                onClick={() => {
                  handleSuspendUser(userToSuspend.id);
                  setIsSuspendDialogOpen(false);
                  setUserToSuspend(null);
                }}
                className={userToSuspend.status !== "active"
                  ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                  : ""}
              >
                {userToSuspend.status === "active" ? (
                  <>
                    <Lock className="w-4 h-4 mr-2" />
                    Deactivate User
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4 mr-2" />
                    Activate User
                  </>
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Bulk Suspend/Activate Confirmation Dialog */}
      <Dialog open={isBulkSuspendDialogOpen} onOpenChange={setIsBulkSuspendDialogOpen}>
        <DialogContent className="max-w-md p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              {areSelectedUsersActive() ? (
                <Lock className="w-5 h-5 text-orange-600" />
              ) : (
                <Unlock className="w-5 h-5 text-green-600" />
              )}
              {areSelectedUsersActive() ? "Deactivate Users" : "Activate Users"}
            </DialogTitle>
            <DialogDescription className="text-left">
              {areSelectedUsersActive()
                ? `Are you sure you want to deactivate ${bulkSelectedUsers.length} user${bulkSelectedUsers.length > 1 ? 's' : ''}?`
                : `Are you sure you want to activate ${bulkSelectedUsers.length} user${bulkSelectedUsers.length > 1 ? 's' : ''}?`}
            </DialogDescription>
          </DialogHeader>

          <div className="overflow-y-auto flex-1 p-6 space-y-6">
            <div className={`p-4 rounded-lg border ${
              areSelectedUsersActive()
                ? "bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800"
                : "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800"
            }`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  areSelectedUsersActive()
                    ? "bg-orange-100 dark:bg-orange-900/30"
                    : "bg-green-100 dark:bg-green-900/30"
                }`}>
                  <Users className={`w-5 h-5 ${
                    areSelectedUsersActive() ? "text-orange-600" : "text-green-600"
                  }`} />
                </div>
                <p className={`text-sm font-medium ${
                  areSelectedUsersActive()
                    ? "text-orange-900 dark:text-orange-100"
                    : "text-green-900 dark:text-green-100"
                }`}>
                  {bulkSelectedUsers.length} user{bulkSelectedUsers.length > 1 ? 's' : ''} selected
                </p>
              </div>
            </div>
          </div>

          {/* Fixed Footer */}
          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
            <Button variant="outline" onClick={() => setIsBulkSuspendDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              variant={areSelectedUsersActive() ? "destructive" : "default"}
              onClick={() => {
                handleBulkAction(areSelectedUsersActive() ? "deactivate" : "activate");
                setIsBulkSuspendDialogOpen(false);
              }}
              disabled={isLoading}
              className={!areSelectedUsersActive()
                ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                : ""}
            >
              {areSelectedUsersActive() ? (
                <>
                  <Lock className="w-4 h-4 mr-2" />
                  {isLoading ? "Deactivating..." : "Deactivate Users"}
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4 mr-2" />
                  {isLoading ? "Activating..." : "Activate Users"}
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Bulk Delete Confirmation Dialog */}
      <Dialog open={isBulkDeleteDialogOpen} onOpenChange={setIsBulkDeleteDialogOpen}>
        <DialogContent className="max-w-md p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              Delete Users
            </DialogTitle>
            <DialogDescription className="text-left">
              Are you sure you want to delete {bulkSelectedUsers.length} user{bulkSelectedUsers.length > 1 ? 's' : ''}?
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="overflow-y-auto flex-1 p-6 space-y-6">
            <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-red-600" />
                </div>
                <p className="text-sm font-medium text-red-900 dark:text-red-100">
                  {bulkSelectedUsers.length} user{bulkSelectedUsers.length > 1 ? 's' : ''} will be permanently deleted
                </p>
              </div>
            </div>

            <Alert className="border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <AlertDescription className="text-amber-800 dark:text-amber-200">
                This will remove all user data, permissions, and activity history.
              </AlertDescription>
            </Alert>
          </div>

          {/* Fixed Footer */}
          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
            <Button variant="outline" onClick={() => setIsBulkDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmBulkDelete}
              disabled={isLoading}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              {isLoading ? "Deleting..." : "Delete Users"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
    </AsyncDataContainer>
  );
}
