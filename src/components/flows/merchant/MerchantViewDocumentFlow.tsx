import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft, 
  Eye, 
  X, 
  Download, 
  Printer, 
  Share2, 
  Edit, 
  Save, 
  CheckCircle, 
  XCircle, 
  Clock, 
  MessageSquare,
  FileText,
  Image,
  Archive,
  File,
  User,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Star,
  ThumbsUp,
  ThumbsDown,
  AlertTriangle,
  Info,
  Plus,
  Minus,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Maximize,
  History,
  Tag,
  Flag,
  Paperclip,
  RefreshCw,
  Upload,
  Copy,
  ExternalLink,
  Shield,
  Lock,
  Settings,
  Maximize2
} from "lucide-react";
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
import { DocumentViewerDialog } from "../components/DocumentViewerDialog";

interface DocumentData {
  id: string;
  uploadId: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  merchant: string;
  merchantContact: string;
  merchantPhone: string;
  category: string;
  subcategory: string;
  uploadedBy: string;
  uploadDate: string;
  status: string;
  priority: string;
  description: string;
  reviewNotes: string | null;
  expirationDate?: string;
  issueDate?: string;
  issuingAuthority?: string;
  documentNumber?: string;
  securityLevel?: string;
  tags?: string[];
  [key: string]: string | string[] | null | undefined;
}

interface MerchantViewDocumentFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  documentData?: DocumentData;
}

