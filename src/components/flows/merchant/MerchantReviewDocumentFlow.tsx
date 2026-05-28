import React, { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Textarea } from "../../ui/textarea";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  FileText, 
  Image, 
  Archive, 
  File, 
  CheckCircle, 
  XCircle, 
  Clock,
  Download,
  Eye,
  User,
  Calendar,
  AlertTriangle,
  X,
  Maximize2
} from "lucide-react";
import { UserRole } from "../../../App";
import { DocumentViewerFlow } from "./DocumentViewerFlow";

interface UploadData {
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
  priority: string;
  merchantId: string;
  uploadNotes?: string;
  [key: string]: string | number | boolean | undefined;
}

interface MerchantReviewDocumentFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  uploadData?: UploadData;
}

type ReviewStep = 'document-preview' | 'review-form' | 'review-complete' | 'document-viewer' | 'fullscreen-viewer';

export function MerchantReviewDocumentFlow({ onBack, onClose, currentRole, uploadData }: MerchantReviewDocumentFlowProps) {
  const [currentStep, setCurrentStep] = useState<ReviewStep>('document-preview');
  const [reviewDecision, setReviewDecision] = useState<'approve' | 'reject' | null>(null);
  const [reviewNotes, setReviewNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFullscreenViewer, setIsFullscreenViewer] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Mock upload data if not provided
  const upload = uploadData || {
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
    priority: "high",
    merchantId: "MER-001",
    uploadNotes: "Urgent - needed for merchant activation"
  };

  const reviewCriteria = [
    {
      id: "completeness",
      label: "Document Completeness",
      description: "All required information is present and clearly visible"
    },
    {
      id: "validity",
      label: "Document Validity",
      description: "Document is current and not expired"
    },
    {
      id: "legibility", 
      label: "Document Legibility",
      description: "All text and images are clear and readable"
    },
    {
      id: "authenticity",
      label: "Document Authenticity",
      description: "Document appears genuine with appropriate seals/signatures"
    }
  ];

  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case "document": return FileText;
      case "image": return Image;
      case "archive": return Archive;
      default: return File;
    }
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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "medium": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const handleSubmitReview = async () => {
    if (!reviewDecision) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setCurrentStep('review-complete');
  };

  const handleDownload = () => {
    // Simulate download
    alert(`Downloading ${upload.fileName}...`);
  };

  const handleViewDocument = () => {
    setCurrentStep('document-viewer');
  };

  const handleBackFromViewer = () => {
    setCurrentStep('document-preview');
    setIsFullscreenViewer(false);
  };

  const handleFullscreenChange = (fullscreen: boolean) => {
    setIsFullscreenViewer(fullscreen);
    if (!fullscreen && currentStep === 'fullscreen-viewer') {
      setCurrentStep('document-viewer');
    }
  };

  const renderDocumentPreview = () => (
    <div className="space-y-6">
      {/* Document Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {React.createElement(getFileIcon(upload.fileType), { className: "w-5 h-5" })}
            Document Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-foreground mb-2">{upload.fileName}</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(upload.status)}>
                    <Clock className="w-3 h-3 mr-1" />
                    Pending Review
                  </Badge>
                  <Badge className={getPriorityColor(upload.priority)}>
                    {upload.priority.toUpperCase()} PRIORITY
                  </Badge>
                </div>
                <p className="text-muted-foreground">Category: {upload.category}</p>
                <p className="text-muted-foreground">Size: {upload.fileSize}</p>
              </div>
            </div>
            <div>
              <h5 className="font-medium text-muted-foreground mb-2">Upload Details</h5>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  Uploaded by {upload.uploadedBy}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {upload.uploadDate}
                </div>
                <div className="flex items-center gap-1">
                  <FileText className="w-3 h-3" />
                  Merchant: {upload.merchant}
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4">
            <h5 className="font-medium text-muted-foreground mb-2">Description</h5>
            <p className="text-sm text-muted-foreground">{upload.description}</p>
          </div>

          {upload.uploadNotes && (
            <div className="mt-4">
              <h5 className="font-medium text-muted-foreground mb-2">Upload Notes</h5>
              <div className="p-3 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-400">{upload.uploadNotes}</p>
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <Button variant="outline" onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <Button variant="outline" onClick={handleViewDocument}>
              <Eye className="w-4 h-4 mr-2" />
              View Document
            </Button>
          </div>
        </CardContent>
      </Card>


    </div>
  );

  const renderReviewForm = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Review Decision</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-foreground mb-3">Select Review Decision</h4>
              <div className="flex gap-4">
                <Button
                  variant={reviewDecision === 'approve' ? 'default' : 'outline'}
                  onClick={() => setReviewDecision('approve')}
                  className={`flex-1 h-20 ${reviewDecision === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'border-green-300 text-green-700 hover:bg-transparent dark:bg-green-950/20 dark:hover:bg-green-950/20 dark:bg-green-950/20'}`}
                >
                  <div className="text-center">
                    <CheckCircle className="w-6 h-6 mx-auto mb-1" />
                    <span className="font-medium">Approve</span>
                  </div>
                </Button>
                <Button
                  variant={reviewDecision === 'reject' ? 'default' : 'outline'}
                  onClick={() => setReviewDecision('reject')}
                  className={`flex-1 h-20 ${reviewDecision === 'reject' ? 'bg-red-600 hover:bg-red-700' : 'border-red-300 text-red-700 hover:bg-transparent dark:bg-red-950/20 dark:hover:bg-red-950/20 dark:bg-red-950/20'}`}
                >
                  <div className="text-center">
                    <XCircle className="w-6 h-6 mx-auto mb-1" />
                    <span className="font-medium">Reject</span>
                  </div>
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-foreground mb-2">
                Review Notes {reviewDecision === 'reject' && <span className="text-red-500">*Required</span>}
              </h4>
              <Textarea
                placeholder={
                  reviewDecision === 'approve' 
                    ? "Add any notes about the approved document (optional)..."
                    : reviewDecision === 'reject'
                    ? "Please explain why this document is being rejected..."
                    : "Add your review notes here..."
                }
                value={reviewNotes}
                onChange={(e) => setReviewNotes(e.target.value)}
                rows={4}
                className={reviewDecision === 'reject' && !reviewNotes ? 'border-red-300' : ''}
              />
              {reviewDecision === 'reject' && !reviewNotes && (
                <p className="text-sm text-red-600 mt-1">Review notes are required when rejecting a document</p>
              )}
            </div>

            {reviewDecision === 'reject' && (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  The merchant will be notified of the rejection and can resubmit with corrections.
                </AlertDescription>
              </Alert>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Document Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Document Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
            {React.createElement(getFileIcon(upload.fileType), { className: "w-8 h-8 text-muted-foreground" })}
            <div className="flex-1">
              <h5 className="font-medium text-foreground">{upload.fileName}</h5>
              <p className="text-sm text-muted-foreground">{upload.merchant} • {upload.category}</p>
            </div>
            <Badge className={getPriorityColor(upload.priority)}>
              {upload.priority.toUpperCase()}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderReviewComplete = () => (
    <div className="space-y-6">
      <Card>
        <CardContent className="text-center p-8">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
            reviewDecision === 'approve' ? 'bg-transparent dark:bg-green-950/30' : 'bg-transparent dark:bg-red-950/30'
          }`}>
            {reviewDecision === 'approve' ? (
              <CheckCircle className="w-8 h-8 text-green-600" />
            ) : (
              <XCircle className="w-8 h-8 text-red-600" />
            )}
          </div>
          <h3 className={`text-lg font-semibold mb-2 ${
            reviewDecision === 'approve' ? 'text-green-900' : 'text-red-900'
          }`}>
            Document {reviewDecision === 'approve' ? 'Approved' : 'Rejected'}!
          </h3>
          <p className="text-muted-foreground mb-4">
            Review for {upload.fileName} has been completed and submitted.
          </p>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Merchant has been notified of the decision</p>
            <p>• Review notes have been saved to the record</p>
            {reviewDecision === 'approve' && <p>• Document is now available for merchant use</p>}
            {reviewDecision === 'reject' && <p>• Merchant can resubmit with corrections</p>}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Review Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Decision</p>
                <Badge className={reviewDecision === 'approve' ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' : 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400'}>
                  {reviewDecision === 'approve' ? 'Approved' : 'Rejected'}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Reviewed by</p>
                <p className="font-medium">{currentRole === 'super-admin' ? 'Admin User' : 'Reviewer'}</p>
              </div>
            </div>
            
            {reviewNotes && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Review Notes</p>
                <div className="p-3 bg-muted border rounded-lg">
                  <p className="text-sm">{reviewNotes}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 'document-preview': return renderDocumentPreview();
      case 'review-form': return renderReviewForm();
      case 'review-complete': return renderReviewComplete();
      case 'document-viewer':
      case 'fullscreen-viewer':
        return (
          <DocumentViewerFlow
            onBack={handleBackFromViewer}
            onClose={onClose}
            currentRole={currentRole}
            documentData={{
              id: upload.id,
              fileName: upload.fileName,
              merchant: upload.merchant,
              category: upload.category,
              fileSize: upload.fileSize,
              uploadDate: upload.uploadDate
            }}
            isFullscreen={isFullscreenViewer}
            onFullscreenChange={handleFullscreenChange}
          />
        );
      default: return renderDocumentPreview();
    }
  };

  const canSubmitReview = () => {
    return reviewDecision && (reviewDecision === 'approve' || (reviewDecision === 'reject' && reviewNotes.trim()));
  };

  // Show document viewer or fullscreen viewer
  if (currentStep === 'document-viewer' || currentStep === 'fullscreen-viewer') {
    return renderStepContent();
  }

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {currentStep === 'review-complete' ? 'Review Complete' : 'Review Document'}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {currentStep === 'document-preview' && 'Preview and examine document for review'}
                {currentStep === 'review-form' && 'Provide review decision and notes'}
                {currentStep === 'review-complete' && 'Document review has been submitted'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            {renderStepContent()}
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      {currentStep !== 'review-complete' && (
        <div className="flex-shrink-0 border-t bg-card px-6 py-4">
          <div className="flex justify-between">
            <div>
              {currentStep === 'review-form' && (
                <Button variant="outline" onClick={() => setCurrentStep('document-preview')}>
                  Back to Preview
                </Button>
              )}
            </div>
            <div className="flex gap-3">
              {currentStep === 'document-preview' && (
                <Button
                  onClick={() => setCurrentStep('review-form')}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600"
                >
                  Start Review
                </Button>
              )}
              {currentStep === 'review-form' && (
                <Button
                  onClick={handleSubmitReview}
                  disabled={!canSubmitReview() || isSubmitting}
                  className={`${reviewDecision === 'approve' ? 
                    'bg-gradient-to-r from-green-600 to-emerald-600' : 
                    'bg-gradient-to-r from-red-600 to-rose-600'}`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Submitting...
                    </>
                  ) : (
                    `${reviewDecision === 'approve' ? 'Approve' : 'Reject'} Document`
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
