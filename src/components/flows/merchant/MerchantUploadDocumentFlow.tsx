import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  Upload, 
  FileText, 
  Image, 
  File, 
  CheckCircle, 
  AlertTriangle, 
  X,
  Plus,
  Trash2,
  Eye,
  RefreshCw
} from "lucide-react";
import { UserRole } from "../../../App";

interface MerchantUploadDocumentFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

type UploadStep = 'select-merchant' | 'file-upload' | 'document-details' | 'review-submit' | 'upload-progress' | 'upload-complete';

interface FileUpload {
  id: string;
  file: File | null;
  name: string;
  size: string;
  type: string;
  category: string;
  description: string;
  priority: string;
  status: 'ready' | 'uploading' | 'completed' | 'error';
  progress: number;
}

export function MerchantUploadDocumentFlow({ onBack, onClose, currentRole }: MerchantUploadDocumentFlowProps) {
  const [currentStep, setCurrentStep] = useState<UploadStep>('select-merchant');
  const [selectedMerchant, setSelectedMerchant] = useState("");
  const [uploadNotes, setUploadNotes] = useState("");
  const [files, setFiles] = useState<FileUpload[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const merchants = [
    { id: "MER-001", name: "TechCorp Solutions", status: "active" },
    { id: "MER-002", name: "Quick Mart", status: "active" },
    { id: "MER-003", name: "Urban Style", status: "pending" },
    { id: "MER-004", name: "Food Haven", status: "active" },
    { id: "MER-005", name: "Retail Express", status: "active" }
  ];

  const documentCategories = [
    "Business Documents",
    "Tax Documents", 
    "Insurance Documents",
    "Store Images",
    "Product Images",
    "Legal Documents",
    "Financial Records",
    "Other"
  ];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    const newFiles: FileUpload[] = selectedFiles.map(file => ({
      id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      file,
      name: file.name,
      size: formatFileSize(file.size),
      type: getFileType(file.type),
      category: "",
      description: "",
      priority: "medium",
      status: 'ready',
      progress: 0
    }));
    setFiles(prev => [...prev, ...newFiles]);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileType = (mimeType: string): string => {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.includes('pdf')) return 'document';
    if (mimeType.includes('zip') || mimeType.includes('rar')) return 'archive';
    return 'document';
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return Image;
      case 'document': return FileText;
      case 'archive': return File;
      default: return File;
    }
  };

  const updateFile = (fileId: string, updates: Partial<FileUpload>) => {
    setFiles(prev => prev.map(f => f.id === fileId ? { ...f, ...updates } : f));
  };

  const removeFile = (fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const simulateUpload = async () => {
    setIsUploading(true);
    setCurrentStep('upload-progress');

    for (const file of files) {
      updateFile(file.id, { status: 'uploading' });
      
      // Simulate upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));
        updateFile(file.id, { progress });
      }
      
      updateFile(file.id, { status: 'completed', progress: 100 });
    }

    setIsUploading(false);
    setCurrentStep('upload-complete');
  };

  const getStepProgress = () => {
    const steps = ['select-merchant', 'file-upload', 'document-details', 'review-submit', 'upload-progress', 'upload-complete'];
    return ((steps.indexOf(currentStep) + 1) / steps.length) * 100;
  };

  const canProceed = () => {
    switch (currentStep) {
      case 'select-merchant':
        return selectedMerchant !== "";
      case 'file-upload':
        return files.length > 0;
      case 'document-details':
        return files.every(f => f.category && f.description);
      case 'review-submit':
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    const steps: UploadStep[] = ['select-merchant', 'file-upload', 'document-details', 'review-submit', 'upload-progress', 'upload-complete'];
    const currentIndex = steps.indexOf(currentStep);
    
    if (currentIndex < steps.length - 1) {
      if (currentStep === 'review-submit') {
        simulateUpload();
      } else {
        setCurrentStep(steps[currentIndex + 1]);
      }
    }
  };

  const handlePrevious = () => {
    const steps: UploadStep[] = ['select-merchant', 'file-upload', 'document-details', 'review-submit', 'upload-progress', 'upload-complete'];
    const currentIndex = steps.indexOf(currentStep);
    
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const renderSelectMerchant = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Select Merchant</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Label>Choose merchant for document upload</Label>
            <Select value={selectedMerchant} onValueChange={setSelectedMerchant}>
              <SelectTrigger>
                <SelectValue placeholder="Select a merchant" />
              </SelectTrigger>
              <SelectContent>
                {merchants.map(merchant => (
                  <SelectItem key={merchant.id} value={merchant.id}>
                    <div className="flex items-center gap-2">
                      <span>{merchant.name}</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        merchant.status === 'active' ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' : 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400'
                      }`}>
                        {merchant.status}
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {selectedMerchant && (
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Documents will be uploaded for {merchants.find(m => m.id === selectedMerchant)?.name}
                </AlertDescription>
              </Alert>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderFileUpload = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload Files</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
              <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <div className="space-y-2">
                <p className="text-lg font-medium text-foreground">Drop files here or click to browse</p>
                <p className="text-sm text-muted-foreground">Support for PDF, images, and archive files up to 50MB</p>
              </div>
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip,.rar"
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>

            {files.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium">Selected Files ({files.length})</h4>
                {files.map(file => {
                  const FileIcon = getFileIcon(file.type);
                  return (
                    <div key={file.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <FileIcon className="w-5 h-5 text-muted-foreground" />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{file.name}</p>
                        <p className="text-xs text-muted-foreground">{file.size}</p>
                      </div>
                      <Button
                        variant="ghost" 
                        size="sm"
                        onClick={() => removeFile(file.id)}
                        className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-transparent dark:bg-red-950/20 dark:hover:bg-red-950/20 dark:bg-red-950/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDocumentDetails = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Document Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {files.map(file => {
              const FileIcon = getFileIcon(file.type);
              return (
                <div key={file.id} className="p-4 border rounded-lg space-y-4">
                  <div className="flex items-center gap-3">
                    <FileIcon className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground">{file.size}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Category</Label>
                      <Select 
                        value={file.category} 
                        onValueChange={(value) => updateFile(file.id, { category: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {documentCategories.map(category => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Priority</Label>
                      <Select 
                        value={file.priority} 
                        onValueChange={(value) => updateFile(file.id, { priority: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Describe the document content and purpose..."
                      value={file.description}
                      onChange={(e) => updateFile(file.id, { description: e.target.value })}
                      rows={3}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderReviewSubmit = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Review & Submit</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <Label>Merchant</Label>
              <p className="font-medium">{merchants.find(m => m.id === selectedMerchant)?.name}</p>
            </div>

            <div>
              <Label>Files to Upload ({files.length})</Label>
              <div className="space-y-3 mt-2">
                {files.map(file => {
                  const FileIcon = getFileIcon(file.type);
                  return (
                    <div key={file.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <FileIcon className="w-5 h-5 text-muted-foreground" />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{file.name}</p>
                        <p className="text-xs text-muted-foreground">{file.category} • {file.priority} priority</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <Label>Upload Notes (Optional)</Label>
              <Textarea
                placeholder="Add any additional notes about this upload..."
                value={uploadNotes}
                onChange={(e) => setUploadNotes(e.target.value)}
                rows={3}
              />
            </div>

            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Please review all information carefully. Files will be processed immediately after upload.
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderUploadProgress = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {files.map(file => {
              const FileIcon = getFileIcon(file.type);
              return (
                <div key={file.id} className="p-4 border rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <FileIcon className="w-5 h-5 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.size}</p>
                    </div>
                    {file.status === 'completed' && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="capitalize">{file.status.replace('-', ' ')}</span>
                      <span>{file.progress}%</span>
                    </div>
                    <Progress value={file.progress} className="h-2" />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderUploadComplete = () => (
    <div className="space-y-6">
      <Card>
        <CardContent className="text-center p-8">
          <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-green-900 mb-2">Upload Successful!</h3>
          <p className="text-muted-foreground mb-4">
            {files.length} file{files.length > 1 ? 's' : ''} uploaded successfully for {merchants.find(m => m.id === selectedMerchant)?.name}.
          </p>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Documents are now in the review queue</p>
            <p>• You'll receive notifications on review status</p>
            <p>• Average review time: 4-6 hours</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Uploaded Files</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {files.map(file => {
              const FileIcon = getFileIcon(file.type);
              return (
                <div key={file.id} className="flex items-center gap-3 p-2">
                  <FileIcon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{file.name}</span>
                  <span className="text-xs text-muted-foreground">• {file.category}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 'select-merchant': return renderSelectMerchant();
      case 'file-upload': return renderFileUpload();
      case 'document-details': return renderDocumentDetails();
      case 'review-submit': return renderReviewSubmit();
      case 'upload-progress': return renderUploadProgress();
      case 'upload-complete': return renderUploadComplete();
      default: return renderSelectMerchant();
    }
  };

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Upload Document</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Upload merchant documents for review and processing
              </p>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Step {['select-merchant', 'file-upload', 'document-details', 'review-submit', 'upload-progress', 'upload-complete'].indexOf(currentStep) + 1} of 6</span>
            <span>{Math.round(getStepProgress())}% Complete</span>
          </div>
          <Progress value={getStepProgress()} className="h-2" />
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
      {currentStep !== 'upload-complete' && (
        <div className="flex-shrink-0 border-t bg-card px-6 py-4">
          <div className="flex justify-between">
            <div>
              {currentStep !== 'select-merchant' && currentStep !== 'upload-progress' && (
                <Button variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
              )}
            </div>
            <div className="flex gap-3">
              {currentStep !== 'upload-progress' && (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600"
                >
                  {currentStep === 'review-submit' ? 'Start Upload' : 'Next'}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
