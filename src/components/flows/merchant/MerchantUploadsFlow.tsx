import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { 
  Upload, 
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  Download,
  Eye
} from "lucide-react";
import { UserRole } from "../../../App";

interface MerchantUploadsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function MerchantUploadsFlow({ onBack, onClose, currentRole }: MerchantUploadsFlowProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const uploads = [
    {
      id: "UP-001",
      filename: "merchant_setup_docs.pdf",
      merchant: "TechCorp Solutions",
      uploadedAt: "2024-01-15 14:30:00",
      status: "processed",
      size: "2.4 MB",
      type: "Setup Documents"
    },
    {
      id: "UP-002",
      filename: "equipment_request.xlsx", 
      merchant: "Quick Mart",
      uploadedAt: "2024-01-15 13:45:00",
      status: "processing",
      size: "856 KB",
      type: "Equipment Request"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processed': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'processing': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'failed': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      default: return 'bg-muted text-foreground';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-shrink-0 p-4 border-b bg-muted">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Merchant Document Uploads</h2>
          <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
            <Upload className="w-4 h-4 mr-2" />
            Upload New
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4">
            <AsyncDataContainer
              isLoading={isLoading}
              error={null}
              isEmpty={uploads.length === 0}
              emptyState={{
                icon: Upload,
                title: "No uploads found",
                description: "Upload documents to see them here"
              }}
            >
              <div className="space-y-3">
                {uploads.map((upload) => (
              <Card key={upload.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-foreground">{upload.filename}</h3>
                          <Badge className={getStatusColor(upload.status)}>
                            {upload.status === 'processed' && <CheckCircle className="w-3 h-3 mr-1" />}
                            {upload.status === 'processing' && <Clock className="w-3 h-3 mr-1" />}
                            {upload.status.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <p>{upload.merchant} • {upload.type}</p>
                          <p>{upload.uploadedAt} • {upload.size}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                  {upload.status === 'processing' && (
                    <div className="mt-3">
                      <Progress value={65} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">Processing... 65% complete</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
              </div>
            </AsyncDataContainer>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
