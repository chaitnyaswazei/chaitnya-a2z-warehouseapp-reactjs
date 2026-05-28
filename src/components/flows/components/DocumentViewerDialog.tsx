import { useEffect } from "react";
import React, { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../../ui/dialog";
import { DocumentViewerFlow } from "../document/DocumentViewerFlow";
import { UserRole } from "../../../App";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { toAppError } from "../../../types/error";

interface DocumentData {
  url?: string;
  title?: string;
  type?: string;
  pages?: number;
  [key: string]: string | number | boolean | string[] | null | undefined;
}

interface DocumentViewerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRole: UserRole;
  documentData?: DocumentData;
  title?: string;
}

export function DocumentViewerDialog({ 
  open, 
  onOpenChange, 
  currentRole, 
  documentData,
  title = "Document Viewer"
}: DocumentViewerDialogProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleClose = () => {
    setIsFullscreen(false);
    onOpenChange(false);
  };

  const handleBack = () => {
    if (isFullscreen) {
      setIsFullscreen(false);
    } else {
      handleClose();
    }
  };

  const handleFullscreenChange = (fullscreen: boolean) => {
    setIsFullscreen(fullscreen);
  };

  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-card">
        <DocumentViewerFlow
          onBack={handleBack}
          onClose={handleClose}
          currentRole={currentRole}
          documentData={documentData}
          isFullscreen={true}
          onFullscreenChange={handleFullscreenChange}
        />
      </div>
    );
  }

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <Dialog open={open && !isFullscreen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl w-full h-[90vh] p-0">
        {/* Visually hidden title for accessibility */}
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">View document details</DialogDescription>
        <DocumentViewerFlow
          onBack={handleBack}
          onClose={handleClose}
          currentRole={currentRole}
          documentData={documentData}
          isFullscreen={false}
          onFullscreenChange={handleFullscreenChange}
        />
      </DialogContent>
    </Dialog>
    </AsyncDataContainer>
  );
}
