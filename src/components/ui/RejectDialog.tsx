import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./dialog";
import { Button } from "./button";
import { Textarea } from "./textarea";
import { Label } from "./label";

interface RejectDialogProps {
  open: boolean;
  onClose: () => void;
  onReject: () => void;
  rejectionReason: string;
  onReasonChange: (value: string) => void;
  requestDetails?: {
    employee: string;
    requestType: string;
  };
}

export function RejectDialog({
  open,
  onClose,
  onReject,
  rejectionReason,
  onReasonChange,
  requestDetails
}: RejectDialogProps) {
  const handleReject = () => {
    if (!rejectionReason.trim()) {
      return; // Don't allow empty rejection reason
    }
    onReject();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Reject Request</DialogTitle>
          <DialogDescription>
            {requestDetails ? (
              <>
                You are rejecting {requestDetails.employee}'s {requestDetails.requestType.toLowerCase()} request.
                Please provide a reason for rejection.
              </>
            ) : (
              "Please provide a reason for rejecting this request."
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 p-6">
          <div className="grid gap-4">
            <Label htmlFor="rejection-reason">
              Rejection Reason *
            </Label>
            <Textarea
              id="rejection-reason"
              placeholder="Please explain why this request is being rejected..."
              value={rejectionReason}
              onChange={(e) => onReasonChange(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="destructive"
            onClick={handleReject}
            disabled={!rejectionReason.trim()}
          >
            Reject Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
