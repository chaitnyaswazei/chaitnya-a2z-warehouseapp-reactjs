import { useState } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { 
  ArrowLeft, 
  Download, 
  Printer, 
  Share2, 
  ZoomIn, 
  ZoomOut, 
  RotateCw,
  Maximize2,
  Minimize2,
  FileText
} from "lucide-react";
import { UserRole } from "../../../App";

interface DocumentData {
  id: string;
  fileName: string;
  merchant: string;
  category: string;
  fileSize: string;
  uploadDate: string;
}

interface DocumentViewerFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  documentData: DocumentData;
  isFullscreen?: boolean;
  onFullscreenChange?: (fullscreen: boolean) => void;
}

export function DocumentViewerFlow({ 
  onBack, 
  onClose, 
  currentRole, 
  documentData,
  isFullscreen = false,
  onFullscreenChange
}: DocumentViewerFlowProps) {
  const [zoomLevel, setZoomLevel] = useState(100);
  const [rotation, setRotation] = useState(0);

  const handleZoomIn = () => setZoomLevel(Math.min(200, zoomLevel + 25));
  const handleZoomOut = () => setZoomLevel(Math.max(25, zoomLevel - 25));
  const handleRotate = () => setRotation((rotation + 90) % 360);
  const handleFullscreenToggle = () => onFullscreenChange?.(!isFullscreen);

  return (
    <div className={`h-full flex flex-col bg-card ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h2 className="font-semibold">{documentData.fileName}</h2>
            <p className="text-sm text-muted-foreground">{documentData.merchant}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">{documentData.category}</Badge>
          <span className="text-sm text-muted-foreground">{documentData.fileSize}</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between p-3 border-b bg-muted/50">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleZoomOut}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm font-medium min-w-16 text-center">{zoomLevel}%</span>
          <Button variant="outline" size="sm" onClick={handleZoomIn}>
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleRotate}>
            <RotateCw className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleFullscreenToggle}>
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </Button>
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

      {/* Document Viewer Area */}
      <div className="flex-1 overflow-auto bg-muted p-8">
        <div className="flex items-center justify-center min-h-full">
          <div 
            className="bg-white shadow-lg border border-border p-8"
            style={{ 
              width: `${300 * (zoomLevel / 100)}px`, 
              transform: `rotate(${rotation}deg)`,
              minHeight: `${400 * (zoomLevel / 100)}px`
            }}
          >
            {/* Mock document content */}
            <div className="text-center mb-6">
              <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
              <h3 className="font-bold text-lg">STATE OF CALIFORNIA</h3>
              <h4 className="font-semibold">BUSINESS LICENSE</h4>
            </div>
            
            <div className="space-y-3 text-sm">
              <div><strong>Business Name:</strong> {documentData.merchant}</div>
              <div><strong>Document ID:</strong> {documentData.id}</div>
              <div><strong>Category:</strong> {documentData.category}</div>
              <div><strong>Upload Date:</strong> {documentData.uploadDate}</div>
              <div><strong>File Size:</strong> {documentData.fileSize}</div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200 text-center text-xs text-gray-500">
              <p>This is a preview of the document.</p>
              <p>Download to view the full document.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

