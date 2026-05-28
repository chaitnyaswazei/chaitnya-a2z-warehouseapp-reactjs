import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Label } from "../../ui/label";
import {
  Play,
  RefreshCw,
  Plus,
  UserCheck,
  Settings,
  Scan,
  Navigation,
  CheckSquare,
  QrCode,
  Activity,
  Camera,
  Pause
} from "lucide-react";

// Picklist type definition
interface Picklist {
  id: string;
  merchant: string;
  items: number;
  zone: string;
  pickingType: string;
  estimatedTime: string;
  status: string;
  assignedTo: string;
  completed?: number;
}

// Generate form data type
interface GenerateFormData {
  orderNumber: string;
  priority: string;
  zone: string;
  estimatedTime: string;
}

interface PicklistDialogsProps {
  // Start Picking Dialog
  showStartPicking: boolean;
  setShowStartPicking: (show: boolean) => void;
  selectedPicklist: Picklist | null;
  setShowScanningInterface: (show: boolean) => void;
  pickLists: Picklist[];

  // Scanning Interface Dialog
  showScanningInterface: boolean;

  // Generate Dialog
  showGenerateDialog: boolean;
  setShowGenerateDialog: (show: boolean) => void;
  generateData: GenerateFormData;
  setGenerateData: (data: GenerateFormData) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // Reassign Dialog
  showReassignDialog: boolean;
  setShowReassignDialog: (show: boolean) => void;

  // Config Dialog
  showConfigDialog: boolean;
  setShowConfigDialog: (show: boolean) => void;
}

