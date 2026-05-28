import { useState, useCallback, useMemo, useEffect } from 'react';
import { 
  FileSearch, 
  Search, 
  Filter, 
  Download,
  Calendar,
  Activity,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  Database,
  RefreshCw,
  Eye,
  Loader2,
  XCircle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Alert, AlertDescription } from "../ui/alert";
import { Badge } from "../ui/badge";
import { AuditLogItem } from "../audit/AuditLogItem";
import { auditLogs as staticAuditLogs } from "../audit/auditData";
import { UserRole } from "../../App";
import { adminService } from "../../services/api";
import { USE_MOCK_DATA } from "../../config/api";

// Import flow components
import { AuditLogsDetailFlow } from "../flows/document/AuditLogsDetailFlow";
import { AuditLogsExportFlow } from "../flows/document/AuditLogsExportFlow";
import { AuditLogsFilterFlow } from "../flows/document/AuditLogsFilterFlow";
import { AsyncDataContainer } from "../ui/async-data-container";

interface AuditLogsPageProps {
  currentRole: UserRole;
}

// Type definition for audit log structure
interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  userRole: string;
  action: string;
  resource: string;
  resourceId: string;
  description: string;
  ipAddress: string;
  userAgent: string;
  severity: "info" | "warning" | "high" | "critical";
  location: string;
  changes?: {
    field: string;
    oldValue: string;
    newValue: string;
  } | null;
}

// Transform API audit log to local UI type
const transformAuditLog = (raw: any): AuditLog => ({
  id: raw.id || raw.log_id || "",
  timestamp: raw.created_at || raw.timestamp || "",
  user: raw.user_name || raw.user?.name || raw.user || "",
  userRole: raw.user_role || raw.user?.role || "",
  action: raw.action || "",
  resource: raw.resource_type || raw.resource || "",
  resourceId: raw.resource_id || "",
  description: raw.description || raw.details || "",
  ipAddress: raw.ip_address || "",
  userAgent: raw.user_agent || "",
  severity: raw.severity || "info",
  location: raw.location || "",
  changes: raw.changes || null,
});

