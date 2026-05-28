import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  User, 
  Mail, 
  Phone, 
  Building, 
  Shield, 
  Key, 
  AlertTriangle, 
  CheckCircle, 
  X,
  Save,
  UserPlus,
  Eye,
  EyeOff,
  AlertCircle,
  Info,
  Zap,
  Edit
} from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Checkbox } from "../../ui/checkbox";
import { Badge } from "../../ui/badge";
import { Alert, AlertDescription } from "../../ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { UserRole } from "../../../App";
import { toast } from "sonner";

interface UserData {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole | string;
  status: "active" | "suspended" | "pending" | "inactive";
  department: string;
  phoneNumber: string;
  emergencyContact: string;
  employeeId: string;
  permissions: string[];
  customRole?: string;
  password?: string;
  confirmPassword?: string;
  sendWelcomeEmail: boolean;
  requirePasswordChange: boolean;
}

interface CustomRole {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  color: string;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
  level: "read" | "write" | "admin";
}

interface RoleData {
  id?: string;
  name: string;
  description: string;
  color: string;
  permissions: string[];
  isDefault: boolean;
}

type UserManagementMode = "create-user" | "edit-user" | "create-role" | "edit-role" | "manage-users" | "manage-roles" | "bulk-operations" | "security-settings" | "user-activity" | "permissions-matrix" | "audit-trail" | null;

interface UserManagementFlowProps {
  currentRole: UserRole;
  onBack: () => void;
  onClose: () => void;
}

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
  { id: "system.admin", name: "System Admin", description: "Full system administration access", category: "System", level: "admin" },
  { id: "audit.read", name: "View Audit Logs", description: "View system audit logs", category: "Audit", level: "read" },
  { id: "users.admin", name: "User Management", description: "Manage users and permissions", category: "Users", level: "admin" }
];

const mockCustomRoles: CustomRole[] = [
  {
    id: "ROLE-001",
    name: "Quality Inspector",
    description: "Quality control and inspection specialist",
    permissions: [
      { id: "quality.read", name: "View Quality", description: "View quality reports and metrics", category: "Quality", level: "read" },
      { id: "quality.write", name: "Manage Quality", description: "Create and update quality reports", category: "Quality", level: "write" },
      { id: "inventory.read", name: "View Inventory", description: "View inventory levels and locations", category: "Inventory", level: "read" }
    ],
    color: "#10b981"
  },
  {
    id: "ROLE-002",
    name: "Shift Lead",
    description: "Team leader for specific shifts",
    permissions: [
      { id: "team.read", name: "View Team", description: "View team performance and assignments", category: "Team", level: "read" },
      { id: "team.write", name: "Manage Team", description: "Assign tasks and manage team members", category: "Team", level: "write" }
    ],
    color: "#3b82f6"
  }
];

