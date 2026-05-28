import { useState, useEffect } from "react";
import { 
  FileText, 
  Upload, 
  Calendar, 
  User, 
  AlertTriangle, 
  CheckCircle,
  X,
  Save,
  Download,
  Eye,
  Edit,
  Trash2,
  Clock
} from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { Alert, AlertDescription } from "../../ui/alert";
import { toast } from "sonner";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface ComplianceDocument {
  id: string;
  name: string;
  type: string;
  description: string;
  uploadDate: string;
  expiryDate: string;
  status: string;
  uploadedBy: string;
  size: string;
  lastModified: string;
  version: string;
  complianceLevel: string;
  tags: string[];
  category: string;
  viewCount?: number;
  downloadCount?: number;
  notificationDays?: string;
}

interface ComplianceDocumentFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  document?: ComplianceDocument;
  mode?: "view" | "upload" | "edit";
}

export function ComplianceDocumentFlow({
  open,
  onOpenChange,
  document,
  mode = "view"
}: ComplianceDocumentFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [documentData, setDocumentData] = useState({
    name: document?.name || "",
    type: document?.type || "",
    description: document?.description || "",
    expiryDate: document?.expiryDate || "",
    tags: document?.tags || [],
    category: document?.category || "",
    complianceLevel: document?.complianceLevel || "standard",
    notificationDays: document?.notificationDays || "30",
    file: null as File | null
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const documentTypes = [
    { value: "policy", label: "Policy Document", description: "Company policies and guidelines" },
    { value: "procedure", label: "Procedure Manual", description: "Step-by-step procedures" },
    { value: "certification", label: "Certification", description: "Compliance certifications" },
    { value: "training", label: "Training Material", description: "Training documents and resources" },
    { value: "audit", label: "Audit Report", description: "Internal and external audit reports" },
    { value: "regulation", label: "Regulatory Document", description: "Government regulations and standards" }
  ];

  const complianceLevels = [
    { value: "standard", label: "Standard", color: "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400" },
    { value: "critical", label: "Critical", color: "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" },
    { value: "high", label: "High", color: "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400" },
    { value: "medium", label: "Medium", color: "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" }
  ];

  const mockDocument = document || {
    id: "DOC-001",
    name: "Warehouse Safety Protocol 2024",
    type: "policy",
    description: "Comprehensive safety guidelines for warehouse operations",
    uploadDate: "2024-01-01",
    expiryDate: "2024-12-31",
    status: "active",
    uploadedBy: "Admin User",
    size: "2.4 MB",
    lastModified: "2024-01-15",
    version: "1.2",
    complianceLevel: "critical",
    tags: ["safety", "warehouse", "operations"],
    category: "operational",
    viewCount: 45,
    downloadCount: 23
  };

  const handleInputChange = (field: string, value: string | string[]) => {
    setDocumentData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setDocumentData(prev => ({
        ...prev,
        file: file
      }));
    }
  };

  const handleSaveDocument = () => {
    toast.success(`Document ${mode === "upload" ? "uploaded" : "updated"} successfully`, {
      description: `${documentData.name} has been ${mode === "upload" ? "uploaded" : "updated"}`
    });
    onOpenChange(false);
    setCurrentStep(1);
  };

  const handleDownload = () => {
    toast.success("Download started", {
      description: `${mockDocument.name} is being downloaded`
    });
  };

  const handleDelete = () => {
    toast.success("Document deleted", {
      description: `${mockDocument.name} has been removed from the system`
    });
    onOpenChange(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "expiring": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "expired": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getDocumentTypeInfo = (type: string) => {
    return documentTypes.find(t => t.value === type);
  };

  const isExpiringSoon = () => {
    const expiryDate = new Date(mockDocument.expiryDate);
    const today = new Date();
    const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
    return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
  };

  const isExpired = () => {
    const expiryDate = new Date(mockDocument.expiryDate);
    const today = new Date();
    return expiryDate < today;
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return mode === "view" ? "Document Details" : "Document Information";
      case 2: return "Upload & Metadata";
      case 3: return "Review & Confirm";
      default: return "Document Management";
    }
  };

  return (
    <UnifiedDialog 
      open={open} 
      onOpenChange={onOpenChange}
      title={mode === "view" ? mockDocument.name : `${mode === "upload" ? "Upload" : "Edit"} Document`}
      description={getStepTitle()}
      maxWidth="3xl"
    >
      <div className="space-y-6">
        {mode === "view" && (
          <div className="space-y-6">
            {/* Expiry Warning */}
            {(isExpiringSoon() || isExpired()) && (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  {isExpired() 
                    ? "This document has expired and needs to be renewed."
                    : "This document will expire soon. Please review and update if necessary."
                  }
                </AlertDescription>
              </Alert>
            )}

            {/* Document Overview */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Document Information
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(mockDocument.status)}>
                      {mockDocument.status}
                    </Badge>
                    <Badge className={
                      complianceLevels.find(l => l.value === mockDocument.complianceLevel)?.color
                    }>
                      {complianceLevels.find(l => l.value === mockDocument.complianceLevel)?.label}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Document ID</p>
                      <p className="font-semibold text-foreground">{mockDocument.id}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Type</p>
                      <p className="font-medium">{getDocumentTypeInfo(mockDocument.type)?.label}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Category</p>
                      <p className="font-medium capitalize">{mockDocument.category}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">File Size</p>
                      <p className="font-medium">{mockDocument.size}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Version</p>
                      <p className="font-medium">{mockDocument.version}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Uploaded By</p>
                      <p className="font-medium">{mockDocument.uploadedBy}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Upload Date</p>
                      <p className="font-medium">{mockDocument.uploadDate}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Expiry Date</p>
                      <p className={`font-medium ${isExpired() ? 'text-red-600' : isExpiringSoon() ? 'text-yellow-600' : ''}`}>
                        {mockDocument.expiryDate}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Last Modified</p>
                      <p className="font-medium">{mockDocument.lastModified}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Usage Stats</p>
                      <p className="font-medium">{mockDocument.viewCount} views • {mockDocument.downloadCount} downloads</p>
                    </div>
                  </div>
                </div>
                
                {mockDocument.description && (
                  <div className="mt-4 p-3 bg-muted rounded-lg">
                    <p className="text-sm font-medium text-foreground">Description</p>
                    <p className="text-sm text-muted-foreground mt-1">{mockDocument.description}</p>
                  </div>
                )}

                {mockDocument.tags && mockDocument.tags.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-muted-foreground mb-2">Tags</p>
                    <div className="flex gap-2">
                      {mockDocument.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Document Actions */}
            <div className="flex gap-3">
              <Button onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button variant="outline">
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button variant="destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </div>
          </div>
        )}

        {(mode === "upload" || mode === "edit") && (
          <div className="space-y-6">
            {/* Progress Steps for Upload */}
            {mode === "upload" && (
              <div className="flex items-center justify-between">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`flex items-center ${step < 3 ? 'flex-1' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= currentStep 
                        ? 'bg-primary text-white' 
                        : 'bg-gray-200 text-muted-foreground'
                    }`}>
                      {step}
                    </div>
                    {step < 3 && (
                      <div className={`flex-1 h-0.5 mx-2 ${
                        step < currentStep ? 'bg-primary' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Step 1: Document Information */}
            {(currentStep === 1 || mode === "edit") && (
              <Card>
                <CardHeader>
                  <CardTitle>Document Information</CardTitle>
                  <CardDescription>
                    Provide basic information about the document
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Document Name</Label>
                    <Input
                      id="name"
                      value={documentData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="e.g., Warehouse Safety Protocol 2024"
                    />
                  </div>

                  <div>
                    <Label htmlFor="type">Document Type</Label>
                    <Select
                      value={documentData.type}
                      onValueChange={(value) => handleInputChange("type", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select document type" />
                      </SelectTrigger>
                      <SelectContent>
                        {documentTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            <div>
                              <p className="font-medium">{type.label}</p>
                              <p className="text-xs text-muted-foreground">{type.description}</p>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="complianceLevel">Compliance Level</Label>
                    <Select
                      value={documentData.complianceLevel}
                      onValueChange={(value) => handleInputChange("complianceLevel", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {complianceLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value}>
                            {level.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="expiryDate">Expiry Date</Label>
                    <Input
                      id="expiryDate"
                      type="date"
                      value={documentData.expiryDate}
                      onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="notificationDays">Expiry Notification (days before)</Label>
                    <Input
                      id="notificationDays"
                      type="number"
                      value={documentData.notificationDays}
                      onChange={(e) => handleInputChange("notificationDays", e.target.value)}
                      placeholder="30"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={documentData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      placeholder="Describe the document and its purpose..."
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: File Upload (Upload mode only) */}
            {mode === "upload" && currentStep === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle>Upload Document</CardTitle>
                  <CardDescription>
                    Upload the document file and set additional metadata
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="file">Select File</Label>
                    <Input
                      id="file"
                      type="file"
                      onChange={handleFileUpload}
                      accept=".pdf,.doc,.docx,.txt,.xls,.xlsx"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Supported formats: PDF, DOC, DOCX, TXT, XLS, XLSX (Max 10MB)
                    </p>
                  </div>

                  {documentData.file && (
                    <div className="p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-900">
                          {documentData.file.name}
                        </span>
                        <span className="text-xs text-green-700">
                          ({(documentData.file.size / 1024 / 1024).toFixed(2)} MB)
                        </span>
                      </div>
                    </div>
                  )}

                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={documentData.category}
                      onValueChange={(value) => handleInputChange("category", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="operational">Operational</SelectItem>
                        <SelectItem value="safety">Safety</SelectItem>
                        <SelectItem value="quality">Quality</SelectItem>
                        <SelectItem value="regulatory">Regulatory</SelectItem>
                        <SelectItem value="training">Training</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="tags">Tags (comma-separated)</Label>
                    <Input
                      id="tags"
                      value={documentData.tags.join(", ")}
                      onChange={(e) => handleInputChange("tags", e.target.value.split(", ").filter(Boolean))}
                      placeholder="safety, warehouse, operations"
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Review (Upload mode only) */}
            {mode === "upload" && currentStep === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle>Review & Confirm</CardTitle>
                  <CardDescription>
                    Please review the document details before uploading
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Document Name</p>
                      <p className="font-medium">{documentData.name}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Type</p>
                      <p className="font-medium">
                        {getDocumentTypeInfo(documentData.type)?.label}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Compliance Level</p>
                      <p className="font-medium capitalize">{documentData.complianceLevel}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Expiry Date</p>
                      <p className="font-medium">{documentData.expiryDate}</p>
                    </div>
                  </div>

                  {documentData.file && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm font-medium text-muted-foreground">File</p>
                      <p className="font-medium">{documentData.file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(documentData.file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  )}

                  {documentData.description && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Description</p>
                      <p className="text-sm text-foreground">{documentData.description}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              {mode === "upload" ? (
                <>
                  <Button
                    variant="outline"
                    onClick={currentStep === 1 ? () => onOpenChange(false) : () => setCurrentStep(currentStep - 1)}
                  >
                    {currentStep === 1 ? (
                      <>
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </>
                    ) : (
                      "Previous"
                    )}
                  </Button>

                  {currentStep < 3 ? (
                    <Button onClick={() => setCurrentStep(currentStep + 1)}>
                      Next
                    </Button>
                  ) : (
                    <Button onClick={handleSaveDocument}>
                      <Save className="w-4 h-4 mr-2" />
                      Upload Document
                    </Button>
                  )}
                </>
              ) : (
                <div className="flex gap-2 ml-auto">
                  <Button variant="outline" onClick={() => onOpenChange(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSaveDocument}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </UnifiedDialog>
  );
}
