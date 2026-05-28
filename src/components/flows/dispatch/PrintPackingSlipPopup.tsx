import { useState } from "react";
import { 
  Printer, 
  FileText, 
  Download, 
  Settings,
  CheckCircle,
  Package,
  AlertTriangle,
  RefreshCw
} from "lucide-react";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { Button } from "../../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Badge } from "../../ui/badge";
import { Alert, AlertDescription } from "../../ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { toast } from "sonner";

interface PackingSlipOrderDetails {
  id: string;
  merchantName: string;
  itemCount: number;
  totalValue: string;
  specialInstructions: string;
}

interface PrintPackingSlipPopupProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
  orderDetails?: PackingSlipOrderDetails;
}

export function PrintPackingSlipPopup({ 
  isOpen, 
  onClose,
  orderId = "ORD-2024-001",
  orderDetails 
}: PrintPackingSlipPopupProps) {
  const [selectedPrinter, setSelectedPrinter] = useState('');
  const [printOptions, setPrintOptions] = useState({
    includePrices: true,
    includeBarcode: true,
    includeInstructions: true,
    copies: 1
  });
  const [isPrinting, setIsPrinting] = useState(false);

  const availablePrinters = [
    { id: 'zebra-zd410', name: 'Zebra ZD410 - Station 1', status: 'online', type: 'thermal' },
    { id: 'hp-laserjet', name: 'HP LaserJet Pro - Office', status: 'online', type: 'laser' },
    { id: 'brother-ql', name: 'Brother QL-820NWB - Mobile', status: 'offline', type: 'thermal' },
    { id: 'epson-receipt', name: 'Epson TM-T88V - Counter', status: 'online', type: 'receipt' }
  ];

  // Mock order data
  const mockOrderData = {
    id: orderId,
    merchantName: "Tech Solutions Inc",
    itemCount: 3,
    totalValue: "$1,250.00",
    specialInstructions: "Handle with care - fragile items"
  };

  const handlePrint = async () => {
    if (!selectedPrinter) {
      toast.error("Please select a printer");
      return;
    }

    const printer = availablePrinters.find(p => p.id === selectedPrinter);
    if (printer?.status === 'offline') {
      toast.error("Selected printer is offline");
      return;
    }

    setIsPrinting(true);
    
    // Simulate printing process
    setTimeout(() => {
      setIsPrinting(false);
      toast.success("Packing slip printed successfully", {
        description: `Printed ${printOptions.copies} cop${printOptions.copies > 1 ? 'ies' : 'y'} on ${printer?.name}`
      });
      onClose();
    }, 2500);
  };

  const handleQuickPrint = () => {
    // Use default printer and settings for quick print
    const defaultPrinter = availablePrinters.find(p => p.status === 'online');
    if (!defaultPrinter) {
      toast.error("No online printers available");
      return;
    }

    setSelectedPrinter(defaultPrinter.id);
    
    setIsPrinting(true);
    setTimeout(() => {
      setIsPrinting(false);
      toast.success("Quick print successful", {
        description: `Printed on ${defaultPrinter.name}`
      });
      onClose();
    }, 2000);
  };

  const handleDownloadPDF = () => {
    toast.success("Packing slip downloaded", {
      description: "PDF saved to your downloads folder"
    });
  };

  return (
    <UnifiedDialog
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
      title="Print Packing Slip"
      size="md"
    >
      <div className="space-y-6">
        {/* Order Summary */}
        <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-blue-900 flex items-center gap-2">
              <Package className="w-4 h-4" />
              Order {mockOrderData.id}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-blue-700 font-medium">Merchant:</span>
                <p className="text-blue-900">{mockOrderData.merchantName}</p>
              </div>
              <div>
                <span className="text-blue-700 font-medium">Items:</span>
                <p className="text-blue-900">{mockOrderData.itemCount} items</p>
              </div>
              <div>
                <span className="text-blue-700 font-medium">Value:</span>
                <p className="text-blue-900">{mockOrderData.totalValue}</p>
              </div>
              <div>
                <span className="text-blue-700 font-medium">Status:</span>
                <Badge variant="secondary" className="text-blue-800 dark:text-blue-400 bg-transparent dark:bg-blue-950/30">
                  Ready to Print
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h3 className="font-medium text-foreground">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              onClick={handleQuickPrint}
              disabled={isPrinting}
              className="h-12"
            >
              <Printer className="w-4 h-4 mr-2" />
              Quick Print
            </Button>
            <Button 
              variant="outline" 
              onClick={handleDownloadPDF}
              className="h-12"
            >
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* Printer Selection */}
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Select Printer</h4>
          <Select value={selectedPrinter} onValueChange={setSelectedPrinter}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a printer..." />
            </SelectTrigger>
            <SelectContent>
              {availablePrinters.map(printer => (
                <SelectItem 
                  key={printer.id} 
                  value={printer.id}
                  disabled={printer.status === 'offline'}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        printer.status === 'online' ? 'bg-transparent dark:bg-green-950/200' : 'bg-transparent dark:bg-red-950/200'
                      }`} />
                      <span>{printer.name}</span>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Badge variant="outline" className="text-xs">
                        {printer.type}
                      </Badge>
                      <Badge 
                        variant={printer.status === 'online' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {printer.status}
                      </Badge>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Print Options */}
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Print Options</h4>
          <div className="space-y-3 p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="include-prices"
                checked={printOptions.includePrices}
                onCheckedChange={(checked) => 
                  setPrintOptions(prev => ({ ...prev, includePrices: !!checked }))
                }
              />
              <label htmlFor="include-prices" className="text-sm font-medium">
                Include item prices
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="include-barcode"
                checked={printOptions.includeBarcode}
                onCheckedChange={(checked) => 
                  setPrintOptions(prev => ({ ...prev, includeBarcode: !!checked }))
                }
              />
              <label htmlFor="include-barcode" className="text-sm font-medium">
                Include order barcode
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="include-instructions"
                checked={printOptions.includeInstructions}
                onCheckedChange={(checked) => 
                  setPrintOptions(prev => ({ ...prev, includeInstructions: !!checked }))
                }
              />
              <label htmlFor="include-instructions" className="text-sm font-medium">
                Include packing instructions
              </label>
            </div>

            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Number of copies:</label>
              <Select 
                value={printOptions.copies.toString()} 
                onValueChange={(value) => 
                  setPrintOptions(prev => ({ ...prev, copies: parseInt(value) }))
                }
              >
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="5">5</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Special Instructions Alert */}
        {mockOrderData.specialInstructions && (
          <Alert className="border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800 dark:text-yellow-400">
              <strong>Special Instructions:</strong> {mockOrderData.specialInstructions}
            </AlertDescription>
          </Alert>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button 
            onClick={handlePrint} 
            disabled={isPrinting || !selectedPrinter}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {isPrinting ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Printing...
              </>
            ) : (
              <>
                <Printer className="w-4 h-4 mr-2" />
                Print Now
              </>
            )}
          </Button>
        </div>
      </div>
    </UnifiedDialog>
  );
}
