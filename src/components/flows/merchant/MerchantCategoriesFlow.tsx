import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Folder,
  FolderOpen,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Settings,
  Eye,
  X,
  FileText,
  Image,
  Archive,
  File,
  Calendar,
  User,
  TrendingUp,
  BarChart3,
  Target,
  Activity,
  CheckCircle,
  Clock,
  AlertTriangle,
  Download,
  Upload,
  Save,
  RefreshCw,
  Grid,
  List,
  SortAsc,
  SortDesc,
  MoreHorizontal
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Switch } from "../../ui/switch";
import { Separator } from "../../ui/separator";
import { UserRole } from "../../../App";

interface MerchantCategoriesFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function MerchantCategoriesFlow({ onBack, onClose, currentRole }: MerchantCategoriesFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const categories = [
    {
      id: "CAT-001",
      name: "Business Documents",
      description: "Core business documentation for merchant onboarding",
      documentCount: 247,
      subcategories: ["Business License", "Articles of Incorporation", "Operating Agreements"],
      status: "active",
      averageProcessingTime: "2.4 hours",
      approvalRate: 92.8,
      lastUpdated: "2024-01-15",
      color: "blue",
      requiredForOnboarding: true,
      autoApprovalEnabled: false,
      maxFileSize: "10 MB",
      allowedFormats: ["PDF", "DOC", "DOCX"],
      reviewRequired: true
    },
    {
      id: "CAT-002",
      name: "Tax Documents",
      description: "Tax certificates and related financial documentation",
      documentCount: 156,
      subcategories: ["Sales Tax Certificate", "EIN Documentation", "Tax ID Verification"],
      status: "active",
      averageProcessingTime: "3.1 hours",
      approvalRate: 89.5,
      lastUpdated: "2024-01-14",
      color: "green",
      requiredForOnboarding: true,
      autoApprovalEnabled: false,
      maxFileSize: "5 MB",
      allowedFormats: ["PDF"],
      reviewRequired: true
    },
    {
      id: "CAT-003",
      name: "Store Images",
      description: "Photographs of store interiors, exteriors, and layouts",
      documentCount: 389,
      subcategories: ["Interior Photos", "Exterior Photos", "Floor Plans", "Signage"],
      status: "active",
      averageProcessingTime: "1.8 hours",
      approvalRate: 94.2,
      lastUpdated: "2024-01-15",
      color: "purple",
      requiredForOnboarding: false,
      autoApprovalEnabled: true,
      maxFileSize: "20 MB",
      allowedFormats: ["JPG", "PNG", "WEBP", "ZIP"],
      reviewRequired: false
    },
    {
      id: "CAT-004",
      name: "Insurance Documents",
      description: "General liability and property insurance policies",
      documentCount: 98,
      subcategories: ["General Liability", "Property Insurance", "Workers Compensation"],
      status: "active",
      averageProcessingTime: "4.2 hours",
      approvalRate: 87.3,
      lastUpdated: "2024-01-13",
      color: "orange",
      requiredForOnboarding: true,
      autoApprovalEnabled: false,
      maxFileSize: "15 MB",
      allowedFormats: ["PDF", "DOC"],
      reviewRequired: true
    },
    {
      id: "CAT-005",
      name: "Product Images",
      description: "Product photographs and menu items",
      documentCount: 567,
      subcategories: ["Menu Items", "Product Catalog", "Promotional Materials"],
      status: "active",
      averageProcessingTime: "1.2 hours",
      approvalRate: 96.8,
      lastUpdated: "2024-01-15",
      color: "emerald",
      requiredForOnboarding: false,
      autoApprovalEnabled: true,
      maxFileSize: "25 MB",
      allowedFormats: ["JPG", "PNG", "WEBP", "ZIP"],
      reviewRequired: false
    },
    {
      id: "CAT-006",
      name: "Financial Records",
      description: "Bank statements and financial verification documents",
      documentCount: 134,
      subcategories: ["Bank Statements", "Financial Statements", "Credit Reports"],
      status: "active",
      averageProcessingTime: "5.1 hours",
      approvalRate: 84.6,
      lastUpdated: "2024-01-12",
      color: "red",
      requiredForOnboarding: true,
      autoApprovalEnabled: false,
      maxFileSize: "8 MB",
      allowedFormats: ["PDF"],
      reviewRequired: true
    },
    {
      id: "CAT-007",
      name: "Legal Agreements",
      description: "Contracts, leases, and other legal documentation",
      documentCount: 76,
      subcategories: ["Lease Agreements", "Service Contracts", "Terms of Service"],
      status: "inactive",
      averageProcessingTime: "6.3 hours",
      approvalRate: 78.9,
      lastUpdated: "2024-01-10",
      color: "gray",
      requiredForOnboarding: false,
      autoApprovalEnabled: false,
      maxFileSize: "12 MB",
      allowedFormats: ["PDF", "DOC"],
      reviewRequired: true
    }
  ];

  const getCategoryIcon = (name: string) => {
    if (name.toLowerCase().includes("image") || name.toLowerCase().includes("photo")) return Image;
    if (name.toLowerCase().includes("document") || name.toLowerCase().includes("legal")) return FileText;
    if (name.toLowerCase().includes("financial") || name.toLowerCase().includes("tax")) return Archive;
    return File;
  };

  const getCategoryColor = (color: string) => {
    const colors = {
      blue: "from-blue-500 to-blue-600",
      green: "from-green-500 to-green-600",
      purple: "from-purple-500 to-purple-600",
      orange: "from-orange-500 to-orange-600",
      emerald: "from-emerald-500 to-emerald-600",
      red: "from-red-500 to-red-600",
      gray: "from-gray-400 to-gray-500"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "inactive": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const filteredCategories = categories.filter(category => {
    if (searchTerm && !category.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !category.description.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    if (statusFilter !== "all" && category.status !== statusFilter) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    const order = sortOrder === "asc" ? 1 : -1;
    return a.name.localeCompare(b.name) * order;
  });

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setEditing(false);
    }, 1500);
  };

  const renderCategoryGrid = () => (
    <AsyncDataContainer
      isLoading={isLoading}
      error={null}
      isEmpty={filteredCategories.length === 0}
      emptyState={{
        icon: Folder,
        title: "No categories found",
        description: "Try adjusting your search or filters"
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => {
        const IconComponent = getCategoryIcon(category.name);
        return (
          <Card 
            key={category.id} 
            className="border border-border/60 cursor-pointer hover:border-indigo-300 transition-all hover:shadow-md"
            onClick={() => {
              setSelectedCategory(category);
              setActiveTab("details");
            }}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${getCategoryColor(category.color)} rounded-xl flex items-center justify-center shadow-lg`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <Badge className={getStatusColor(category.status)}>
                  {category.status}
                </Badge>
              </div>
              
              <h3 className="font-semibold text-foreground mb-2">{category.name}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{category.description}</p>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Documents</span>
                  <span className="font-medium">{category.documentCount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Approval Rate</span>
                  <span className={`font-medium ${category.approvalRate >= 90 ? 'text-green-600' : category.approvalRate >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {category.approvalRate}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Avg Process Time</span>
                  <span className="font-medium">{category.averageProcessingTime}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{category.subcategories.length} subcategories</span>
                  <span>Updated {category.lastUpdated}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
      </div>
    </AsyncDataContainer>
  );

  const renderCategoryList = () => (
    <AsyncDataContainer
      isLoading={isLoading}
      error={null}
      isEmpty={filteredCategories.length === 0}
      emptyState={{
        icon: Folder,
        title: "No categories found",
        description: "Try adjusting your search or filters"
      }}
    >
      <div className="space-y-4">
        {filteredCategories.map((category) => {
        const IconComponent = getCategoryIcon(category.name);
        return (
          <Card 
            key={category.id} 
            className="border border-border/60 cursor-pointer hover:border-indigo-300 transition-all"
            onClick={() => {
              setSelectedCategory(category);
              setActiveTab("details");
            }}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 bg-gradient-to-br ${getCategoryColor(category.color)} rounded-lg flex items-center justify-center`}>
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <div className="font-medium">{category.documentCount}</div>
                    <div className="text-muted-foreground">Documents</div>
                  </div>
                  <div className="text-center">
                    <div className={`font-medium ${category.approvalRate >= 90 ? 'text-green-600' : category.approvalRate >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {category.approvalRate}%
                    </div>
                    <div className="text-muted-foreground">Approval</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium">{category.averageProcessingTime}</div>
                    <div className="text-muted-foreground">Avg Time</div>
                  </div>
                  <Badge className={getStatusColor(category.status)}>
                    {category.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
      </div>
    </AsyncDataContainer>
  );

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Categories</p>
                <p className="text-2xl font-bold text-foreground">{categories.length}</p>
              </div>
              <Folder className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Categories</p>
                <p className="text-2xl font-bold text-green-600">{categories.filter(c => c.status === "active").length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Documents</p>
                <p className="text-2xl font-bold text-purple-600">{categories.reduce((sum, cat) => sum + cat.documentCount, 0).toLocaleString()}</p>
              </div>
              <FileText className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Approval Rate</p>
                <p className="text-2xl font-bold text-emerald-600">
                  {Math.round(categories.reduce((sum, cat) => sum + cat.approvalRate, 0) / categories.length)}%
                </p>
              </div>
              <Target className="w-8 h-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Controls */}
      <Card className="border border-border/60">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search categories..." 
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              >
                {sortOrder === "asc" ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
              </Button>

              <div className="flex border border-border rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={`rounded-r-none ${viewMode === "grid" ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white" : ""}`}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={`rounded-l-none ${viewMode === "list" ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white" : ""}`}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>

              {currentRole !== "fulfillment-staff" && (
                <Button 
                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                  size="sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Category
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Categories Display */}
      {viewMode === "grid" ? renderCategoryGrid() : renderCategoryList()}
    </div>
  );

  const renderDetailsTab = () => (
    <div className="space-y-6">
      {selectedCategory && (
        <>
          {/* Category Header */}
          <Card className="border border-border/60">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${getCategoryColor(selectedCategory.color)} rounded-xl flex items-center justify-center shadow-lg`}>
                    {(() => {
                      const IconComponent = getCategoryIcon(selectedCategory.name);
                      return <IconComponent className="w-8 h-8 text-white" />;
                    })()}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{selectedCategory.name}</h2>
                    <p className="text-muted-foreground">{selectedCategory.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={getStatusColor(selectedCategory.status)}>
                        {selectedCategory.status}
                      </Badge>
                      {selectedCategory.requiredForOnboarding && (
                        <Badge variant="outline" className="border-red-200 dark:border-red-800 text-red-700">
                          Required for Onboarding
                        </Badge>
                      )}
                      {selectedCategory.autoApprovalEnabled && (
                        <Badge variant="outline" className="border-green-200 dark:border-green-800 text-green-700">
                          Auto-Approval Enabled
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                {currentRole !== "fulfillment-staff" && (
                  <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={() => setEditing(!editing)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                )}
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{selectedCategory.documentCount}</div>
                  <div className="text-sm text-muted-foreground">Total Documents</div>
                </div>
                <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{selectedCategory.approvalRate}%</div>
                  <div className="text-sm text-muted-foreground">Approval Rate</div>
                </div>
                <div className="text-center p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{selectedCategory.averageProcessingTime}</div>
                  <div className="text-sm text-muted-foreground">Avg Process Time</div>
                </div>
                <div className="text-center p-3 bg-transparent dark:bg-orange-950/20 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">{selectedCategory.subcategories.length}</div>
                  <div className="text-sm text-muted-foreground">Subcategories</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Category Configuration */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border border-border/60">
              <CardHeader>
                <CardTitle>Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {editing ? (
                  <>
                    <div>
                      <Label>Category Name</Label>
                      <Input defaultValue={selectedCategory.name} />
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Textarea defaultValue={selectedCategory.description} />
                    </div>
                    <div>
                      <Label>Max File Size</Label>
                      <Input defaultValue={selectedCategory.maxFileSize} />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Required for Onboarding</Label>
                        <Switch defaultChecked={selectedCategory.requiredForOnboarding} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Auto-Approval Enabled</Label>
                        <Switch defaultChecked={selectedCategory.autoApprovalEnabled} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Review Required</Label>
                        <Switch defaultChecked={selectedCategory.reviewRequired} />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Max File Size</span>
                      <span className="font-medium">{selectedCategory.maxFileSize}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Allowed Formats</span>
                      <span className="font-medium">{selectedCategory.allowedFormats.join(", ")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Required for Onboarding</span>
                      <Badge className={selectedCategory.requiredForOnboarding ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" : "bg-muted text-foreground"}>
                        {selectedCategory.requiredForOnboarding ? "Yes" : "No"}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Auto-Approval</span>
                      <Badge className={selectedCategory.autoApprovalEnabled ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" : "bg-muted text-foreground"}>
                        {selectedCategory.autoApprovalEnabled ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Review Required</span>
                      <Badge className={selectedCategory.reviewRequired ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" : "bg-muted text-foreground"}>
                        {selectedCategory.reviewRequired ? "Yes" : "No"}
                      </Badge>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <Card className="border border-border/60">
              <CardHeader>
                <CardTitle>Subcategories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {selectedCategory.subcategories.map((sub: string, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <span className="font-medium">{sub}</span>
                      {editing && currentRole !== "fulfillment-staff" && (
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                  {editing && currentRole !== "fulfillment-staff" && (
                    <Button variant="outline" className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Subcategory
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="space-y-6">
      {/* Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Category Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categories.filter(c => c.status === "active").slice(0, 5).map((category) => (
                <div key={category.id} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{category.name}</span>
                    <span>{category.approvalRate}%</span>
                  </div>
                  <Progress value={category.approvalRate} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Processing Times
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categories.filter(c => c.status === "active").slice(0, 5).map((category) => (
                <div key={category.id} className="flex justify-between">
                  <span className="text-sm font-medium">{category.name}</span>
                  <span className="text-sm">{category.averageProcessingTime}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle>Category Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-2">Category</th>
                  <th className="text-left p-2">Documents</th>
                  <th className="text-left p-2">Approval Rate</th>
                  <th className="text-left p-2">Avg Process Time</th>
                  <th className="text-left p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id} className="border-b border-border hover:bg-muted">
                    <td className="p-2 font-medium">{category.name}</td>
                    <td className="p-2">{category.documentCount.toLocaleString()}</td>
                    <td className="p-2">
                      <span className={`${category.approvalRate >= 90 ? 'text-green-600' : category.approvalRate >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {category.approvalRate}%
                      </span>
                    </td>
                    <td className="p-2">{category.averageProcessingTime}</td>
                    <td className="p-2">
                      <Badge className={getStatusColor(category.status)}>
                        {category.status}
                      </Badge>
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

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">

          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Folder className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Document Categories</h1>
            <p className="text-sm text-muted-foreground">Manage and organize document categories</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {editing && (
            <>
              <Button variant="outline" onClick={() => setEditing(false)}>
                Cancel
              </Button>
              <Button 
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </>
          )}

        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="overview" className="mt-0">
                {renderOverviewTab()}
              </TabsContent>
              <TabsContent value="details" className="mt-0">
                {renderDetailsTab()}
              </TabsContent>
              <TabsContent value="analytics" className="mt-0">
                {renderAnalyticsTab()}
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {filteredCategories.length} of {categories.length} categories shown
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
