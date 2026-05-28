import { useState, useEffect } from 'react';
import { 
  Upload, 
  Search, 
  Filter, 
  Plus, 
  FileText,
  Image,
  File,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  User,
  Calendar,
  Download,
  Eye,
  Trash2,
  Archive,
  FileCheck,
  TrendingUp,
  BarChart3,
  Activity,
  Target,
  Zap,
  Folder
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../ui/dialog";
import { UserRole } from "../../App";

// Import flow components
import { MerchantUploadDocumentFlow } from "../flows/merchant/MerchantUploadDocumentFlow";
import { MerchantReviewDocumentFlow } from "../flows/merchant/MerchantReviewDocumentFlow";
import { MerchantFilterFlow } from "../flows/merchant/MerchantFilterFlow";
import { MerchantCategoriesFlow } from "../flows/merchant/MerchantCategoriesFlow";
import { MerchantMonitorFlow } from "../flows/merchant/MerchantMonitorFlow";
import { MerchantViewDocumentFlow } from "../flows/merchant/MerchantViewDocumentFlow";
import { AsyncDataContainer } from "../ui/async-data-container";

interface MerchantUploadsPageProps {
  currentRole: UserRole;
}

interface Upload {
  id: string;
  merchant: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  uploadedBy: string;
  uploadDate: string;
  status: string;
  category: string;
  description: string;
  reviewNotes: string | null;
  priority: string;
}

interface FilterOptions {
  statusFilter?: string;
  categoryFilter?: string;
  priorityFilter?: string;
  dateRange?: string;
}

export function MerchantUploadsPage({ currentRole }: MerchantUploadsPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [activeTab, setActiveTab] = useState("pending");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  // Flow dialog states
  const [showUploadDocument, setShowUploadDocument] = useState(false);
  const [showReviewDocument, setShowReviewDocument] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [showViewCategories, setShowViewCategories] = useState(false);
  const [showMonitorProcessing, setShowMonitorProcessing] = useState(false);
  const [showDocumentDetails, setShowDocumentDetails] = useState(false);
  const [selectedUpload, setSelectedUpload] = useState<Upload | null>(null);

  const uploads = [
    {
      id: "UP-001",
      merchant: "TechCorp Solutions",
      fileName: "business_license.pdf",
      fileType: "document",
      fileSize: "2.4 MB",
      uploadedBy: "John Smith",
      uploadDate: "2 hours ago",
      status: "pending-review",
      category: "Business Documents",
      description: "Business license for merchant onboarding",
      reviewNotes: null,
      priority: "high"
    },
    {
      id: "UP-002", 
      merchant: "Quick Mart",
      fileName: "store_photos.zip",
      fileType: "archive",
      fileSize: "15.7 MB",
      uploadedBy: "Sarah Johnson",
      uploadDate: "4 hours ago",
      status: "approved",
      category: "Store Images",
      description: "Interior and exterior store photographs",
      reviewNotes: "All photos meet quality standards",
      priority: "medium"
    },
    {
      id: "UP-003",
      merchant: "Retail Express",
      fileName: "tax_certificate.pdf",
      fileType: "document",
      fileSize: "1.8 MB",
      uploadedBy: "Mike Chen",
      uploadDate: "1 day ago",
      status: "rejected",
      category: "Tax Documents",
      description: "Sales tax certificate",
      reviewNotes: "Document expired - please upload current certificate",
      priority: "high"
    },
    {
      id: "UP-004",
      merchant: "Food Haven",
      fileName: "menu_images.zip",
      fileType: "archive",
      fileSize: "8.3 MB",
      uploadedBy: "Lisa Wang",
      uploadDate: "3 hours ago",
      status: "processing",
      category: "Product Images",
      description: "Food menu item photographs",
      reviewNotes: null,
      priority: "low"
    },
    {
      id: "UP-005",
      merchant: "Urban Style",
      fileName: "insurance_policy.pdf",
      fileType: "document",
      fileSize: "3.1 MB",
      uploadedBy: "David Wilson",
      uploadDate: "30 minutes ago",
      status: "pending-review",
      category: "Insurance Documents",
      description: "General liability insurance policy",
      reviewNotes: null,
      priority: "medium"
    }
  ];

  // Action handlers
  const handleUploadDocument = () => setShowUploadDocument(true);
  const handleViewCategories = () => setShowViewCategories(true);
  const handleFilter = () => setShowFilter(true);
  
  const handleReviewUpload = (upload: Upload) => {
    setSelectedUpload(upload);
    setShowReviewDocument(true);
  };

  const handleDownloadUpload = (upload: Upload) => {
    // Simulate download
    alert(`Downloading ${upload.fileName}...`);
  };

  const handleMonitorUpload = (upload: Upload) => {
    setSelectedUpload(upload);
    setShowMonitorProcessing(true);
  };

  const handleViewUpload = (upload: Upload) => {
    setSelectedUpload(upload);
    setShowDocumentDetails(true);
  };

  const handleResubmitUpload = (upload: Upload) => {
    // Navigate to upload flow with pre-filled data
    setSelectedUpload(upload);
    setShowUploadDocument(true);
  };

  const handleApplyFilters = (filters: FilterOptions) => {
    // Apply filters to the uploads list
    console.log("Applied filters:", filters);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending-review": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "processing": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "approved": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "rejected": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending-review": return <Clock className="w-3 h-3" />;
      case "processing": return <Upload className="w-3 h-3" />;
      case "approved": return <CheckCircle className="w-3 h-3" />;
      case "rejected": return <XCircle className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "medium": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400"; 
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case "document": return FileText;
      case "image": return Image;
      case "archive": return Archive;
      default: return File;
    }
  };

  const filteredUploads = uploads.filter(upload => {
    // Apply search filter
    if (searchTerm && !upload.fileName.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !upload.merchant.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !upload.category.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    // Apply status filter
    if (statusFilter !== "all" && upload.status !== statusFilter) {
      return false;
    }
    
    // Apply category filter
    if (categoryFilter !== "all" && upload.category !== categoryFilter) {
      return false;
    }
    
    // Apply priority filter
    if (priorityFilter !== "all" && upload.priority !== priorityFilter) {
      return false;
    }
    
    return true;
  });

  const pendingUploads = filteredUploads.filter(u => u.status === "pending-review");
  const processingUploads = filteredUploads.filter(u => u.status === "processing");
  const completedUploads = filteredUploads.filter(u => u.status === "approved" || u.status === "rejected");

  // Enhanced upload item with interactive buttons
  const EnhancedUploadItem = ({ upload, showActions = true }: { upload: Upload, showActions?: boolean }) => {
    const FileIcon = getFileIcon(upload.fileType);

    const getUploadActions = () => {
      switch (upload.status) {
        case "pending-review":
          return (
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleReviewUpload(upload)}
                className="hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300"
              >
                <Eye className="w-4 h-4 mr-1" />
                Review
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleDownloadUpload(upload)}
                className="hover:bg-transparent dark:bg-green-950/20 dark:hover:bg-green-950/20 dark:bg-green-950/20 hover:border-green-300"
              >
                <Download className="w-4 h-4 mr-1" />
                Download
              </Button>
            </div>
          );
        case "processing":
          return (
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleMonitorUpload(upload)}
              className="hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300"
            >
              <Eye className="w-4 h-4 mr-1" />
              Monitor
            </Button>
          );
        case "approved":
        case "rejected":
          return (
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleViewUpload(upload)}
                className="hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300"
              >
                <Eye className="w-4 h-4 mr-1" />
                View
              </Button>
              {upload.status === "rejected" && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleResubmitUpload(upload)}
                  className="hover:bg-transparent dark:bg-orange-950/20 dark:hover:bg-orange-950/20 dark:bg-orange-950/20 hover:border-orange-300"
                >
                  <Upload className="w-4 h-4 mr-1" />
                  Resubmit
                </Button>
              )}
            </div>
          );
        default:
          return null;
      }
    };

    return (
      <div className="p-4 hover:bg-muted/50 transition-colors">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              upload.status === "pending-review" ? "bg-transparent dark:bg-yellow-950/30" :
              upload.status === "processing" ? "bg-transparent dark:bg-blue-950/30" :
              upload.status === "approved" ? "bg-transparent dark:bg-green-950/30" :
              upload.status === "rejected" ? "bg-transparent dark:bg-red-950/30" : "bg-muted"
            }`}>
              <FileIcon className={`w-5 h-5 ${
                upload.status === "pending-review" ? "text-yellow-600" :
                upload.status === "processing" ? "text-blue-600" :
                upload.status === "approved" ? "text-green-600" :
                upload.status === "rejected" ? "text-red-600" : "text-muted-foreground"
              }`} />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">{upload.fileName}</span>
                <Badge className={`text-xs ${getStatusColor(upload.status)}`}>
                  {getStatusIcon(upload.status)}
                  <span className="ml-1">{upload.status === "pending-review" ? "Pending Review" : upload.status.charAt(0).toUpperCase() + upload.status.slice(1).replace('-', ' ')}</span>
                </Badge>
                <Badge className={`text-xs ${getPriorityColor(upload.priority)}`}>
                  {upload.priority.toUpperCase()}
                </Badge>
              </div>
              <span className="text-sm text-muted-foreground">{upload.merchant} • {upload.category}</span>
              <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                <span className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {upload.uploadedBy}
                </span>
                <span className="flex items-center gap-1">
                  <File className="w-3 h-3" />
                  {upload.fileSize}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {upload.uploadDate}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right max-w-48">
              <div className="text-sm font-medium text-foreground">{upload.description}</div>
              <div className="text-xs text-muted-foreground">Description</div>
            </div>
            {showActions && getUploadActions()}
          </div>
        </div>
        {upload.reviewNotes && (
          <div className="mt-2 ml-14 text-xs text-muted-foreground bg-muted p-2 rounded">
            <strong>Review Notes:</strong> {upload.reviewNotes}
          </div>
        )}
      </div>
    );
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="flex-1 bg-muted/30 min-h-full w-full">
      <div className="px-3 sm:px-4 lg:px-6 xl:px-8 2xl:px-12 3xl:px-16 py-4 sm:py-6 lg:py-8">
        <div className="mx-auto space-y-4 sm:space-y-6 lg:space-y-8 xl:space-y-10 max-w-none xl:max-w-[1400px] 2xl:max-w-[1600px] 3xl:max-w-[1800px]">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Upload className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">Merchant Uploads</h1>
              <p className="text-sm text-muted-foreground font-medium leading-tight">Process merchant data and document uploads</p>
            </div>
          </div>
          <Button 
            onClick={handleUploadDocument}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
          >
            <Plus className="w-4 h-4 mr-2" />
            Upload Document
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border border-border/60 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pending Review</p>
                  <p className="text-2xl font-bold text-foreground">{pendingUploads.length}</p>
                </div>
                <div className="w-10 h-10 bg-transparent dark:bg-yellow-950/30 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border/60 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Processed Today</p>
                  <p className="text-2xl font-bold text-foreground">67</p>
                </div>
                <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                  <FileCheck className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border/60 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg Review Time</p>
                  <p className="text-2xl font-bold text-foreground">4.2h</p>
                </div>
                <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border/60 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Approval Rate</p>
                  <p className="text-2xl font-bold text-foreground">89.3%</p>
                </div>
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Processing Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2 border border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Daily Processing Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Today's Target Progress</span>
                  <span className="font-medium">67 of 85 documents (79%)</span>
                </div>
                <Progress 
                  value={79} 
                  className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                />
                <div className="grid grid-cols-3 gap-4 pt-2">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-green-600">58</div>
                    <div className="text-xs text-muted-foreground">Approved</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-red-600">9</div>
                    <div className="text-xs text-muted-foreground">Rejected</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-yellow-600">18</div>
                    <div className="text-xs text-muted-foreground">Pending</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Folder className="w-4 h-4" />
                Document Categories
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Business Documents</span>
                <span className="font-medium text-blue-600">34</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Tax Documents</span>
                <span className="font-medium text-purple-600">18</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Store Images</span>
                <span className="font-medium text-green-600">22</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Insurance</span>
                <span className="font-medium text-orange-600">11</span>
              </div>
              <Button 
                variant="outline" 
                className="w-full mt-4 hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300"
                onClick={handleViewCategories}
              >
                <Eye className="w-4 h-4 mr-2" />
                View All Categories
              </Button>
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
                    placeholder="Search by file name, merchant, or category..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleFilter}
                  className="hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending-review">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Business Documents">Business Documents</SelectItem>
                    <SelectItem value="Tax Documents">Tax Documents</SelectItem>
                    <SelectItem value="Store Images">Store Images</SelectItem>
                    <SelectItem value="Insurance Documents">Insurance</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Uploads Tabs */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="pending">Pending Review ({pendingUploads.length})</TabsTrigger>
                <TabsTrigger value="processing">Processing ({processingUploads.length})</TabsTrigger>
                <TabsTrigger value="completed">Completed ({completedUploads.length})</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="pending" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {pendingUploads.map((upload) => (
                    <EnhancedUploadItem key={upload.id} upload={upload} />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="processing" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {processingUploads.map((upload) => (
                    <EnhancedUploadItem key={upload.id} upload={upload} />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="completed" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {completedUploads.map((upload) => (
                    <EnhancedUploadItem key={upload.id} upload={upload} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Flow Dialogs */}
      <Dialog open={showUploadDocument} onOpenChange={setShowUploadDocument}>
        <DialogContent className="w-[96vw] h-[88vh] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Upload Document</DialogTitle>
          <DialogDescription className="sr-only">Upload merchant documents for review</DialogDescription>
          <MerchantUploadDocumentFlow
            onBack={() => setShowUploadDocument(false)}
            onClose={() => setShowUploadDocument(false)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showReviewDocument} onOpenChange={setShowReviewDocument}>
        <DialogContent className="w-[96vw] h-[88vh] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Review Document</DialogTitle>
          <DialogDescription className="sr-only">Review and approve/reject uploaded documents</DialogDescription>
          <MerchantReviewDocumentFlow
            onBack={() => setShowReviewDocument(false)}
            onClose={() => setShowReviewDocument(false)}
            currentRole={currentRole}
            uploadData={selectedUpload as any}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showFilter} onOpenChange={setShowFilter}>
        <DialogContent className="w-[96vw] h-[88vh] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Filter Documents</DialogTitle>
          <DialogDescription className="sr-only">Filter and search documents by various criteria</DialogDescription>
          <MerchantFilterFlow
            onBack={() => setShowFilter(false)}
            onClose={() => setShowFilter(false)}
            currentRole={currentRole}
            onApplyFilters={handleApplyFilters as any}
          />
        </DialogContent>
      </Dialog>

      {/* View Categories Flow Dialog */}
      <Dialog open={showViewCategories} onOpenChange={setShowViewCategories}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">View Categories</DialogTitle>
          <DialogDescription className="sr-only">View and manage all document categories</DialogDescription>
          <MerchantCategoriesFlow
            onBack={() => setShowViewCategories(false)}
            onClose={() => setShowViewCategories(false)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Monitor Processing Flow Dialog */}
      <Dialog open={showMonitorProcessing} onOpenChange={setShowMonitorProcessing}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Monitor Processing</DialogTitle>
          <DialogDescription className="sr-only">Real-time monitoring of document processing</DialogDescription>
          <MerchantMonitorFlow
            onBack={() => setShowMonitorProcessing(false)}
            onClose={() => setShowMonitorProcessing(false)}
            currentRole={currentRole}
            uploadData={selectedUpload as any}
          />
        </DialogContent>
      </Dialog>

      {/* View Document Details Flow Dialog */}
      <Dialog open={showDocumentDetails} onOpenChange={setShowDocumentDetails}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Document Details</DialogTitle>
          <DialogDescription className="sr-only">Detailed document viewer with annotations and approval workflows</DialogDescription>
          <MerchantViewDocumentFlow
            onBack={() => setShowDocumentDetails(false)}
            onClose={() => setShowDocumentDetails(false)}
            currentRole={currentRole}
            documentData={selectedUpload as any}
          />
        </DialogContent>
      </Dialog>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
