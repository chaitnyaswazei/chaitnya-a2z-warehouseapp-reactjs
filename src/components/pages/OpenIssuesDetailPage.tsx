import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  ArrowLeft, 
  Search, 
  Filter,
  AlertTriangle,
  Clock,
  User,
  MessageSquare,
  CheckCircle,
  XCircle,
  Calendar,
  ChevronRight,
  AlertCircle,
  Zap
} from "lucide-react";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";

interface OpenIssuesDetailPageProps {
  currentRole: UserRole;
  onBack: () => void;
}

interface Issue {
  id: string;
  title: string;
  description: string;
  severity: "critical" | "high" | "medium" | "low";
  status: "open" | "in-progress" | "escalated" | "resolved";
  category: "system" | "hardware" | "process" | "quality" | "safety";
  assignedTo: string;
  reportedBy: string;
  createdAt: string;
  updatedAt: string;
  estimatedResolution: string;
  impact: string;
  actions: number;
}

// Mock data for open issues
const mockIssues: Issue[] = [
  {
    id: "ISS-001",
    title: "Scanner Battery Life Critical",
    description: "Multiple handheld scanners showing rapid battery drain, affecting productivity in Zone A",
    severity: "critical",
    status: "escalated",
    category: "hardware",
    assignedTo: "Michael Chen",
    reportedBy: "Sarah Johnson",
    createdAt: "2024-01-15T08:30:00Z",
    updatedAt: "2024-01-15T14:20:00Z",
    estimatedResolution: "2024-01-16T17:00:00Z",
    impact: "15% productivity decrease in Zone A",
    actions: 3
  },
  {
    id: "ISS-002", 
    title: "Inventory Sync Delays",
    description: "Real-time inventory updates experiencing 5-10 minute delays during peak hours",
    severity: "high",
    status: "in-progress",
    category: "system",
    assignedTo: "David Park",
    reportedBy: "Lisa Wong",
    createdAt: "2024-01-15T11:15:00Z",
    updatedAt: "2024-01-15T15:45:00Z",
    estimatedResolution: "2024-01-17T12:00:00Z",
    impact: "Order fulfillment accuracy affected",
    actions: 2
  },
  {
    id: "ISS-003",
    title: "Safety Protocol Compliance",
    description: "Forklift operators not following new safety protocols in warehouse sections B and C",
    severity: "high",
    status: "open",
    category: "safety",
    assignedTo: "Jennifer Martinez",
    reportedBy: "Robert Kim",
    createdAt: "2024-01-15T13:45:00Z",
    updatedAt: "2024-01-15T13:45:00Z",
    estimatedResolution: "2024-01-18T16:00:00Z",
    impact: "Potential safety incidents",
    actions: 1
  },
  {
    id: "ISS-004",
    title: "Package Damage Reports Increase",
    description: "30% increase in damaged packages reported in the last week, investigating root causes",
    severity: "medium",
    status: "in-progress",
    category: "quality",
    assignedTo: "Alex Thompson",
    reportedBy: "Emma Davis",
    createdAt: "2024-01-14T16:20:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
    estimatedResolution: "2024-01-19T14:00:00Z",
    impact: "Merchant satisfaction declining",
    actions: 4
  },
  {
    id: "ISS-005",
    title: "Pick Path Optimization Needed",
    description: "Current pick paths causing inefficiencies, staff reporting excessive walking distances",
    severity: "medium",
    status: "open",
    category: "process",
    assignedTo: "Ryan Foster",
    reportedBy: "Taylor Wilson",
    createdAt: "2024-01-14T09:10:00Z",
    updatedAt: "2024-01-15T08:15:00Z",
    estimatedResolution: "2024-01-20T15:00:00Z",
    impact: "Extended pick times",
    actions: 1
  },
  {
    id: "ISS-006",
    title: "Label Printer Network Issues",
    description: "Intermittent connectivity issues with label printers causing print queue backups",
    severity: "medium",
    status: "open",
    category: "hardware",
    assignedTo: "Kevin Brown",
    reportedBy: "Amanda Garcia",
    createdAt: "2024-01-15T07:25:00Z",
    updatedAt: "2024-01-15T12:40:00Z",
    estimatedResolution: "2024-01-17T10:00:00Z",
    impact: "Shipping delays",
    actions: 2
  }
];

const getSeverityColor = (severity: Issue['severity']) => {
  switch (severity) {
    case "critical": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
    case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800";
    case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
    case "low": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800";
  }
};

const getStatusColor = (status: Issue['status']) => {
  switch (status) {
    case "open": return "bg-muted text-foreground border-border";
    case "in-progress": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800";
    case "escalated": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
    case "resolved": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
  }
};

const getCategoryIcon = (category: Issue['category']) => {
  switch (category) {
    case "system": return <Zap className="w-4 h-4" />;
    case "hardware": return <AlertTriangle className="w-4 h-4" />;
    case "process": return <Clock className="w-4 h-4" />;
    case "quality": return <CheckCircle className="w-4 h-4" />;
    case "safety": return <AlertCircle className="w-4 h-4" />;
  }
};

