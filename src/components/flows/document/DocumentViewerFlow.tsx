import React, { useState, useRef, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  ZoomIn,
  ZoomOut,
  RotateCw,
  Maximize,
  Minimize,
  Download,
  Share2,
  Printer,
  FileText,
  ChevronLeft,
  ChevronRight,
  Home,
  Plus,
  MessageSquare,
  Trash2,
  Save,
  Eye,
  EyeOff,
  Grid,
  List,
  Search,
  RefreshCw,
  Edit3,
  Check,
  X,
  Flag,
  Bookmark,
  Copy,
  ExternalLink
} from "lucide-react";
import { UserRole } from "../../../App";

interface DocumentData {
  id?: string;
  fileName?: string;
  merchant?: string;
  category?: string;
  fileSize?: string;
  uploadDate?: string;
  totalPages?: number;
  currentVersion?: string;
  [key: string]: string | number | boolean | undefined;
}

interface DocumentViewerFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  documentData?: DocumentData;
  isFullscreen?: boolean;
  onFullscreenChange?: (fullscreen: boolean) => void;
}

interface Annotation {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'highlight' | 'comment' | 'flag';
  comment: string;
  author: string;
  timestamp: string;
  resolved: boolean;
  page: number;
}

export function DocumentViewerFlow({
  onBack,
  onClose,
  currentRole,
  documentData,
  isFullscreen = false,
  onFullscreenChange
}: DocumentViewerFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'continuous' | 'spread'>('single');
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [isAnnotating, setIsAnnotating] = useState(false);
  const [annotationType, setAnnotationType] = useState<'highlight' | 'comment' | 'flag'>('highlight');
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [selectedAnnotation, setSelectedAnnotation] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  interface SearchResult {
    pageNumber: number;
    matchText: string;
    context: string;
  }

  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showSidebar, setShowSidebar] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [newComment, setNewComment] = useState("");

  const viewerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Mock document data
  const document = {
    id: "DOC-2024-001",
    fileName: "business_license.pdf",
    merchant: "TechCorp Solutions",
    category: "Business Documents",
    fileSize: "2.4 MB",
    uploadDate: "2024-01-15 10:30:00",
    totalPages: 3,
    currentVersion: "1.0",
    ...documentData
  };

  // Sample annotations
  const sampleAnnotations: Annotation[] = [
    {
      id: "ann-1",
      x: 120,
      y: 180,
      width: 200,
      height: 30,
      type: "highlight",
      comment: "Verify business name matches registration",
      author: "Sarah Wilson",
      timestamp: "2024-01-15 14:25:00",
      resolved: false,
      page: 1
    },
    {
      id: "ann-2",
      x: 50,
      y: 350,
      width: 150,
      height: 25,
      type: "flag",
      comment: "Check expiration date",
      author: "Mike Chen",
      timestamp: "2024-01-15 11:40:00",
      resolved: true,
      page: 1
    }
  ];

  useEffect(() => {
    setAnnotations(sampleAnnotations);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(200, prev + 25));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(25, prev - 25));
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleFullscreen = () => {
    if (onFullscreenChange) {
      onFullscreenChange(!isFullscreen);
    }
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(document.totalPages, prev + 1));
  };

  const handlePreviousPage = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleGoToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(document.totalPages, page)));
  };

  const handleAddAnnotation = (type: 'highlight' | 'comment' | 'flag') => {
    if (!isAnnotating) {
      setIsAnnotating(true);
      setAnnotationType(type);
    } else {
      setIsAnnotating(false);
    }
  };

  const handleSaveAnnotation = () => {
    if (newComment.trim()) {
      const newAnnotation: Annotation = {
        id: `ann-${Date.now()}`,
        x: 100,
        y: 200,
        width: 200,
        height: 30,
        type: annotationType,
        comment: newComment,
        author: currentRole === 'super-admin' ? 'Admin User' : 'Current User',
        timestamp: new Date().toISOString(),
        resolved: false,
        page: currentPage
      };

      setAnnotations(prev => [...prev, newAnnotation]);
      setNewComment("");
      setIsEditing(false);
      setIsAnnotating(false);
    }
  };

  const handleDeleteAnnotation = (id: string) => {
    setAnnotations(prev => prev.filter(ann => ann.id !== id));
    setSelectedAnnotation(null);
  };

  const handleResolveAnnotation = (id: string) => {
    setAnnotations(prev =>
      prev.map(ann =>
        ann.id === id ? { ...ann, resolved: !ann.resolved } : ann
      )
    );
  };

  const getAnnotationColor = (type: string) => {
    switch (type) {
      case 'highlight': return 'border-yellow-400 bg-transparent dark:bg-yellow-950/30';
      case 'comment': return 'border-blue-400 bg-transparent dark:bg-blue-950/30';
      case 'flag': return 'border-red-400 bg-transparent dark:bg-red-950/30';
      default: return 'border-gray-400 bg-muted';
    }
  };

  const renderToolbar = () => (
    <div className="flex items-center justify-between p-4 border-b bg-card">
      <div className="flex items-center gap-4">
        {/* Navigation */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handlePreviousPage} disabled={currentPage === 1}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              value={currentPage}
              onChange={(e) => handleGoToPage(parseInt(e.target.value) || 1)}
              className="w-16 text-center"
              min={1}
              max={document.totalPages}
            />
            <span className="text-sm text-muted-foreground">of {document.totalPages}</span>
          </div>
          <Button variant="outline" size="sm" onClick={handleNextPage} disabled={currentPage === document.totalPages}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2 border-l pl-4">
          <Button variant="outline" size="sm" onClick={handleZoomOut} disabled={zoomLevel <= 25}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm font-medium min-w-16 text-center">{zoomLevel}%</span>
          <Button variant="outline" size="sm" onClick={handleZoomIn} disabled={zoomLevel >= 200}>
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>

        {/* View Controls */}
        <div className="flex items-center gap-2 border-l pl-4">
          <Button variant="outline" size="sm" onClick={handleRotate}>
            <RotateCw className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleFullscreen}>
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </Button>
        </div>

        {/* View Mode */}
        <div className="flex items-center gap-1 border-l pl-4">
          <Button
            variant={viewMode === 'single' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('single')}
          >
            <FileText className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'continuous' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('continuous')}
          >
            <List className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'spread' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('spread')}
          >
            <Grid className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Annotation Tools */}
        {currentRole !== "fulfillment-staff" && (
          <div className="flex items-center gap-1 border-l pl-4">
            <Button
              variant={annotationType === 'highlight' && isAnnotating ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleAddAnnotation('highlight')}
            >
              <Edit3 className="w-4 h-4" />
            </Button>
            <Button
              variant={annotationType === 'comment' && isAnnotating ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleAddAnnotation('comment')}
            >
              <MessageSquare className="w-4 h-4" />
            </Button>
            <Button
              variant={annotationType === 'flag' && isAnnotating ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleAddAnnotation('flag')}
            >
              <Flag className="w-4 h-4" />
            </Button>
            <Button
              variant={showAnnotations ? 'default' : 'outline'}
              size="sm"
              onClick={() => setShowAnnotations(!showAnnotations)}
            >
              {showAnnotations ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </Button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2 border-l pl-4">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Printer className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Sidebar Toggle */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowSidebar(!showSidebar)}
        >
          <Grid className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );

  const renderDocumentViewer = () => (
    <div className="relative flex-1 bg-muted overflow-auto">
      <div
        ref={viewerRef}
        className="flex items-center justify-center min-h-full p-8"
      >
        <div
          className="bg-card shadow-2xl border border-border relative"
          style={{
            transform: `scale(${zoomLevel / 100}) rotate(${rotation}deg)`,
            transformOrigin: 'center',
            width: '595px',
            height: '842px' // A4 aspect ratio
          }}
        >
          {/* Document Content */}
          <div className="p-8 h-full overflow-hidden">
            <div className="text-center mb-6">
              <h2 className="font-bold text-lg">STATE OF CALIFORNIA</h2>
              <h3 className="font-semibold">BUSINESS LICENSE</h3>
              <p className="text-sm text-muted-foreground mt-2">Page {currentPage} of {document.totalPages}</p>
            </div>

            <div className="space-y-4 text-sm">
              <div><strong>Business Name:</strong> TechCorp Solutions LLC</div>
              <div><strong>License Number:</strong> BL-2024-123456</div>
              <div><strong>Issue Date:</strong> January 1, 2024</div>
              <div><strong>Expiration Date:</strong> December 31, 2025</div>
              <div><strong>Business Address:</strong> 123 Business Ave, San Francisco, CA 94105</div>
              <div><strong>Business Type:</strong> Limited Liability Company</div>
              <div><strong>Status:</strong> Active</div>

              {currentPage === 2 && (
                <div className="mt-8">
                  <h4 className="font-semibold mb-2">Additional Information</h4>
                  <div>Federal Tax ID: 12-3456789</div>
                  <div>State Registration: CA-LLC-2024-001</div>
                  <div>Authorized Signatures: John Smith (CEO), Sarah Johnson (CFO)</div>
                </div>
              )}

              {currentPage === 3 && (
                <div className="mt-8">
                  <h4 className="font-semibold mb-2">Terms and Conditions</h4>
                  <div className="text-xs space-y-2">
                    <p>This license is valid for the specified business activities only.</p>
                    <p>Any changes to business operations must be reported within 30 days.</p>
                    <p>License must be renewed annually before expiration date.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Annotations Overlay */}
          {showAnnotations && annotations
            .filter(ann => ann.page === currentPage)
            .map((annotation) => (
              <div
                key={annotation.id}
                className={`absolute cursor-pointer ${getAnnotationColor(annotation.type)} opacity-75 border-2 ${
                  selectedAnnotation === annotation.id ? 'ring-2 ring-blue-500' : ''
                }`}
                style={{
                  left: annotation.x,
                  top: annotation.y,
                  width: annotation.width,
                  height: annotation.height,
                }}
                onClick={() => setSelectedAnnotation(annotation.id)}
                title={annotation.comment}
              />
            ))
          }
        </div>
      </div>

      {/* Annotation Editing Overlay */}
      {isAnnotating && (
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
          <Card className="w-96">
            <CardHeader>
              <CardTitle>Add {annotationType}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder={`Add your ${annotationType} here...`}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
              />
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAnnotating(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveAnnotation} disabled={!newComment.trim()}>
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );

  const renderSidebar = () => (
    <div className="w-80 border-l bg-card flex flex-col">
      {/* Sidebar Header */}
      <div className="p-4 border-b">
        <h3 className="font-semibold">Document Details</h3>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* Document Info */}
          <div>
            <h4 className="font-medium mb-3">Information</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">File Name</span>
                <span className="font-medium">{document.fileName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Size</span>
                <span className="font-medium">{document.fileSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pages</span>
                <span className="font-medium">{document.totalPages}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Version</span>
                <span className="font-medium">{document.currentVersion}</span>
              </div>
            </div>
          </div>

          {/* Annotations List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium">Annotations ({annotations.length})</h4>
              {currentRole !== "fulfillment-staff" && (
                <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
                  <Plus className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="space-y-3">
              {annotations.map((annotation) => (
                <div
                  key={annotation.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedAnnotation === annotation.id ? 'border-blue-300 bg-transparent dark:bg-blue-950/20' : 'hover:bg-muted'
                  }`}
                  onClick={() => {
                    setSelectedAnnotation(annotation.id);
                    handleGoToPage(annotation.page);
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={`${getAnnotationColor(annotation.type)} text-xs`}>
                      {annotation.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">Page {annotation.page}</span>
                  </div>
                  <p className="text-sm mb-2">{annotation.comment}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{annotation.author}</span>
                    <span>{annotation.timestamp}</span>
                  </div>

                  {currentRole !== "fulfillment-staff" && (
                    <div className="flex items-center gap-1 mt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleResolveAnnotation(annotation.id);
                        }}
                      >
                        <Check className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteAnnotation(annotation.id);
                        }}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Page Thumbnails */}
          <div>
            <h4 className="font-medium mb-3">Pages</h4>
            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: document.totalPages }, (_, i) => i + 1).map((page) => (
                <div
                  key={page}
                  className={`aspect-[3/4] border-2 rounded cursor-pointer transition-colors ${
                    currentPage === page ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' : 'border-border hover:border-border'
                  }`}
                  onClick={() => handleGoToPage(page)}
                >
                  <div className="h-full flex items-center justify-center">
                    <FileText className="w-8 h-8 text-muted-foreground" />
                    <span className="absolute bottom-1 text-xs">{page}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );

  return (
    <div className={`flex flex-col bg-card ${isFullscreen ? 'fixed inset-0 z-50' : 'h-full'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-lg font-semibold text-foreground">{document.fileName}</h1>
            <p className="text-sm text-muted-foreground">{document.merchant} • {document.category}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
            Viewing Mode
          </Badge>
        </div>
      </div>

      {/* Toolbar */}
      {renderToolbar()}

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Document Viewer */}
        {renderDocumentViewer()}

        {/* Sidebar */}
        {showSidebar && renderSidebar()}
      </div>
    </div>
  );
}