export function AuditLogsPage({ currentRole }: AuditLogsPageProps) {
  const [pageIsLoading, setPageIsLoading] = useState(true);
  const [pageError, setPageError] = useState<Error | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(staticAuditLogs as AuditLog[]);

  // Fetch audit logs from API
  const fetchAuditLogs = useCallback(async () => {
    if (USE_MOCK_DATA) {
      setPageIsLoading(false);
      return;
    }

    setPageIsLoading(true);
    try {
      const response = await adminService.getAuditLogs({ page: 1, page_size: 100 });
      const transformed = response.data.map(transformAuditLog);
      if (transformed.length > 0) {
        setAuditLogs(transformed);
      }
    } catch (error) {
      console.error("[AuditLogs] Failed to fetch:", error);
      // Keep static data as fallback
    } finally {
      setPageIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAuditLogs();
  }, [fetchAuditLogs]);

  const [activeTab, setActiveTab] = useState("recent");
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [actionFilter, setActionFilter] = useState("all");
  const [userFilter, setUserFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Flow dialog states
  const [showDetailFlow, setShowDetailFlow] = useState(false);
  const [showExportFlow, setShowExportFlow] = useState(false);
  const [showFilterFlow, setShowFilterFlow] = useState(false);
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  
  // Loading states for individual operations
  const [loadingStates, setLoadingStates] = useState<{
    [key: string]: boolean;
  }>({});

  // Validate audit log data
  const validateLogData = useCallback((log: unknown): log is AuditLog => {
    if (!log || typeof log !== 'object') return false;
    
    const logObj = log as Record<string, unknown>;
    const requiredFields = ['id', 'timestamp', 'user', 'action', 'resource', 'severity'];
    const hasRequiredFields = requiredFields.every(field => 
      logObj[field] && typeof logObj[field] === 'string'
    );
    
    if (!hasRequiredFields) return false;
    
    // Validate severity enum
    const validSeverities: AuditLog['severity'][] = ['info', 'warning', 'high', 'critical'];
    if (!validSeverities.includes(logObj.severity as AuditLog['severity'])) return false;
    
    return true;
  }, []);

  // Filter and search logic with memoization for performance
  const filteredLogs = useMemo(() => {
    try {
      return auditLogs.filter(log => {
        // Validate log data first
        if (!validateLogData(log)) return false;
        
        // Search term filter
        if (searchTerm) {
          const searchLower = searchTerm.toLowerCase();
          if (!log.user.toLowerCase().includes(searchLower) &&
              !log.action.toLowerCase().includes(searchLower) &&
              !log.description.toLowerCase().includes(searchLower) &&
              !log.resource.toLowerCase().includes(searchLower)) {
            return false;
          }
        }

        // Severity filter
        if (severityFilter !== "all" && log.severity !== severityFilter) {
          return false;
        }

        // Action filter
        if (actionFilter !== "all" && log.action !== actionFilter) {
          return false;
        }

        // User filter
        if (userFilter !== "all" && !log.user.includes(userFilter)) {
          return false;
        }

        return true;
      });
    } catch (err) {
      console.error('Error filtering logs:', err);
      setError('Failed to filter audit logs. Please try again.');
      return [];
    }
  }, [searchTerm, severityFilter, actionFilter, userFilter, validateLogData]);

  // Categorized logs with memoization
  const { securityEvents, systemEvents } = useMemo(() => {
    const security = filteredLogs.filter(log => 
      log.action.includes("login") || 
      log.action.includes("role") || 
      log.action.includes("user") ||
      log.severity === "high" || 
      log.severity === "critical"
    );
    
    const system = filteredLogs.filter(log => 
      log.user.includes("system") || 
      log.action.includes("backup") || 
      log.action.includes("maintenance")
    );
    
    return { securityEvents: security, systemEvents: system };
  }, [filteredLogs]);

  // Set loading state for specific operations
  const setOperationLoading = useCallback((operation: string, loading: boolean) => {
    setLoadingStates(prev => ({
      ...prev,
      [operation]: loading
    }));
  }, []);

  // Enhanced error handling wrapper
  const withErrorHandling = useCallback(async <T,>(
    operation: () => Promise<T> | T,
    errorMessage: string
  ): Promise<T | null> => {
    try {
      setError(null);
      const result = await operation();
      return result;
    } catch (err) {
      console.error(`Error in ${errorMessage}:`, err);
      setError(errorMessage);
      return null;
    }
  }, []);

  // Enhanced handleViewDetails with comprehensive error handling and loading states
  const handleViewDetails = useCallback(async (log: AuditLog) => {
    if (!log) {
      setError("No log data provided");
      return;
    }

    // Validate log data
    if (!validateLogData(log)) {
      setError("Invalid log data format. Cannot display details.");
      return;
    }

    const operationKey = `view-details-${log.id}`;
    setOperationLoading(operationKey, true);

    await withErrorHandling(async () => {
      // Simulate API call delay for real-world scenario
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setSelectedLog(log);
      setShowDetailFlow(true);
    }, "Failed to load log details. Please try again.");

    setOperationLoading(operationKey, false);
  }, [validateLogData, withErrorHandling, setOperationLoading]);

  // Enhanced export handler
  const handleExportLogs = useCallback(async () => {
    setOperationLoading('export', true);
    
    await withErrorHandling(async () => {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 500));
      setShowExportFlow(true);
    }, "Failed to initialize export. Please try again.");
    
    setOperationLoading('export', false);
  }, [withErrorHandling, setOperationLoading]);

  // Enhanced filter handler
  const handleFilter = useCallback(async () => {
    setOperationLoading('filter', true);
    
    await withErrorHandling(async () => {
      await new Promise(resolve => setTimeout(resolve, 200));
      setShowFilterFlow(true);
    }, "Failed to open filter options. Please try again.");
    
    setOperationLoading('filter', false);
  }, [withErrorHandling, setOperationLoading]);

  // Enhanced stat card click handler
  const handleStatCardClick = useCallback(async (type: string) => {
    setOperationLoading(`stat-${type}`, true);
    
    await withErrorHandling(async () => {
      // Set filters based on card type and show results
      if (type === 'security') {
        setSeverityFilter('high');
        setActiveTab('security');
      } else if (type === 'system') {
        setUserFilter('system');
        setActiveTab('system');
      } else if (type === 'failed-logins') {
        setActionFilter('failed_login');
        setActiveTab('security');
      }
    }, "Failed to apply filter. Please try again.");
    
    setOperationLoading(`stat-${type}`, false);
  }, [withErrorHandling, setOperationLoading]);

  // Enhanced filter application handler
  const handleApplyFilters = useCallback((filters: { severity: string[]; actions: string[]; users: string[]; modules: string[]; dateRange: { from: Date | null; to: Date | null }; presetRange: string; ipAddress: string; resourceTypes: string[]; locations: string[] }) => {
    console.log("Applied filters:", filters);
    // Here you would typically update your filter state based on the advanced filters
    // For now, we'll just close the dialog
    setShowFilterFlow(false);
  }, []);

  // Enhanced refresh handler
  const handleRefresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    await withErrorHandling(async () => {
      if (!USE_MOCK_DATA) {
        const response = await adminService.getAuditLogs({ page: 1, page_size: 100 });
        const transformed = response.data.map(transformAuditLog);
        if (transformed.length > 0) {
          setAuditLogs(transformed);
        }
      } else {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }, "Failed to refresh data. Please try again.");

    setIsLoading(false);
  }, [withErrorHandling]);

  // Get current tab logs
  const getCurrentTabLogs = useCallback(() => {
    switch (activeTab) {
      case 'recent': return filteredLogs;
      case 'security': return securityEvents;
      case 'system': return systemEvents;
      default: return filteredLogs;
    }
  }, [activeTab, filteredLogs, securityEvents, systemEvents]);

  // Enhanced AuditLogItem component with error handling and loading states
  const EnhancedAuditLogItem = useCallback(({ log }: { log: AuditLog }) => {
    const operationKey = `view-details-${log.id}`;
    const isButtonLoading = loadingStates[operationKey];

    return (
      <div className="p-4 hover:bg-muted/50 transition-colors">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
              <Activity className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-foreground">{log.action.replace('_', ' ')}</span>
                <Badge 
                  className={
                    log.severity === 'critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                    log.severity === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                    log.severity === 'warning' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                    'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'
                  }
                >
                  {log.severity.toUpperCase()}
                </Badge>
                <span className="text-sm text-muted-foreground">{log.description}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2 flex-wrap">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {log.timestamp}
                </span>
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  {log.user}
                </span>
                <span className="flex items-center gap-1">
                  <Database className="w-3 h-3" />
                  {log.resource}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleViewDetails(log)}
              disabled={isButtonLoading || isLoading}
              className="hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label={`View details for ${log.action} by ${log.user}`}
            >
              {isButtonLoading ? (
                <Loader2 className="w-4 h-4 mr-1 animate-spin" />
              ) : (
                <Eye className="w-4 h-4 mr-1" />
              )}
              {isButtonLoading ? 'Loading...' : 'Details'}
            </Button>
          </div>
        </div>
      </div>
    );
  }, [loadingStates, isLoading, handleViewDetails]);

  // Close dialog handlers with cleanup
  const handleCloseDetailFlow = useCallback(() => {
    setShowDetailFlow(false);
    setSelectedLog(null);
    setError(null);
  }, []);

  const handleCloseExportFlow = useCallback(() => {
    setShowExportFlow(false);
    setError(null);
  }, []);

  const handleCloseFilterFlow = useCallback(() => {
    setShowFilterFlow(false);
    setError(null);
  }, []);

  return (
    <AsyncDataContainer isLoading={pageIsLoading} error={pageError}>
    <div className="flex-1 bg-muted/30 min-h-full w-full">
      <div className="px-3 sm:px-4 lg:px-6 xl:px-8 2xl:px-12 3xl:px-16 py-4 sm:py-6 lg:py-8">
        <div className="mx-auto space-y-4 sm:space-y-6 lg:space-y-8 xl:space-y-10 max-w-none xl:max-w-[1400px] 2xl:max-w-[1600px] 3xl:max-w-[1800px]">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <FileSearch className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">Audit Logs</h1>
              <p className="text-sm text-muted-foreground font-medium leading-tight">Track system activities and user actions</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleRefresh}
              disabled={isLoading}
              className="hover:bg-muted disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              {isLoading ? 'Refreshing...' : 'Refresh'}
            </Button>
            <Button 
              onClick={handleExportLogs}
              disabled={loadingStates.export}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90 disabled:opacity-50"
            >
              {loadingStates.export ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              {loadingStates.export ? 'Loading...' : 'Export Logs'}
            </Button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
            <XCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800 dark:text-red-400">
              {error}
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setError(null)}
                className="ml-2 h-auto p-1 text-red-600 hover:text-red-800 dark:text-red-400"
              >
                Dismiss
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card 
            className="border border-border/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer disabled:opacity-50"
            onClick={() => handleStatCardClick('total')}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Events Today</p>
                  <p className="text-2xl font-bold text-foreground">{filteredLogs.length}</p>
                </div>
                <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                  {loadingStates['stat-total'] ? (
                    <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                  ) : (
                    <Activity className="w-5 h-5 text-blue-600" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="border border-border/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleStatCardClick('security')}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Security Events</p>
                  <p className="text-2xl font-bold text-foreground">{securityEvents.length}</p>
                </div>
                <div className="w-10 h-10 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                  {loadingStates['stat-security'] ? (
                    <Loader2 className="w-5 h-5 text-red-600 animate-spin" />
                  ) : (
                    <Shield className="w-5 h-5 text-red-600" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="border border-border/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleStatCardClick('system')}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">System Events</p>
                  <p className="text-2xl font-bold text-foreground">{systemEvents.length}</p>
                </div>
                <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                  {loadingStates['stat-system'] ? (
                    <Loader2 className="w-5 h-5 text-green-600 animate-spin" />
                  ) : (
                    <Database className="w-5 h-5 text-green-600" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="border border-border/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleStatCardClick('failed-logins')}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Failed Logins</p>
                  <p className="text-2xl font-bold text-foreground">
                    {filteredLogs.filter(log => log.action === 'failed_login').length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-transparent dark:bg-yellow-950/30 rounded-lg flex items-center justify-center">
                  {loadingStates['stat-failed-logins'] ? (
                    <Loader2 className="w-5 h-5 text-yellow-600 animate-spin" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Search by user, action, or resource..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleFilter}
                  disabled={loadingStates.filter}
                  className="hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300"
                >
                  {loadingStates.filter ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Filter className="w-4 h-4 mr-2" />
                  )}
                  Filter
                </Button>
                <Select value={severityFilter} onValueChange={setSeverityFilter} disabled={isLoading}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severity</SelectItem>
                    <SelectItem value="info">Info</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={actionFilter} onValueChange={setActionFilter} disabled={isLoading}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actions</SelectItem>
                    <SelectItem value="order_updated">Order Updated</SelectItem>
                    <SelectItem value="user_login">User Login</SelectItem>
                    <SelectItem value="failed_login">Failed Login</SelectItem>
                    <SelectItem value="inventory_adjustment">Inventory Adjustment</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={userFilter} onValueChange={setUserFilter} disabled={isLoading}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="User" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    <SelectItem value="john.smith">John Smith</SelectItem>
                    <SelectItem value="sarah.chen">Sarah Chen</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Audit Logs Tabs */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="recent" disabled={isLoading}>
                  Recent Activity ({filteredLogs.length})
                </TabsTrigger>
                <TabsTrigger value="security" disabled={isLoading}>
                  Security Events ({securityEvents.length})
                </TabsTrigger>
                <TabsTrigger value="system" disabled={isLoading}>
                  System Events ({systemEvents.length})
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="recent" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {isLoading ? (
                    <div className="p-8 text-center">
                      <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                      <p className="text-muted-foreground">Loading audit logs...</p>
                    </div>
                  ) : getCurrentTabLogs().length > 0 ? (
                    getCurrentTabLogs().map((log) => (
                      <EnhancedAuditLogItem key={log.id} log={log} />
                    ))
                  ) : (
                    <div className="p-8 text-center text-muted-foreground">
                      No audit logs found matching your criteria.
                    </div>
                  )}
                </div>
              </TabsContent>
              <TabsContent value="security" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {isLoading ? (
                    <div className="p-8 text-center">
                      <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                      <p className="text-muted-foreground">Loading security events...</p>
                    </div>
                  ) : securityEvents.length > 0 ? (
                    securityEvents.map((log) => (
                      <EnhancedAuditLogItem key={log.id} log={log} />
                    ))
                  ) : (
                    <div className="p-8 text-center text-muted-foreground">
                      No security events found matching your criteria.
                    </div>
                  )}
                </div>
              </TabsContent>
              <TabsContent value="system" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {isLoading ? (
                    <div className="p-8 text-center">
                      <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                      <p className="text-muted-foreground">Loading system events...</p>
                    </div>
                  ) : systemEvents.length > 0 ? (
                    systemEvents.map((log) => (
                      <EnhancedAuditLogItem key={log.id} log={log} />
                    ))
                  ) : (
                    <div className="p-8 text-center text-muted-foreground">
                      No system events found matching your criteria.
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Flow Dialogs with Enhanced Error Handling */}
      <Dialog open={showDetailFlow} onOpenChange={handleCloseDetailFlow}>
        <DialogContent className="w-[96vw] h-[88vh] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Audit Log Details</DialogTitle>
          <DialogDescription className="sr-only">View detailed audit log information</DialogDescription>
          {selectedLog ? (
            <AuditLogsDetailFlow
              onBack={handleCloseDetailFlow}
              onClose={handleCloseDetailFlow}
              currentRole={currentRole}
              logData={selectedLog as any}
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Error Loading Log Details</h3>
                <p className="text-muted-foreground">The selected log data could not be loaded.</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showExportFlow} onOpenChange={handleCloseExportFlow}>
        <DialogContent className="w-[96vw] h-[88vh] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Export Audit Logs</DialogTitle>
          <DialogDescription className="sr-only">Export audit logs in various formats</DialogDescription>
          <AuditLogsExportFlow
            onBack={handleCloseExportFlow}
            onClose={handleCloseExportFlow}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showFilterFlow} onOpenChange={handleCloseFilterFlow}>
        <DialogContent className="w-[96vw] h-[88vh] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Filter Audit Logs</DialogTitle>
          <DialogDescription className="sr-only">Apply advanced filters to audit logs</DialogDescription>
          <AuditLogsFilterFlow
            onBack={handleCloseFilterFlow}
            onClose={handleCloseFilterFlow}
            currentRole={currentRole}
            onApplyFilters={handleApplyFilters}
          />
        </DialogContent>
      </Dialog>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
