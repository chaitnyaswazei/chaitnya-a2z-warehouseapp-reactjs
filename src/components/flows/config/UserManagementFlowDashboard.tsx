import React, { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Users,
  Crown,
  Shield,
  User,
  Search,
  Filter,
  RefreshCw,
  Download,
  UserPlus,
  Edit,
  Trash2,
  MoreHorizontal,
  Eye,
  Clock,
  Calendar,
  Activity,
  CheckCircle,
  AlertTriangle,
  Building,
  Mail,
  Phone
} from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";

interface UserData {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  status: "active" | "suspended" | "pending" | "inactive";
  department: string;
  phoneNumber: string;
  employeeId: string;
  lastLogin: string;
  createdAt: string;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
  level: "read" | "write" | "admin";
}

interface UserManagementDashboardProps {
  users: UserData[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filterRole: string;
  setFilterRole: (role: string) => void;
  filterStatus: string;
  setFilterStatus: (status: string) => void;
  viewMode: "overview" | "users" | "roles" | "permissions";
  setViewMode: (mode: "overview" | "users" | "roles" | "permissions") => void;
  onCreateUser?: () => void;
  onEditUser?: (user: UserData) => void;
  onViewUser?: (user: UserData) => void;
  permissions: Permission[];
}

export function UserManagementDashboard({
  users,
  searchTerm,
  setSearchTerm,
  filterRole,
  setFilterRole,
  filterStatus,
  setFilterStatus,
  viewMode,
  setViewMode,
  onCreateUser,
  onEditUser,
  onViewUser,
  permissions
}: UserManagementDashboardProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "suspended": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "inactive": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case "fulfillment-staff": return "Warehouse User";
      case "warehouse-manager": return "Warehouse Manager";
      case "super-admin": return "Warehouse Admin";
      default: return role;
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "super-admin": return <Crown className="w-4 h-4" />;
      case "warehouse-manager": return <Shield className="w-4 h-4" />;
      case "fulfillment-staff": return <User className="w-4 h-4" />;
      default: return <User className="w-4 h-4" />;
    }
  };

  const getUserStats = () => {
    const total = users.length;
    const active = users.filter(u => u.status === "active").length;
    const pending = users.filter(u => u.status === "pending").length;
    const suspended = users.filter(u => u.status === "suspended").length;
    
    return { total, active, pending, suspended };
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "Never";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = filterRole === "all" || user.role === filterRole;
    const matchesStatus = filterStatus === "all" || user.status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getPermissionsByCategory = () => {
    return permissions.reduce((acc, permission) => {
      if (!acc[permission.category]) {
        acc[permission.category] = [];
      }
      acc[permission.category].push(permission);
      return acc;
    }, {} as Record<string, Permission[]>);
  };

  const getPermissionLevelColor = (level: string) => {
    switch (level) {
      case "read": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "write": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "admin": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const stats = getUserStats();

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-2xl font-semibold text-foreground">{stats.total}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <p className="text-2xl font-semibold text-green-600">{stats.active}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Users</p>
                <p className="text-2xl font-semibold text-yellow-600">{stats.pending}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-yellow-950/30 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Suspended</p>
                <p className="text-2xl font-semibold text-red-600">{stats.suspended}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Recent User Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {users.slice(0, 5).map((user) => (
              <div key={user.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                    {getRoleIcon(user.role)}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{user.firstName} {user.lastName}</p>
                    <p className="text-sm text-muted-foreground">Last login: {formatDate(user.lastLogin)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(user.status)}>{user.status}</Badge>
                  <Badge variant="outline">{getRoleDisplayName(user.role)}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card className="border border-border/60 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex gap-4 flex-1 w-full">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={filterRole} onValueChange={setFilterRole}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="super-admin">Warehouse Admin</SelectItem>
                  <SelectItem value="warehouse-manager">Warehouse Manager</SelectItem>
                  <SelectItem value="fulfillment-staff">Warehouse User</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={onCreateUser} className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:from-[#4B36BF] hover:to-[#568EF5]">
              <UserPlus className="w-4 h-4 mr-2" />
              Add User
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Users List */}
      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={filteredUsers.length === 0}
        error={null}
        skeletonType="list"
        skeletonCount={4}
        emptyState={{
          icon: Users,
          title: "No Users Found",
          description: "No users match your current filters or search criteria",
          variant: "default" as const,
        }}
      >
        <div className="grid grid-cols-1 gap-4">
          {filteredUsers.map((user) => (
          <Card key={user.id} className="border border-border/60 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                    {getRoleIcon(user.role)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{user.firstName} {user.lastName}</h4>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <div className="flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {user.email}
                      </div>
                      <div className="flex items-center gap-1">
                        <Building className="w-3 h-3" />
                        {user.department}
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {user.phoneNumber}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(user.status)}>{user.status}</Badge>
                      <Badge variant="outline">{getRoleDisplayName(user.role)}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">ID: {user.employeeId}</p>
                  </div>
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost" onClick={() => onViewUser?.(user)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => onEditUser?.(user)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Last Login</p>
                    <p className="font-medium">{formatDate(user.lastLogin)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Created</p>
                    <p className="font-medium">{formatDate(user.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Department</p>
                    <p className="font-medium">{user.department}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Employee ID</p>
                    <p className="font-medium">{user.employeeId}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          ))}
        </div>
      </AsyncDataContainer>

      {filteredUsers.length === 0 && !isLoading && (
        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-8 text-center">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No users found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search or filter criteria</p>
            <Button onClick={() => {
              setSearchTerm("");
              setFilterRole("all");
              setFilterStatus("all");
            }}>
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderRoles = () => (
    <div className="space-y-6">
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle>Role Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg">
              <div className="flex items-center gap-3">
                <Crown className="w-8 h-8 text-red-600" />
                <div>
                  <h4 className="font-semibold text-red-900">Warehouse Admin</h4>
                  <p className="text-sm text-red-700">Full system access</p>
                  <p className="text-lg font-bold text-red-600">
                    {users.filter(u => u.role === "super-admin").length} users
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
              <div className="flex items-center gap-3">
                <Shield className="w-8 h-8 text-blue-600" />
                <div>
                  <h4 className="font-semibold text-blue-900">Warehouse Manager</h4>
                  <p className="text-sm text-blue-700">Management privileges</p>
                  <p className="text-lg font-bold text-blue-600">
                    {users.filter(u => u.role === "warehouse-manager").length} users
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
              <div className="flex items-center gap-3">
                <User className="w-8 h-8 text-green-600" />
                <div>
                  <h4 className="font-semibold text-green-900">Warehouse User</h4>
                  <p className="text-sm text-green-700">Basic operations</p>
                  <p className="text-lg font-bold text-green-600">
                    {users.filter(u => u.role === "fulfillment-staff").length} users
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPermissions = () => (
    <div className="space-y-6">
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle>System Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {Object.entries(getPermissionsByCategory()).map(([category, categoryPermissions]) => (
              <div key={category} className="space-y-3">
                <h4 className="font-semibold text-foreground border-b pb-2">{category}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {categoryPermissions.map((permission) => (
                    <div key={permission.id} className="p-3 bg-muted rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium text-foreground">{permission.name}</h5>
                        <Badge className={getPermissionLevelColor(permission.level)} variant="secondary">
                          {permission.level}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{permission.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as any)}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {renderOverview()}
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          {renderUsers()}
        </TabsContent>

        <TabsContent value="roles" className="space-y-6">
          {renderRoles()}
        </TabsContent>

        <TabsContent value="permissions" className="space-y-6">
          {renderPermissions()}
        </TabsContent>
      </Tabs>
    </div>
  );
}