export function UserManagementFlow({
  currentRole,
  onBack,
  onClose
}: UserManagementFlowProps) {
  const [mode, setMode] = useState<UserManagementMode>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  // User form state
  const [userForm, setUserForm] = useState<UserData>({
    firstName: "",
    lastName: "",
    email: "",
    role: "fulfillment-staff",
    status: "active",
    department: "",
    phoneNumber: "",
    emergencyContact: "",
    employeeId: "",
    permissions: [],
    password: "",
    confirmPassword: "",
    sendWelcomeEmail: true,
    requirePasswordChange: true
  });

  // Role form state
  const [roleForm, setRoleForm] = useState<RoleData>({
    name: "",
    description: "",
    color: "#3b82f6",
    permissions: [],
    isDefault: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState("basic");
  const [permissionConflicts, setPermissionConflicts] = useState<string[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);

  const getTitle = () => {
    switch (mode) {
      case "create-user": return "Create New User";
      case "edit-user": return "Edit User";
      case "create-role": return "Create New Role";
      case "edit-role": return "Edit Role";
      case "manage-users": return "Manage Users";
      case "manage-roles": return "Manage Roles";
      case "bulk-operations": return "Bulk Operations";
      case "security-settings": return "Security Settings";
      case "user-activity": return "User Activity";
      case "permissions-matrix": return "Permissions Matrix";
      case "audit-trail": return "Audit Trail";
      default: return "User Management";
    }
  };

  const getDescription = () => {
    switch (mode) {
      case "create-user": return "Add a new user account with appropriate permissions";
      case "edit-user": return "Update user information and permissions";
      case "create-role": return "Define a new role with custom permissions";
      case "edit-role": return "Modify role permissions and settings";
      case "manage-users": return "View and manage all user accounts";
      case "manage-roles": return "Configure roles and permissions";
      case "bulk-operations": return "Import, export, and batch update users";
      case "security-settings": return "Configure security policies and rules";
      case "user-activity": return "Monitor user sessions and activity logs";
      case "permissions-matrix": return "View comprehensive role permissions overview";
      case "audit-trail": return "Track all user management changes and actions";
      default: return "Manage users and roles";
    }
  };

  // Validation functions
  const validateUserForm = () => {
    const newErrors: Record<string, string> = {};

    if (!userForm.firstName.trim()) newErrors.firstName = "First name is required";
    if (!userForm.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!userForm.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(userForm.email)) newErrors.email = "Invalid email format";
    if (!userForm.employeeId.trim()) newErrors.employeeId = "Employee ID is required";
    if (!userForm.department.trim()) newErrors.department = "Department is required";
    if (!userForm.phoneNumber.trim()) newErrors.phoneNumber = "Phone number is required";

    // Password validation for new users
    if (mode === "create-user") {
      if (!userForm.password) newErrors.password = "Password is required";
      else if (userForm.password.length < 8) newErrors.password = "Password must be at least 8 characters";
      if (userForm.password !== userForm.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    }

    // Email uniqueness check (mock)
    if (userForm.email === "existing@a2zpos.com") {
      newErrors.email = "This email is already in use";
    }

    // Employee ID uniqueness check (mock)
    if (userForm.employeeId === "EMP-999") {
      newErrors.employeeId = "This employee ID is already in use";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateRoleForm = () => {
    const newErrors: Record<string, string> = {};

    if (!roleForm.name.trim()) newErrors.name = "Role name is required";
    if (!roleForm.description.trim()) newErrors.description = "Role description is required";
    if (roleForm.permissions.length === 0) newErrors.permissions = "At least one permission is required";

    // Role name uniqueness check (mock)
    if (roleForm.name.toLowerCase() === "existing role") {
      newErrors.name = "This role name already exists";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Check for permission conflicts
  useEffect(() => {
    if (mode === "create-user" || mode === "edit-user") {
      const conflicts: string[] = [];
      
      // Check for admin permissions without proper role
      if (userForm.permissions.includes("system.admin") && userForm.role !== "super-admin") {
        conflicts.push("System admin permissions require Warehouse Admin role");
      }
      
      if (userForm.permissions.includes("users.admin") && userForm.role !== "super-admin") {
        conflicts.push("User management permissions require Warehouse Admin role");
      }

      // Check for write permissions without read permissions
      const writePermissions = userForm.permissions.filter(p => p.includes(".write"));
      writePermissions.forEach(writePerm => {
        const readPerm = writePerm.replace(".write", ".read");
        if (!userForm.permissions.includes(readPerm)) {
          conflicts.push(`${writePerm} requires ${readPerm}`);
        }
      });

      setPermissionConflicts(conflicts);
    }
  }, [userForm.permissions, userForm.role, mode]);

  const handleUserSubmit = async () => {
    if (!validateUserForm()) return;

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    
    toast.success(
      mode === "create-user" ? "User created successfully" : "User updated successfully",
      {
        description: mode === "create-user" 
          ? `${userForm.firstName} ${userForm.lastName} has been added to the system`
          : `${userForm.firstName} ${userForm.lastName}'s information has been updated`
      }
    );
    
    onClose();
  };

  const handleRoleSubmit = async () => {
    if (!validateRoleForm()) return;

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    
    toast.success(
      mode === "create-role" ? "Role created successfully" : "Role updated successfully",
      {
        description: mode === "create-role"
          ? `${roleForm.name} role has been created`
          : `${roleForm.name} role has been updated`
      }
    );
    
    onClose();
  };

  const getPermissionsByCategory = () => {
    const grouped = availablePermissions.reduce((acc, permission) => {
      if (!acc[permission.category]) {
        acc[permission.category] = [];
      }
      acc[permission.category].push(permission);
      return acc;
    }, {} as Record<string, Permission[]>);
    
    return grouped;
  };

  const getPermissionLevelColor = (level: string) => {
    switch (level) {
      case "read": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "write": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "admin": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const handleEditUser = (userId: string) => {
    // Mock user data - in a real app, this would fetch from an API
    const mockUsers = {
      "1": { id: "1", firstName: "Sarah", lastName: "Johnson", email: "sarah@a2zpos.com", role: "fulfillment-staff", status: "active", department: "Warehouse Operations", phoneNumber: "555-0123", emergencyContact: "555-0124", employeeId: "EMP-001", permissions: ["inventory.read", "orders.read"], sendWelcomeEmail: false, requirePasswordChange: false },
      "2": { id: "2", firstName: "Mike", lastName: "Chen", email: "mike@a2zpos.com", role: "warehouse-manager", status: "active", department: "Management", phoneNumber: "555-0125", emergencyContact: "555-0126", employeeId: "EMP-002", permissions: ["inventory.read", "inventory.write", "orders.read", "orders.write", "team.read", "team.write"], sendWelcomeEmail: false, requirePasswordChange: false },
      "3": { id: "3", firstName: "Emily", lastName: "Davis", email: "emily@a2zpos.com", role: "fulfillment-staff", status: "suspended", department: "Quality Control", phoneNumber: "555-0127", emergencyContact: "555-0128", employeeId: "EMP-003", permissions: ["quality.read", "quality.write", "inventory.read"], sendWelcomeEmail: false, requirePasswordChange: false },
      "4": { id: "4", firstName: "James", lastName: "Wilson", email: "james@a2zpos.com", role: "super-admin", status: "active", department: "IT Administration", phoneNumber: "555-0129", emergencyContact: "555-0130", employeeId: "EMP-004", permissions: ["system.admin", "users.admin", "audit.read", "reports.read", "reports.write"], sendWelcomeEmail: false, requirePasswordChange: false }
    };

    const userData = mockUsers[userId as keyof typeof mockUsers];
    if (userData) {
      setUserForm(userData as UserData);
      setSelectedUserId(userId);
      setMode("edit-user");
    }
  };

  const handleEditRole = (roleId: string) => {
    // Mock role data - in a real app, this would fetch from an API
    const mockRoles = {
      "1": { id: "1", name: "Fulfillment Staff", description: "Basic warehouse operations staff with access to order fulfillment tasks", color: "#3b82f6", permissions: ["inventory.read", "orders.read"], isDefault: true },
      "2": { id: "2", name: "Warehouse Manager", description: "Team management and oversight with enhanced access to reports and team coordination", color: "#10b981", permissions: ["inventory.read", "inventory.write", "orders.read", "orders.write", "team.read", "team.write", "reports.read"], isDefault: true },
      "3": { id: "3", name: "Quality Inspector", description: "Quality control specialist with access to quality management and inventory oversight", color: "#f59e0b", permissions: ["quality.read", "quality.write", "inventory.read", "reports.read"], isDefault: false },
      "4": { id: "4", name: "Warehouse Admin", description: "Full system administration with complete access to all modules and user management", color: "#ef4444", permissions: ["system.admin", "users.admin", "audit.read", "reports.read", "reports.write", "inventory.admin", "orders.admin", "team.admin"], isDefault: true }
    };

    const roleData = mockRoles[roleId as keyof typeof mockRoles];
    if (roleData) {
      setRoleForm(roleData as RoleData);
      setSelectedRoleId(roleId);
      setMode("edit-role");
    }
  };

  // Add main dashboard render function
  const renderMainDashboard = () => (
    <div className="space-y-6">




      {/* Action Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* User Management Actions */}

        <Card className="border border-border/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              onClick={() => setMode("manage-users")}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <User className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-semibold text-foreground">Manage Users</h3>
            </div>
            <p className="text-sm text-muted-foreground">View, edit, and deactivate existing users</p>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              onClick={() => setMode("create-role")}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <Shield className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="font-semibold text-foreground">Create New Role</h3>
            </div>
            <p className="text-sm text-muted-foreground">Define new roles with custom permissions</p>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              onClick={() => setMode("manage-roles")}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <Key className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="font-semibold text-foreground">Manage Roles</h3>
            </div>
            <p className="text-sm text-muted-foreground">Edit role permissions and access levels</p>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              onClick={() => setMode("bulk-operations")}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <Zap className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-foreground">Bulk Operations</h3>
            </div>
            <p className="text-sm text-muted-foreground">Import, export, and batch update users</p>
          </CardContent>
        </Card>



        <Card className="border border-border/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              onClick={() => setMode("user-activity")}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-teal-200 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <Eye className="w-5 h-5 text-teal-600" />
              </div>
              <h3 className="font-semibold text-foreground">User Activity</h3>
            </div>
            <p className="text-sm text-muted-foreground">Monitor user sessions and activity logs</p>
          </CardContent>
        </Card>




      </div>

      {/* Recent Activity */}
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="w-4 h-4" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                  <UserPlus className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">New user created: Sarah Johnson</p>
                  <p className="text-xs text-muted-foreground">Role: Fulfillment Staff • 2 hours ago</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center">
                  <Key className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Role permissions updated: Warehouse Manager</p>
                  <p className="text-xs text-muted-foreground">Added inventory management access • 4 hours ago</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-transparent dark:bg-yellow-950/30 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">User account deactivated: Mike Thompson</p>
                  <p className="text-xs text-muted-foreground">Account suspended for policy violation • 1 day ago</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Add the missing render functions
  const renderUsersList = () => {
    const mockUsers = [
              { id: "1", name: "Sarah Johnson", email: "sarah@a2zpos.com", role: "Fulfillment Staff", status: "Active", lastLogin: "2 hours ago" },
              { id: "2", name: "Mike Chen", email: "mike@a2zpos.com", role: "Warehouse Manager", status: "Active", lastLogin: "1 day ago" },
      { id: "3", name: "Emily Davis", email: "emily@a2zpos.com", role: "Quality Inspector", status: "Suspended", lastLogin: "3 days ago" },
      { id: "4", name: "James Wilson", email: "james@a2zpos.com", role: "Warehouse Admin", status: "Active", lastLogin: "30 minutes ago" }
    ];

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Input placeholder="Search users..." className="max-w-sm" />
          <Button
            onClick={() => setMode("create-user")}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:from-[#4B36BF] hover:to-[#568EF5]"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>

        <AsyncDataContainer
          isLoading={isLoading}
          isEmpty={mockUsers.length === 0}
          error={error ? toAppError(error) : null}
          skeletonType="list"
          skeletonCount={4}
          emptyState={{
            icon: User,
            title: "No Users Found",
            description: "No users match your current search criteria",
            variant: "default" as const,
          }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {mockUsers.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{user.role}</p>
                    <p className="text-xs text-muted-foreground">Last login: {user.lastLogin}</p>
                  </div>
                  <Badge className={user.status === "Active" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" : "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"}>
                    {user.status}
                  </Badge>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleEditUser(user.id)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
              </div>
            </CardContent>
          </Card>
        </AsyncDataContainer>
      </div>
    );
  };

  const renderRolesList = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Input placeholder="Search roles..." className="max-w-sm" />
        <Button 
          onClick={() => setMode("create-role")}
          className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:from-[#4B36BF] hover:to-[#568EF5]"
        >
          <Shield className="w-4 h-4 mr-2" />
          Add Role
        </Button>
      </div>
      
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {[
              { id: "1", name: "Fulfillment Staff", description: "Basic warehouse operations", users: 23, permissions: 8, color: "#3b82f6" },
              { id: "2", name: "Warehouse Manager", description: "Team management and oversight", users: 5, permissions: 15, color: "#10b981" },
              { id: "3", name: "Quality Inspector", description: "Quality control specialist", users: 3, permissions: 6, color: "#f59e0b" },
              { id: "4", name: "Warehouse Admin", description: "Full system administration", users: 2, permissions: 25, color: "#ef4444" }
            ].map((role) => (
              <div key={role.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: role.color + "20" }}
                  >
                    <Shield className="w-5 h-5" style={{ color: role.color }} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{role.name}</p>
                    <p className="text-sm text-muted-foreground">{role.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{role.users} users</p>
                    <p className="text-xs text-muted-foreground">{role.permissions} permissions</p>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleEditRole(role.id)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderBulkOperations = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="w-4 h-4" />
              Import Users
            </CardTitle>
            <CardDescription>
              Upload a CSV file to add multiple users at once
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <p className="text-sm text-muted-foreground">Drop CSV file here or click to upload</p>
            </div>
            <Button className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:from-[#4B36BF] hover:to-[#568EF5]">
              Upload CSV
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Export Users
            </CardTitle>
            <CardDescription>
              Download user data in various formats
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV Format</SelectItem>
                <SelectItem value="xlsx">Excel Format</SelectItem>
                <SelectItem value="json">JSON Format</SelectItem>
              </SelectContent>
            </Select>
            <Button className="w-full" variant="outline">
              Download Export
            </Button>
          </CardContent>
        </Card>
      </div>


    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Password Policy</CardTitle>
          <CardDescription>Configure password requirements for all users</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Minimum Password Length</Label>
              <Select defaultValue="8">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6">6 characters</SelectItem>
                  <SelectItem value="8">8 characters</SelectItem>
                  <SelectItem value="12">12 characters</SelectItem>
                  <SelectItem value="16">16 characters</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Password Expiry</Label>
              <Select defaultValue="90">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 days</SelectItem>
                  <SelectItem value="60">60 days</SelectItem>
                  <SelectItem value="90">90 days</SelectItem>
                  <SelectItem value="never">Never</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox id="uppercase" defaultChecked />
              <Label htmlFor="uppercase">Require uppercase letters</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="lowercase" defaultChecked />
              <Label htmlFor="lowercase">Require lowercase letters</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="numbers" defaultChecked />
              <Label htmlFor="numbers">Require numbers</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="special" />
              <Label htmlFor="special">Require special characters</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Session Management</CardTitle>
          <CardDescription>Configure user session settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Session Timeout</Label>
              <Select defaultValue="8">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 hour</SelectItem>
                  <SelectItem value="4">4 hours</SelectItem>
                  <SelectItem value="8">8 hours</SelectItem>
                  <SelectItem value="24">24 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Maximum Concurrent Sessions</Label>
              <Select defaultValue="3">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 session</SelectItem>
                  <SelectItem value="3">3 sessions</SelectItem>
                  <SelectItem value="5">5 sessions</SelectItem>
                  <SelectItem value="unlimited">Unlimited</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderUserActivity = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Input placeholder="Search activity..." className="max-w-sm" />
        <Select defaultValue="today">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="all">All Time</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {[
              { user: "Sarah Johnson", action: "Logged in", timestamp: "2 minutes ago", ip: "192.168.1.45" },
              { user: "Mike Chen", action: "Updated profile", timestamp: "15 minutes ago", ip: "192.168.1.32" },
              { user: "Emily Davis", action: "Failed login attempt", timestamp: "1 hour ago", ip: "192.168.1.67" },
              { user: "James Wilson", action: "Created new user", timestamp: "2 hours ago", ip: "192.168.1.12" },
              { user: "Sarah Johnson", action: "Accessed reports", timestamp: "3 hours ago", ip: "192.168.1.45" }
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{activity.user}</p>
                    <p className="text-sm text-muted-foreground">{activity.action}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-foreground">{activity.timestamp}</p>
                  <p className="text-xs text-muted-foreground">{activity.ip}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPermissionsMatrix = () => (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Role Permissions Overview</CardTitle>
          <CardDescription>Comprehensive view of all role permissions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Permission</th>
                  <th className="text-center p-2">User</th>
                  <th className="text-center p-2">Manager</th>
                  <th className="text-center p-2">Admin</th>
                  <th className="text-center p-2">Quality Inspector</th>
                </tr>
              </thead>
              <tbody>
                {availablePermissions.slice(0, 10).map((permission) => (
                  <tr key={permission.id} className="border-b">
                    <td className="p-2">
                      <div>
                        <p className="font-medium">{permission.name}</p>
                        <p className="text-xs text-muted-foreground">{permission.description}</p>
                      </div>
                    </td>
                    <td className="text-center p-2">
                      {permission.level === "read" || permission.category === "Inventory" ? 
                        <CheckCircle className="w-4 h-4 text-green-600 mx-auto" /> : 
                        <X className="w-4 h-4 text-red-600 mx-auto" />
                      }
                    </td>
                    <td className="text-center p-2">
                      {permission.level !== "admin" ? 
                        <CheckCircle className="w-4 h-4 text-green-600 mx-auto" /> : 
                        <X className="w-4 h-4 text-red-600 mx-auto" />
                      }
                    </td>
                    <td className="text-center p-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mx-auto" />
                    </td>
                    <td className="text-center p-2">
                      {permission.category === "Quality" || permission.category === "Inventory" ? 
                        <CheckCircle className="w-4 h-4 text-green-600 mx-auto" /> : 
                        <X className="w-4 h-4 text-red-600 mx-auto" />
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAuditTrail = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Input placeholder="Search audit logs..." className="max-w-sm" />
        <Select defaultValue="all">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Changes</SelectItem>
            <SelectItem value="users">User Changes</SelectItem>
            <SelectItem value="roles">Role Changes</SelectItem>
            <SelectItem value="permissions">Permission Changes</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {[
              { id: "1", action: "User Created", details: "Sarah Johnson created by Admin", user: "James Wilson", timestamp: "2024-01-15 10:30 AM" },
              { id: "2", action: "Role Modified", details: "Quality Inspector permissions updated", user: "James Wilson", timestamp: "2024-01-15 09:15 AM" },
              { id: "3", action: "User Suspended", details: "Emily Davis account suspended", user: "Mike Chen", timestamp: "2024-01-14 04:45 PM" },
              { id: "4", action: "Permission Added", details: "Inventory write access granted to User role", user: "James Wilson", timestamp: "2024-01-14 02:20 PM" },
              { id: "5", action: "Password Reset", details: "Password reset initiated for Mike Chen", user: "James Wilson", timestamp: "2024-01-14 11:30 AM" }
            ].map((log) => (
              <div key={log.id} className="flex items-start justify-between p-4 border rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mt-1">
                    <Info className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{log.action}</p>
                    <p className="text-sm text-muted-foreground">{log.details}</p>
                    <p className="text-xs text-muted-foreground mt-1">By: {log.user}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-foreground">{log.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderUserForm = () => (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="role">Role & Permissions</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                value={userForm.firstName}
                onChange={(e) => setUserForm(prev => ({ ...prev, firstName: e.target.value }))}
                className={errors.firstName ? "border-red-300" : ""}
              />
              {errors.firstName && <p className="text-sm text-red-600">{errors.firstName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                value={userForm.lastName}
                onChange={(e) => setUserForm(prev => ({ ...prev, lastName: e.target.value }))}
                className={errors.lastName ? "border-red-300" : ""}
              />
              {errors.lastName && <p className="text-sm text-red-600">{errors.lastName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  id="email"
                  type="email"
                  value={userForm.email}
                  onChange={(e) => setUserForm(prev => ({ ...prev, email: e.target.value }))}
                  className={`pl-10 ${errors.email ? "border-red-300" : ""}`}
                />
              </div>
              {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="employeeId">Employee ID *</Label>
              <Input
                id="employeeId"
                value={userForm.employeeId}
                onChange={(e) => setUserForm(prev => ({ ...prev, employeeId: e.target.value }))}
                className={errors.employeeId ? "border-red-300" : ""}
                placeholder="EMP-###"
              />
              {errors.employeeId && <p className="text-sm text-red-600">{errors.employeeId}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Phone Number *</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  id="phoneNumber"
                  value={userForm.phoneNumber}
                  onChange={(e) => setUserForm(prev => ({ ...prev, phoneNumber: e.target.value }))}
                  className={`pl-10 ${errors.phoneNumber ? "border-red-300" : ""}`}
                  placeholder="+1-555-0123"
                />
              </div>
              {errors.phoneNumber && <p className="text-sm text-red-600">{errors.phoneNumber}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="department">Department *</Label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Select value={userForm.department} onValueChange={(value) => setUserForm(prev => ({ ...prev, department: value }))}>
                  <SelectTrigger className={`pl-10 ${errors.department ? "border-red-300" : ""}`}>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Warehouse Operations">Warehouse Operations</SelectItem>
                    <SelectItem value="Operations Management">Operations Management</SelectItem>
                    <SelectItem value="Quality Assurance">Quality Assurance</SelectItem>
                    <SelectItem value="IT Administration">IT Administration</SelectItem>
                    <SelectItem value="Human Resources">Human Resources</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {errors.department && <p className="text-sm text-red-600">{errors.department}</p>}
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="emergencyContact">Emergency Contact</Label>
              <Input
                id="emergencyContact"
                value={userForm.emergencyContact}
                onChange={(e) => setUserForm(prev => ({ ...prev, emergencyContact: e.target.value }))}
                placeholder="Name and phone number"
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="role" className="space-y-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="role">Primary Role</Label>
              <Select value={userForm.role} onValueChange={(value) => setUserForm(prev => ({ ...prev, role: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fulfillment-staff">Warehouse User</SelectItem>
                  <SelectItem value="warehouse-manager">Warehouse Manager</SelectItem>
                  <SelectItem value="super-admin">Warehouse Admin</SelectItem>
                  {mockCustomRoles.map(role => (
                    <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">User Status</Label>
              <Select value={userForm.status} onValueChange={(value: "active" | "suspended" | "pending" | "inactive") => setUserForm(prev => ({ ...prev, status: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Permission Conflicts Warning */}
            {permissionConflicts.length > 0 && (
              <Alert className="border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-1">
                    <p className="font-medium text-orange-900">Permission Conflicts Detected:</p>
                    {permissionConflicts.map((conflict, index) => (
                      <p key={index} className="text-sm text-orange-800 dark:text-orange-400">• {conflict}</p>
                    ))}
                  </div>
                </AlertDescription>
              </Alert>
            )}

            {/* Additional Permissions */}
            <div className="space-y-3">
              <Label>Additional Permissions</Label>
              <div className="space-y-4">
                {Object.entries(getPermissionsByCategory()).map(([category, permissions]) => (
                  <div key={category} className="space-y-2">
                    <h4 className="font-medium text-foreground">{category}</h4>
                    <div className="grid grid-cols-1 gap-2 pl-4">
                      {permissions.map(permission => (
                        <div key={permission.id} className="flex items-start space-x-3">
                          <Checkbox
                            id={permission.id}
                            checked={userForm.permissions.includes(permission.id)}
                            onCheckedChange={(checked) => {
                              setUserForm(prev => ({
                                ...prev,
                                permissions: checked
                                  ? [...prev.permissions, permission.id]
                                  : prev.permissions.filter(p => p !== permission.id)
                              }));
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <label htmlFor={permission.id} className="text-sm font-medium text-foreground cursor-pointer">
                                {permission.name}
                              </label>
                              <Badge className={getPermissionLevelColor(permission.level)} variant="secondary">
                                {permission.level}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{permission.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          {mode === "create-user" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={userForm.password}
                    onChange={(e) => setUserForm(prev => ({ ...prev, password: e.target.value }))}
                    className={`pl-10 pr-10 ${errors.password ? "border-red-300" : ""}`}
                    placeholder="Enter secure password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
                {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password *</Label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    value={userForm.confirmPassword}
                    onChange={(e) => setUserForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    className={`pl-10 ${errors.confirmPassword ? "border-red-300" : ""}`}
                    placeholder="Confirm password"
                  />
                </div>
                {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword}</p>}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="sendWelcomeEmail"
                checked={userForm.sendWelcomeEmail}
                onCheckedChange={(checked) => setUserForm(prev => ({ ...prev, sendWelcomeEmail: !!checked }))}
              />
              <label htmlFor="sendWelcomeEmail" className="text-sm font-medium text-foreground cursor-pointer">
                Send welcome email with login instructions
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="requirePasswordChange"
                checked={userForm.requirePasswordChange}
                onCheckedChange={(checked) => setUserForm(prev => ({ ...prev, requirePasswordChange: !!checked }))}
              />
              <label htmlFor="requirePasswordChange" className="text-sm font-medium text-foreground cursor-pointer">
                Require password change on first login
              </label>
            </div>
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>Security Notice:</strong> Users will receive login credentials via email. 
              Ensure the email address is correct and accessible by the user.
            </AlertDescription>
          </Alert>
        </TabsContent>
      </Tabs>
    </div>
  );

  const renderRoleForm = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="roleName">Role Name *</Label>
          <Input
            id="roleName"
            value={roleForm.name}
            onChange={(e) => setRoleForm(prev => ({ ...prev, name: e.target.value }))}
            className={errors.name ? "border-red-300" : ""}
            placeholder="Enter role name"
          />
          {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="roleDescription">Description *</Label>
          <Textarea
            id="roleDescription"
            value={roleForm.description}
            onChange={(e) => setRoleForm(prev => ({ ...prev, description: e.target.value }))}
            className={errors.description ? "border-red-300" : ""}
            placeholder="Describe the role and its responsibilities"
            rows={3}
          />
          {errors.description && <p className="text-sm text-red-600">{errors.description}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="roleColor">Role Color</Label>
          <div className="flex items-center space-x-3">
            <Input
              id="roleColor"
              type="color"
              value={roleForm.color}
              onChange={(e) => setRoleForm(prev => ({ ...prev, color: e.target.value }))}
              className="w-20 h-10"
            />
            <Badge 
              style={{ backgroundColor: roleForm.color, color: 'white' }}
              className="px-3 py-1"
            >
              {roleForm.name || "Preview"}
            </Badge>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Permissions *</Label>
          {errors.permissions && <p className="text-sm text-red-600">{errors.permissions}</p>}
        </div>
        
        <div className="space-y-4 max-h-96 overflow-y-auto border rounded-lg p-4">
          {Object.entries(getPermissionsByCategory()).map(([category, permissions]) => (
            <div key={category} className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-foreground">{category}</h4>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const categoryPermissionIds = permissions.map(p => p.id);
                    const hasAll = categoryPermissionIds.every(id => roleForm.permissions.includes(id));
                    
                    setRoleForm(prev => ({
                      ...prev,
                      permissions: hasAll
                        ? prev.permissions.filter(p => !categoryPermissionIds.includes(p))
                        : [...new Set([...prev.permissions, ...categoryPermissionIds])]
                    }));
                  }}
                >
                  {permissions.every(p => roleForm.permissions.includes(p.id)) ? "Deselect All" : "Select All"}
                </Button>
              </div>
              <div className="grid grid-cols-1 gap-2 pl-4">
                {permissions.map(permission => (
                  <div key={permission.id} className="flex items-start space-x-3">
                    <Checkbox
                      id={permission.id}
                      checked={roleForm.permissions.includes(permission.id)}
                      onCheckedChange={(checked) => {
                        setRoleForm(prev => ({
                          ...prev,
                          permissions: checked
                            ? [...prev.permissions, permission.id]
                            : prev.permissions.filter(p => p !== permission.id)
                        }));
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <label htmlFor={permission.id} className="text-sm font-medium text-foreground cursor-pointer">
                          {permission.name}
                        </label>
                        <Badge className={getPermissionLevelColor(permission.level)} variant="secondary">
                          {permission.level}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{permission.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {!mode && renderMainDashboard()}
      
      {mode && (
        <>
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">{getTitle()}</h2>
              <p className="text-sm text-muted-foreground">{getDescription()}</p>
            </div>
          </div>

          {/* Form Content */}
          <div className="min-h-[400px]">
            {(mode === "create-user" || mode === "edit-user") && renderUserForm()}
            {(mode === "create-role" || mode === "edit-role") && renderRoleForm()}
            {mode === "manage-users" && renderUsersList()}
            {mode === "manage-roles" && renderRolesList()}
            {mode === "bulk-operations" && renderBulkOperations()}
            {mode === "security-settings" && renderSecuritySettings()}
            {mode === "user-activity" && renderUserActivity()}
            {mode === "permissions-matrix" && renderPermissionsMatrix()}
            {mode === "audit-trail" && renderAuditTrail()}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={() => setMode(null)}>
              Back to Dashboard
            </Button>
            {(mode === "create-user" || mode === "edit-user") && (
              <Button 
                onClick={handleUserSubmit} 
                disabled={isLoading || permissionConflicts.length > 0}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:from-[#4B36BF] hover:to-[#568EF5]"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    {mode === "create-user" ? "Creating..." : "Updating..."}
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {mode === "create-user" ? "Create User" : "Update User"}
                  </>
                )}
              </Button>
            )}
            {(mode === "create-role" || mode === "edit-role") && (
              <Button 
                onClick={handleRoleSubmit} 
                disabled={isLoading}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:from-[#4B36BF] hover:to-[#568EF5]"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    {mode === "create-role" ? "Creating..." : "Updating..."}
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {mode === "create-role" ? "Create Role" : "Update Role"}
                  </>
                )}
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