export function OpenIssuesDetailPage({ currentRole, onBack }: OpenIssuesDetailPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Filter issues based on search and filters
  const filteredIssues = mockIssues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSeverity = selectedSeverity === "all" || issue.severity === selectedSeverity;
    const matchesStatus = selectedStatus === "all" || issue.status === selectedStatus;
    const matchesCategory = selectedCategory === "all" || issue.category === selectedCategory;

    return matchesSearch && matchesSeverity && matchesStatus && matchesCategory;
  });

  // Group issues by status for summary
  const issuesByStatus = {
    open: filteredIssues.filter(issue => issue.status === "open").length,
    inProgress: filteredIssues.filter(issue => issue.status === "in-progress").length,
    escalated: filteredIssues.filter(issue => issue.status === "escalated").length,
    critical: filteredIssues.filter(issue => issue.severity === "critical").length
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatEstimatedResolution = (dateString: string) => {
    const now = new Date();
    const resolution = new Date(dateString);
    const diffHours = Math.round((resolution.getTime() - now.getTime()) / (1000 * 60 * 60));
    
    if (diffHours < 0) return "Overdue";
    if (diffHours < 24) return `${diffHours}h remaining`;
    return `${Math.ceil(diffHours / 24)}d remaining`;
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="flex-1 overflow-auto">
      <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-border z-10">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onBack}
                className="hover:bg-muted"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div>
                <h1 className="text-xl font-semibold text-foreground">Open Issues</h1>
                <p className="text-sm text-muted-foreground">Monitor and manage active issues across the warehouse</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Open Issues</p>
                  <p className="text-2xl font-bold text-foreground">{filteredIssues.length}</p>
                </div>
                <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Critical Issues</p>
                  <p className="text-2xl font-bold text-red-600">{issuesByStatus.critical}</p>
                </div>
                <div className="w-12 h-12 bg-transparent dark:bg-red-950/20 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">In Progress</p>
                  <p className="text-2xl font-bold text-blue-600">{issuesByStatus.inProgress}</p>
                </div>
                <div className="w-12 h-12 bg-transparent dark:bg-blue-950/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Escalated</p>
                  <p className="text-2xl font-bold text-orange-600">{issuesByStatus.escalated}</p>
                </div>
                <div className="w-12 h-12 bg-transparent dark:bg-orange-950/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-orange-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search issues by title, description, or ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue placeholder="Severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severities</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="escalated">Escalated</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                    <SelectItem value="hardware">Hardware</SelectItem>
                    <SelectItem value="process">Process</SelectItem>
                    <SelectItem value="quality">Quality</SelectItem>
                    <SelectItem value="safety">Safety</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Issues List */}
        <div className="space-y-4">
          {(() => {
            // Filter issues to show only those raised by warehouse users (fulfillment-staff)
            const warehouseUserIssues = filteredIssues.filter(issue => 
              (issue as any).raisedBy === "fulfillment-staff" || 
              (issue as any).createdBy === "fulfillment-staff" ||
              (issue.reportedBy && (issue.reportedBy as any).role === "fulfillment-staff")
            );
            
            return warehouseUserIssues.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <User className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No Warehouse User Issues Found</h3>
                  <p className="text-muted-foreground">
                    No issues raised by warehouse users match your current filters. 
                    {filteredIssues.length > 0 
                      ? " Try adjusting your search criteria or check issues from other user types."
                      : " Try adjusting your search criteria."
                    }
                  </p>
                  {filteredIssues.length > 0 && (
                    <div className="mt-3 text-sm text-muted-foreground">
                      {filteredIssues.length} total issue{filteredIssues.length !== 1 ? 's' : ''} available from all users
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              warehouseUserIssues.map((issue) => (
                <Card key={issue.id} className="hover:shadow-md transition-shadow duration-200 border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center gap-2">
                            {getCategoryIcon(issue.category)}
                            <span className="font-mono text-sm text-muted-foreground">{issue.id}</span>
                          </div>
                          <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800 font-medium">
                            WAREHOUSE USER
                          </Badge>
                          <Badge className={`${getSeverityColor(issue.severity)} font-medium`}>
                            {issue.severity.toUpperCase()}
                          </Badge>
                          <Badge className={`${getStatusColor(issue.status)} font-medium`}>
                            {issue.status.replace('-', ' ').toUpperCase()}
                          </Badge>
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">{issue.title}</h3>
                        <p className="text-muted-foreground mb-4">{issue.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Assigned to:</span>
                            <span className="font-medium">{issue.assignedTo}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Created:</span>
                            <span className="font-medium">{formatDate(issue.createdAt)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">ETA:</span>
                            <span className="font-medium">{formatEstimatedResolution(issue.estimatedResolution)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Actions:</span>
                            <span className="font-medium">{issue.actions}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 ml-4">
                        <Button variant="outline" size="sm">
                          View Details
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                    
                    {issue.impact && (
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          <span className="text-sm font-medium text-amber-800">Impact:</span>
                          <span className="text-sm text-amber-700">{issue.impact}</span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            );
          })()}
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
