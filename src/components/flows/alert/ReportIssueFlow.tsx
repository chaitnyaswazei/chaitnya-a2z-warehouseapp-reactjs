import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader } from "../../ui/card";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { Label } from "../../ui/label";
import {
  AlertTriangle,
  Package,
  Monitor,
  Camera,
  CheckCircle,
  RefreshCw,
  Upload,
  FileText
} from "lucide-react";
import { UserRole } from "../../../App";

interface ReportIssueFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

type IssueType = "device" | "inventory";
type IssuePriority = "low" | "medium" | "high" | "urgent";

export function ReportIssueFlow({ onBack, onClose, currentRole }: ReportIssueFlowProps) {
  const [issueType, setIssueType] = useState<IssueType>("inventory");
  const [issueCategory, setIssueCategory] = useState("");
  const [issuePriority, setIssuePriority] = useState<IssuePriority>("medium");
  const [issueTitle, setIssueTitle] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [location, setLocation] = useState("");
  const [affectedSKU, setAffectedSKU] = useState("");
  const [deviceId, setDeviceId] = useState("");
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const inventoryCategories = [
    "Stock Discrepancy",
    "Damaged Items",
    "Missing Items",
    "Wrong Location",
    "Expired Products",
    "Quality Issues"
  ];

  const deviceCategories = [
    "Scanner Malfunction",
    "System Error",
    "Network Issues",
    "Hardware Failure",
    "Software Bug",
    "Performance Issues"
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setAttachedFiles(prev => [...prev, ...files].slice(0, 3)); // Max 3 files
  };

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    // Simulate API submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Auto-close after success
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  const getPriorityColor = (priority: IssuePriority) => {
    const colors = {
      low: 'bg-muted text-muted-foreground',
      medium: 'bg-transparent dark:bg-blue-950/30 text-blue-700',
      high: 'bg-transparent dark:bg-orange-950/30 text-orange-700',
      urgent: 'bg-transparent dark:bg-red-950/30 text-red-700'
    };
    return colors[priority];
  };

  const isFormValid = issueType && issueCategory && issueTitle && issueDescription &&
    (issueType === 'inventory' ? location : deviceId);

  if (isSubmitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-6 p-8">
        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center animate-pulse">
          <CheckCircle className="h-8 w-8 text-white" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold text-green-900">Issue Reported Successfully!</h3>
          <p className="text-green-700">Your issue has been submitted and assigned a ticket number.</p>
        </div>
        <Card className="w-full max-w-md border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
          <CardContent className="p-4 text-center">
            <p className="text-sm text-green-800 dark:text-green-400">
              <strong>Ticket #ISS-2024-{Math.floor(Math.random() * 1000).toString().padStart(3, '0')}</strong><br/>
              You'll receive updates on the resolution progress.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-gradient-to-r from-red-50 to-orange-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
            <AlertTriangle className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Report Issue</h3>
            <p className="text-sm text-muted-foreground">Submit device or inventory-related issues</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 space-y-6">
        {/* Issue Type Selection */}
        <Card>
          <CardHeader>
            <h5 className="font-semibold text-foreground">Issue Type</h5>
          </CardHeader>
          <CardContent>
            <RadioGroup value={issueType} onValueChange={(value) => setIssueType(value as IssueType)}>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted">
                  <RadioGroupItem value="inventory" id="inventory" />
                  <Label htmlFor="inventory" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Package className="h-4 w-4 text-orange-600" />
                    <div>
                      <div className="font-medium">Inventory Issue</div>
                      <div className="text-xs text-muted-foreground">Stock, location, or quality problems</div>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted">
                  <RadioGroupItem value="device" id="device" />
                  <Label htmlFor="device" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Monitor className="h-4 w-4 text-blue-600" />
                    <div>
                      <div className="font-medium">Device Issue</div>
                      <div className="text-xs text-muted-foreground">Scanner, system, or hardware problems</div>
                    </div>
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Issue Details */}
        <Card>
          <CardHeader>
            <h5 className="font-semibold text-foreground">Issue Details</h5>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Category */}
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Category</Label>
              <Select value={issueCategory} onValueChange={setIssueCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select issue category..." />
                </SelectTrigger>
                <SelectContent>
                  {(issueType === 'inventory' ? inventoryCategories : deviceCategories).map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Priority */}
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Priority Level</Label>
              <Select value={issuePriority} onValueChange={(value) => setIssuePriority(value as IssuePriority)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low - Minor issue, can wait</SelectItem>
                  <SelectItem value="medium">Medium - Normal priority</SelectItem>
                  <SelectItem value="high">High - Affects productivity</SelectItem>
                  <SelectItem value="urgent">Urgent - Blocks work completely</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Location or Device ID */}
            {issueType === 'inventory' ? (
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Location</Label>
                <Input
                  placeholder="e.g., A1-B2-S3 or Zone A"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            ) : (
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Device ID</Label>
                <Input
                  placeholder="e.g., SCANNER-001 or WMS-TERMINAL-05"
                  value={deviceId}
                  onChange={(e) => setDeviceId(e.target.value)}
                />
              </div>
            )}

            {/* SKU (for inventory issues) */}
            {issueType === 'inventory' && (
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Affected SKU (Optional)</Label>
                <Input
                  placeholder="e.g., IPAD-PRO-128"
                  value={affectedSKU}
                  onChange={(e) => setAffectedSKU(e.target.value)}
                />
              </div>
            )}

            {/* Issue Title */}
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Issue Title</Label>
              <Input
                placeholder="Brief description of the issue..."
                value={issueTitle}
                onChange={(e) => setIssueTitle(e.target.value)}
              />
            </div>

            {/* Detailed Description */}
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Detailed Description</Label>
              <Textarea
                placeholder="Provide detailed information about the issue, steps to reproduce, and any relevant context..."
                value={issueDescription}
                onChange={(e) => setIssueDescription(e.target.value)}
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* File Attachments */}
        <Card>
          <CardHeader>
            <h5 className="font-semibold text-foreground flex items-center gap-2">
              <Camera className="h-4 w-4" />
              Attachments (Optional)
            </h5>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Add photos or screenshots to help explain the issue (Max 3 files, 5MB each)
            </p>

            {/* File Upload */}
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
              <input
                type="file"
                id="fileUpload"
                className="hidden"
                multiple
                accept="image/*,.pdf,.doc,.docx"
                onChange={handleFileUpload}
              />
              <Label htmlFor="fileUpload" className="cursor-pointer">
                <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  Click to upload files or drag and drop
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  PNG, JPG, PDF up to 5MB
                </p>
              </Label>
            </div>

            {/* Attached Files */}
            {attachedFiles.length > 0 && (
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Attached Files</Label>
                {attachedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{file.name}</span>
                      <span className="text-xs text-muted-foreground">
                        ({(file.size / 1024 / 1024).toFixed(1)} MB)
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(index)}
                      className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                    >
                      ×
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Summary */}
        <Card className="border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
          <CardContent className="p-4">
            <h6 className="font-medium text-blue-900 mb-2">Issue Summary</h6>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-blue-700">Type:</span>
                <Badge className={issueType === 'inventory' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' : 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'}>
                  {issueType === 'inventory' ? 'Inventory' : 'Device'}
                </Badge>
              </div>
              {issueCategory && (
                <div className="flex justify-between">
                  <span className="text-blue-700">Category:</span>
                  <span className="text-blue-900">{issueCategory}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-blue-700">Priority:</span>
                <Badge className={getPriorityColor(issuePriority)}>
                  {issuePriority}
                </Badge>
              </div>
              {attachedFiles.length > 0 && (
                <div className="flex justify-between">
                  <span className="text-blue-700">Attachments:</span>
                  <span className="text-blue-900">{attachedFiles.length} file(s)</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={onBack}
            className="flex-1"
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!isFormValid || isSubmitting}
            className="flex-1 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <AlertTriangle className="h-4 w-4 mr-2" />
                Submit Issue
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