export function PicklistDialogs({
  showStartPicking,
  setShowStartPicking,
  selectedPicklist,
  setShowScanningInterface,
  pickLists,
  showScanningInterface,
  showGenerateDialog,
  setShowGenerateDialog,
  generateData,
  setGenerateData,
  isLoading,
  setIsLoading,
  showReassignDialog,
  setShowReassignDialog,
  showConfigDialog,
  setShowConfigDialog
}: PicklistDialogsProps) {
  
  const handleStartPicking = () => {
    setShowStartPicking(false);
    setShowScanningInterface(true);
    // Update status to in-progress
    if (selectedPicklist) {
      const index = pickLists.findIndex(pl => pl.id === selectedPicklist.id);
      if (index >= 0) {
        pickLists[index].status = "in-progress";
      }
    }
  };

  const handleGeneratePicklist = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    // Add new picklist logic here
    setIsLoading(false);
    setShowGenerateDialog(false);
  };

  return (
    <>
      {/* Start Picking Dialog */}
      <Dialog open={showStartPicking} onOpenChange={setShowStartPicking}>
        <DialogContent className="max-w-2xl">
          <DialogTitle>Start Picking Session</DialogTitle>
          <DialogDescription>
            You're about to start picking for this order. Please review the details below.
          </DialogDescription>
          
          {selectedPicklist && (
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <h3 className="font-medium">{selectedPicklist.id} - {selectedPicklist.merchant}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedPicklist.items} items • {selectedPicklist.zone} • {selectedPicklist.pickingType}
                </p>
                <p className="text-sm text-muted-foreground">
                  Estimated time: {selectedPicklist.estimatedTime}
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Scan className="w-4 h-4 text-blue-600" />
                  <span className="text-sm">Scanner ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Route optimized</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-purple-600" />
                  <span className="text-sm">Quality checks enabled</span>
                </div>
              </div>
            </div>
          )}
          
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowStartPicking(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleStartPicking}
              className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              <Play className="w-4 h-4 mr-2" />
              Start Picking
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Scanning Interface Dialog */}
      <Dialog open={showScanningInterface} onOpenChange={setShowScanningInterface}>
        <DialogContent className="max-w-4xl h-[85vh] flex flex-col p-0">
          <DialogTitle className="sr-only">Scanning Interface</DialogTitle>
          <DialogDescription className="sr-only">
            Scan items and track picking progress for the selected picklist.
          </DialogDescription>
          
          {/* Fixed Header */}
          <div className="flex-shrink-0 border-b bg-card p-6 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-foreground">
                    Picking: {selectedPicklist?.id}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedPicklist?.completed}/{selectedPicklist?.items} items completed
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs px-2 py-1 rounded-md flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  In Progress
                </div>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-6 space-y-6">
                {/* Current Item */}
                <div className="border border-border rounded-lg">
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-4">
                      <QrCode className="w-5 h-5" />
                      <h3 className="font-medium">Current Item</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium">Receipt Printer</h3>
                            <p className="text-sm text-muted-foreground">SKU: RP-003</p>
                            <p className="text-sm text-muted-foreground">Location: A-14-2</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-semibold">2/5</p>
                            <p className="text-xs text-muted-foreground">Picked</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-3">
                        <Button className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                          <Scan className="w-4 h-4 mr-2" />
                          Scan Item
                        </Button>
                        <Button variant="outline">
                          <Navigation className="w-4 h-4 mr-2" />
                          Navigate
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress Overview */}
                <div className="border border-border rounded-lg">
                  <div className="p-4">
                    <h3 className="font-medium mb-4">Progress Overview</h3>
                    <div className="space-y-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] h-2 rounded-full" style={{width: "80%"}}></div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-lg font-semibold text-green-600">12</div>
                          <div className="text-xs text-muted-foreground">Completed</div>
                        </div>
                        <div>
                          <div className="text-lg font-semibold text-blue-600">1</div>
                          <div className="text-xs text-muted-foreground">In Progress</div>
                        </div>
                        <div>
                          <div className="text-lg font-semibold text-muted-foreground">2</div>
                          <div className="text-xs text-muted-foreground">Remaining</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="flex-col h-auto py-4">
                    <Camera className="w-6 h-6 mb-2" />
                    <span className="text-sm">Report Issue</span>
                  </Button>
                  <Button variant="outline" className="flex-col h-auto py-4">
                    <Pause className="w-6 h-6 mb-2" />
                    <span className="text-sm">Pause Session</span>
                  </Button>
                </div>
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>

      {/* Generate Picklist Dialog */}
      <Dialog open={showGenerateDialog} onOpenChange={setShowGenerateDialog}>
        <DialogContent className="max-w-3xl">
          <DialogTitle>Generate New Picklist</DialogTitle>
          <DialogDescription>
            Create a new picklist from existing orders or manual entry
          </DialogDescription>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="orderNumber">Order Number</Label>
              <Input
                id="orderNumber"
                value={generateData.orderNumber}
                onChange={(e) => setGenerateData({ ...generateData, orderNumber: e.target.value })}
                placeholder="Enter order number (e.g., ORD-001)"
              />
            </div>
            
            <div>
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={generateData.priority}
                onValueChange={(value) => setGenerateData({ ...generateData, priority: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="zone">Target Zone</Label>
              <Select
                value={generateData.zone}
                onValueChange={(value) => setGenerateData({ ...generateData, zone: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Zone A">Zone A</SelectItem>
                  <SelectItem value="Zone B">Zone B</SelectItem>
                  <SelectItem value="Zone C">Zone C</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="estimatedTime">Estimated Time (minutes)</Label>
              <Input
                id="estimatedTime"
                type="number"
                value={generateData.estimatedTime}
                onChange={(e) => setGenerateData({ ...generateData, estimatedTime: e.target.value })}
                placeholder="30"
              />
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowGenerateDialog(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleGeneratePicklist}
              disabled={!generateData.orderNumber || isLoading}
              className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Generate Picklist
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Reassign Dialog */}
      <Dialog open={showReassignDialog} onOpenChange={setShowReassignDialog}>
        <DialogContent className="max-w-lg">
          <DialogTitle>Reassign Picklist</DialogTitle>
          <DialogDescription>
            Assign this picklist to a different team member
          </DialogDescription>
          
          {selectedPicklist && (
            <div className="space-y-4">
              <div className="p-3 bg-muted rounded-lg">
                <p className="font-medium">{selectedPicklist.id} - {selectedPicklist.merchant}</p>
                <p className="text-sm text-muted-foreground">Currently assigned to: {selectedPicklist.assignedTo}</p>
              </div>
              
              <div>
                <Label>Reassign to Team Member</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select team member" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="John Smith">John Smith</SelectItem>
                    <SelectItem value="Sarah Johnson">Sarah Johnson</SelectItem>
                    <SelectItem value="Mike Chen">Mike Chen</SelectItem>
                    <SelectItem value="Lisa Wang">Lisa Wang</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowReassignDialog(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              <UserCheck className="w-4 h-4 mr-2" />
              Reassign
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Configure Dialog - Simplified */}
      <Dialog open={showConfigDialog} onOpenChange={setShowConfigDialog}>
        <DialogContent className="max-w-2xl">
          <DialogTitle>System Configuration</DialogTitle>
          <DialogDescription>
            Configure picking system settings and parameters
          </DialogDescription>
          
          <div className="space-y-4 py-4">
            <div className="text-center">
              <Settings className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Basic Configuration</h3>
              <p className="text-muted-foreground">
                Basic configuration options. For advanced settings, use the system configuration flow.
              </p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setShowConfigDialog(false)}
              className="flex-1"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