export function MerchantViewDocumentFlow({ onBack, onClose, currentRole, documentData }: MerchantViewDocumentFlowProps) {
  const [activeTab, setActiveTab] = useState("viewer");
  const [zoomLevel, setZoomLevel] = useState(100);
  const [reviewMode, setReviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [approvalDecision, setApprovalDecision] = useState<"approve" | "reject" | null>(null);
  const [showDocumentViewer, setShowDocumentViewer] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Default document data if none provided
  const defaultDocument = {
    id: "DOC-2024-001",
    uploadId: "UP-001",
    fileName: "business_license.pdf",
    fileType: "document",
    fileSize: "2.4 MB",
    merchant: "TechCorp Solutions",
    merchantContact: "john.smith@techcorp.com",
    merchantPhone: "+1 (555) 123-4567",
    category: "Business Documents",
    subcategory: "Business License",
    uploadedBy: "John Smith",
    uploadDate: "2024-01-15 10:30:00",
    status: "pending-review",
    priority: "high",
    description: "Business license for merchant onboarding",
    reviewNotes: null,
    expirationDate: "2025-12-31",
    issueDate: "2024-01-01",
    issuingAuthority: "California Secretary of State",
    documentNumber: "BL-2024-123456",
    securityLevel: "high",
    tags: ["license", "california", "active"],
    checksum: "sha256:a1b2c3d4e5f6...",
    ocrText: "STATE OF CALIFORNIA BUSINESS LICENSE...",
    processingStage: "ready-for-review"
  };

  const document = {
    ...defaultDocument,
    ...documentData,
    tags: documentData?.tags || defaultDocument.tags
  };

  const versionHistory = [
    {
      id: "V-001",
      version: "1.0",
      uploadDate: "2024-01-15 10:30:00",
      uploadedBy: "John Smith",
      changes: "Initial upload",
      status: "current",
      fileSize: "2.4 MB"
    },
    {
      id: "V-002", 
      version: "0.9",
      uploadDate: "2024-01-14 15:20:00",
      uploadedBy: "John Smith",
      changes: "Previous version - replaced due to quality issues",
      status: "superseded",
      fileSize: "2.1 MB"
    }
  ];

  const reviewHistory = [
    {
      id: "REV-001",
      reviewer: "Sarah Wilson",
      reviewDate: "2024-01-15 14:30:00",
      decision: "approved",
      notes: "Document appears valid and meets all requirements",
      confidence: 95
    },
    {
      id: "REV-002",
      reviewer: "Mike Chen", 
      reviewDate: "2024-01-15 11:45:00",
      decision: "flagged",
      notes: "Please verify issuing authority information",
      confidence: 70
    }
  ];

  const annotations = [
    {
      id: "ANN-001",
      x: 120,
      y: 180,
      width: 200,
      height: 30,
      type: "highlight",
      comment: "Verify business name matches registration",
      reviewer: "Sarah Wilson",
      timestamp: "2024-01-15 14:25:00",
      resolved: false
    },
    {
      id: "ANN-002",
      x: 50,
      y: 350,
      width: 150,
      height: 25,
      type: "flag",
      comment: "Check expiration date",
      reviewer: "Mike Chen",
      timestamp: "2024-01-15 11:40:00",
      resolved: true
    }
  ];

  const extractedData = {
    businessName: "TechCorp Solutions LLC",
    licenseNumber: "BL-2024-123456",
    issueDate: "January 1, 2024",
    expirationDate: "December 31, 2025",
    issuingAuthority: "California Secretary of State",
    businessAddress: "123 Business Ave, San Francisco, CA 94105",
    businessType: "Limited Liability Company",
    status: "Active",
    confidence: 94
  };

  const complianceChecks = [
    {
      check: "Document Format Validation",
      status: "passed",
      details: "PDF format meets requirements"
    },
    {
      check: "OCR Text Extraction",
      status: "passed", 
      details: "Text successfully extracted and verified"
    },
    {
      check: "Expiration Date Check",
      status: "passed",
      details: "Document valid until 2025-12-31"
    },
    {
      check: "Security Verification",
      status: "passed",
      details: "Digital signature and watermarks verified"
    },
    {
      check: "Issuing Authority Validation",
      status: "warning",
      details: "Authority verified but flagged for manual review"
    },
    {
      check: "Business Name Match",
      status: "failed",
      details: "Business name doesn't match merchant registration"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending-review": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "approved": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "rejected": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "flagged": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getCheckStatusColor = (status: string) => {
    switch (status) {
      case "passed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "warning": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "failed": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getCheckStatusIcon = (status: string) => {
    switch (status) {
      case "passed": return CheckCircle;
      case "warning": return AlertTriangle;
      case "failed": return XCircle;
      default: return Info;
    }
  };

  const handleApprove = () => {
    setApprovalDecision("approve");
    setReviewMode(true);
  };

  const handleReject = () => {
    setApprovalDecision("reject");
    setReviewMode(true);
  };

  const handleSubmitReview = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setReviewMode(false);
      setApprovalDecision(null);
    }, 2000);
  };

  const handleOpenDocumentViewer = () => {
    setShowDocumentViewer(true);
  };

  const renderViewerTab = () => (
    <div className="space-y-6">
      {/* Document Controls */}
      <Card className="border border-border/60">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setZoomLevel(Math.max(25, zoomLevel - 25))}>
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <span className="text-sm font-medium min-w-16 text-center">{zoomLevel}%</span>
                <Button variant="outline" size="sm" onClick={() => setZoomLevel(Math.min(200, zoomLevel + 25))}>
                  <ZoomIn className="w-4 h-4" />
                </Button>
              </div>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <RotateCw className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={handleOpenDocumentViewer}>
                  <Maximize2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button variant="outline" size="sm">
                <Printer className="w-4 h-4 mr-2" />
                Print
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Document Viewer */}
      <Card className="border border-border/60">
        <CardContent className="p-0">
          <div className="bg-muted p-8 min-h-96 flex items-center justify-center">
            <div 
              className="bg-card shadow-lg border border-border relative cursor-pointer"
              style={{ 
                width: `${3 * zoomLevel}px`, 
                height: `${4 * zoomLevel}px`,
                transform: `scale(${zoomLevel / 100})`
              }}
              onClick={handleOpenDocumentViewer}
            >
              <div className="p-6 text-xs">
                <div className="text-center mb-4">
                  <h2 className="font-bold">STATE OF CALIFORNIA</h2>
                  <h3 className="font-semibold">BUSINESS LICENSE</h3>
                </div>
                
                <div className="space-y-2">
                  <div><strong>Business Name:</strong> TechCorp Solutions LLC</div>
                  <div><strong>License Number:</strong> BL-2024-123456</div>
                  <div><strong>Issue Date:</strong> January 1, 2024</div>
                  <div><strong>Expiration Date:</strong> December 31, 2025</div>
                  <div><strong>Business Address:</strong> 123 Business Ave, San Francisco, CA 94105</div>
                  <div><strong>Business Type:</strong> Limited Liability Company</div>
                </div>

                {/* Annotations */}
                {annotations.map((annotation) => (
                  <div
                    key={annotation.id}
                    className={`absolute border-2 ${annotation.type === "highlight" ? "border-yellow-400 bg-transparent dark:bg-yellow-950/30" : "border-red-400 bg-transparent dark:bg-red-950/30"} opacity-75`}
                    style={{
                      left: annotation.x,
                      top: annotation.y,
                      width: annotation.width,
                      height: annotation.height
                    }}
                    title={annotation.comment}
                  />
                ))}
              </div>

              {/* Click to expand overlay */}
              <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors flex items-center justify-center">
                <div className="opacity-0 hover:opacity-100 transition-opacity bg-black/80 text-white px-4 py-2 rounded-lg">
                  <Maximize className="w-4 h-4 mr-2 inline" />
                  Click to view full document
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Annotations Panel */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Annotations & Comments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
            error={null}
            isEmpty={annotations.length === 0}
            emptyState={{
              icon: MessageSquare,
              title: "No annotations",
              description: "Add annotations to mark important sections"
            }}
          >
            <div className="space-y-3">
              {annotations.map((annotation) => (
              <div key={annotation.id} className="p-3 border border-border rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={annotation.type === "highlight" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" : "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"}>
                        {annotation.type}
                      </Badge>
                      <span className="text-sm font-medium">{annotation.reviewer}</span>
                      <span className="text-xs text-muted-foreground">{annotation.timestamp}</span>
                    </div>
                    <p className="text-sm">{annotation.comment}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {annotation.resolved ? (
                      <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Resolved</Badge>
                    ) : (
                      <Button variant="outline" size="sm">
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}

              {currentRole !== "fulfillment-staff" && (
                <Button variant="outline" className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Annotation
                </Button>
              )}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>
    </div>
  );

  const renderDetailsTab = () => (
    <div className="space-y-6">
      {/* Document Information */}
      <Card className="border border-border/60">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Document Information
            </CardTitle>
            <Badge className={getStatusColor(document.status)}>
              {document.status.replace('-', ' ')}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">File Name</span>
                <span className="font-medium">{document.fileName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">File Size</span>
                <span className="font-medium">{document.fileSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Category</span>
                <span className="font-medium">{document.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subcategory</span>
                <span className="font-medium">{document.subcategory}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Priority</span>
                <Badge className={document.priority === "high" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" : "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400"}>
                  {document.priority}
                </Badge>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Uploaded By</span>
                <span className="font-medium">{document.uploadedBy}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Upload Date</span>
                <span className="font-medium">{document.uploadDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Processing Stage</span>
                <span className="font-medium">{document.processingStage}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Security Level</span>
                <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
                  <Shield className="w-3 h-3 mr-1" />
                  {document.securityLevel}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tags</span>
                <div className="flex gap-1">
                  {(document.tags || []).map((tag: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Merchant Information */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-4 h-4" />
            Merchant Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Merchant Name</span>
                <span className="font-medium">{document.merchant}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Contact Email</span>
                <span className="font-medium">{document.merchantContact}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phone Number</span>
                <span className="font-medium">{document.merchantPhone}</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Document Number</span>
                <span className="font-medium">{document.documentNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Issuing Authority</span>
                <span className="font-medium">{document.issuingAuthority}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Expiration Date</span>
                <span className="font-medium">{document.expirationDate}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Extracted Data */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tag className="w-4 h-4" />
            Extracted Data
            <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 ml-2">
              {extractedData.confidence}% confidence
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(extractedData).filter(([key]) => key !== 'confidence').map(([key, value]) => (
              <div key={key} className="flex justify-between p-2 bg-muted rounded">
                <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderComplianceTab = () => (
    <div className="space-y-6">
      {/* Compliance Overview */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Compliance Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-transparent dark:bg-green-950/20 rounded-lg">
              <div className="text-2xl font-bold text-green-600">4</div>
              <div className="text-sm text-muted-foreground">Checks Passed</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-yellow-950/20 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">1</div>
              <div className="text-sm text-muted-foreground">Warnings</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-red-950/20 rounded-lg">
              <div className="text-2xl font-bold text-red-600">1</div>
              <div className="text-sm text-muted-foreground">Failed Checks</div>
            </div>
          </div>

          <div className="space-y-3">
            {complianceChecks.map((check, index) => {
              const StatusIcon = getCheckStatusIcon(check.status);
              return (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <StatusIcon className={`w-5 h-5 ${
                      check.status === "passed" ? "text-green-600" :
                      check.status === "warning" ? "text-yellow-600" : "text-red-600"
                    }`} />
                    <div>
                      <h4 className="font-medium">{check.check}</h4>
                      <p className="text-sm text-muted-foreground">{check.details}</p>
                    </div>
                  </div>
                  <Badge className={getCheckStatusColor(check.status)}>
                    {check.status}
                  </Badge>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Security Information */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            Security & Integrity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">File Checksum</span>
              <span className="font-mono text-sm">{document.checksum}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Virus Scan</span>
              <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                <CheckCircle className="w-3 h-3 mr-1" />
                Clean
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Digital Signature</span>
              <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                <CheckCircle className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Access Level</span>
              <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
                {document.securityLevel.toUpperCase()}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderHistoryTab = () => (
    <div className="space-y-6">
      {/* Version History */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-4 h-4" />
            Version History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {versionHistory.map((version) => (
              <div key={version.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">Version {version.version}</span>
                    {version.status === "current" && (
                      <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Current</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{version.changes}</p>
                  <div className="text-xs text-muted-foreground mt-1">
                    Uploaded by {version.uploadedBy} on {version.uploadDate} • {version.fileSize}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Review History */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Review History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reviewHistory.map((review) => (
              <div key={review.id} className="p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{review.reviewer}</span>
                    <Badge className={getStatusColor(review.decision)}>
                      {review.decision}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{review.confidence}% confidence</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{review.reviewDate}</span>
                </div>
                <p className="text-sm">{review.notes}</p>
              </div>
            ))}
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
            <Eye className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">{document.fileName}</h1>
            <p className="text-sm text-muted-foreground">{document.merchant} • {document.category}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {currentRole !== "fulfillment-staff" && document.status === "pending-review" && !reviewMode && (
            <>
              <Button variant="outline" onClick={handleReject}>
                <XCircle className="w-4 h-4 mr-2" />
                Reject
              </Button>
              <Button 
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={handleApprove}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Review Mode Banner */}
      {reviewMode && (
        <div className={`px-6 py-3 border-b ${approvalDecision === 'approve' ? 'bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800' : 'bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {approvalDecision === 'approve' ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}
              <span className={`font-medium ${approvalDecision === 'approve' ? 'text-green-900' : 'text-red-900'}`}>
                {approvalDecision === 'approve' ? 'Approving Document' : 'Rejecting Document'}
              </span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setReviewMode(false)}>
                Cancel
              </Button>
              <Button 
                size="sm" 
                onClick={handleSubmitReview}
                disabled={saving}
                className={approvalDecision === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}
              >
                {saving ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Confirm {approvalDecision === 'approve' ? 'Approval' : 'Rejection'}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="viewer">Viewer</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="compliance">Compliance</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="viewer" className="mt-0">
                {renderViewerTab()}
              </TabsContent>
              <TabsContent value="details" className="mt-0">
                {renderDetailsTab()}
              </TabsContent>
              <TabsContent value="compliance" className="mt-0">
                {renderComplianceTab()}
              </TabsContent>
              <TabsContent value="history" className="mt-0">
                {renderHistoryTab()}
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Document Viewer Dialog */}
      <DocumentViewerDialog
        open={showDocumentViewer}
        onOpenChange={setShowDocumentViewer}
        currentRole={currentRole}
        documentData={document}
        title={`Document Viewer - ${document.fileName}`}
      />
    </div>
  );
}
