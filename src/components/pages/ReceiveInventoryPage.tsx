import { useState, useEffect, useRef } from "react";
import {
  Package,
  Scan,
  CheckCircle,
  AlertTriangle,
  FileText,
  Camera,
  MapPin,
  Save,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Monitor,
  Smartphone,
  Tablet,
  Tag,
  RefreshCw,
  Upload,
  Download,
  X,
  Check,
  Info,
  Calendar,
  User,
  Eye,
  Edit,
  Trash2,
  PenTool,
  ClipboardCheck,
  ChevronDown,
  ChevronUp,
  Clock,
  Shield,
  Database,
  Plus,
  Truck,
  RotateCcw,
  Mail,
  DollarSign
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Alert, AlertDescription } from "../ui/alert";
import { Separator } from "../ui/separator";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar as CalendarComponent } from "../ui/calendar";
import { Checkbox } from "../ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../ui/dialog";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "../ui/alert-dialog";
import { toast } from "sonner";
import { AsyncDataContainer } from "../ui/async-data-container";

interface ReceivingItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  expectedQuantity: number;
  receivedQuantity: number;
  condition: 'new' | 'refurbished' | 'damaged';
  merchantId: string;
  merchantName: string;
  orderNumber: string;
  location?: string;
  serialNumbers: string[];
  notes?: string;
  timestamp: Date;
  status: 'pending' | 'partial' | 'completed' | 'discrepancy';
  photos?: string[];
  damageDescription?: string;
}

interface ShipmentInfo {
  referenceNumber: string;
  supplier: string;
  expectedDate: string;
  totalValue?: string;
  packingSlip?: File;
  invoice?: File;
  bulkImportFile?: File;
}

interface ReceiveInventoryPageProps {
  onBack: () => void;
  currentRole: "fulfillment-staff" | "warehouse-manager" | "super-admin";
}

export function ReceiveInventoryPage({ onBack, currentRole }: ReceiveInventoryPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Helper functions for date formatting
  const formatDateToUS = (isoDate: string): string => {
    if (!isoDate) return '';
    const [year, month, day] = isoDate.split('-');
    return `${month}/${day}/${year}`;
  };

  const formatDateToISO = (usDate: string): string => {
    if (!usDate) return '';
    const parts = usDate.replace(/\D/g, ''); // Remove non-digits
    if (parts.length !== 8) return '';
    
    const month = parts.substring(0, 2);
    const day = parts.substring(2, 4);
    const year = parts.substring(4, 8);
    
    return `${year}-${month}-${day}`;
  };

  const validateAndFormatUSDate = (value: string): string => {
    // Remove all non-digit characters
    let digits = value.replace(/\D/g, '');
    
    // Limit to 8 digits (MMDDYYYY)
    if (digits.length > 8) {
      digits = digits.substring(0, 8);
    }
    
    // Format as MM/DD/YYYY
    let formatted = '';
    if (digits.length >= 2) {
      formatted = digits.substring(0, 2);
      if (digits.length >= 3) {
        formatted += '/' + digits.substring(2, 4);
        if (digits.length >= 5) {
          formatted += '/' + digits.substring(4, 8);
        }
      }
    } else {
      formatted = digits;
    }
    
    return formatted;
  };

  const getTodayInUSFormat = (): string => {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const year = today.getFullYear();
    return `${month}/${day}/${year}`;
  };

  const [activeStep, setActiveStep] = useState<string>("step1");
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
  
  // Shipment information
  const [shipmentInfo, setShipmentInfo] = useState<ShipmentInfo>({
    referenceNumber: '',
    supplier: '',
    expectedDate: new Date().toISOString().split('T')[0]
  });

  const [displayDate, setDisplayDate] = useState<string>(getTodayInUSFormat());
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  
  // Item scanning
  const [scanMode, setScanMode] = useState<'barcode' | 'manual' | 'bulk'>('barcode');
  const [isScanning, setIsScanning] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bulkItems, setBulkItems] = useState('');
  
  // Current item being processed
  const [currentItem, setCurrentItem] = useState<ReceivingItem | null>(null);
  const [serialNumberInput, setSerialNumberInput] = useState('');
  
  // Location assignment
  const [selectedLocation, setSelectedLocation] = useState('');
  
  // Notes and photos
  const [notes, setNotes] = useState('');
  const [photoCaptures, setPhotoCaptures] = useState<string[]>([]);
  
  // Signature
  const [signature, setSignature] = useState<string>('');
  const [isDrawingSignature, setIsDrawingSignature] = useState(false);
  const signatureCanvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  
  // Session data
  const [receivingSession, setReceivingSession] = useState<ReceivingItem[]>([]);
  const [scannedItemsList, setScannedItemsList] = useState<ReceivingItem[]>([]);
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  interface ItemProcessingData {
    expectedQuantity: number;
    receivedQuantity: number;
    condition: 'new' | 'refurbished' | 'damaged';
    location: string;
    serialNumbers: string[];
    serialInput: string;
    notes: string;
    photos: string[];
  }

  const [itemProcessingData, setItemProcessingData] = useState<Record<string, ItemProcessingData>>({});
  
  // Step 3: Stock/Damaged allocation
  const [itemAllocationData, setItemAllocationData] = useState<Record<string, {
    stockQuantity: number;
    damagedQuantity: number;
  }>>({});
  
  // Return to Supplier tracking
  const [returnToSupplierData, setReturnToSupplierData] = useState<Record<string, {
    returnToSupplier: boolean;
    returnQuantity: number;
    returnReason: string;
  }>>({});
  
  // Supplier Return Dialog state
  const [supplierReturnItemId, setSupplierReturnItemId] = useState<string | null>(null);
  const [supplierContact, setSupplierContact] = useState("");
  const [supplierReturnNotes, setSupplierReturnNotes] = useState("");
  
  // Restock Confirmation Dialog state
  const [restockConfirmItemId, setRestockConfirmItemId] = useState<string | null>(null);
  const [pendingStockQuantity, setPendingStockQuantity] = useState<number>(0);
  const [restockLocation, setRestockLocation] = useState<string>('');
  
  // Temporary input values (while user is typing, before confirmation)
  const [tempStockInputs, setTempStockInputs] = useState<Record<string, string>>({});
  const [pendingItems, setPendingItems] = useState<ReceivingItem[]>([
    {
      id: 'RCV-001',
      sku: 'SQ-READER-001',
      name: 'Square Reader for Contactless and Chip',
      category: 'Card Reader',
      expectedQuantity: 5,
      receivedQuantity: 0,
      condition: 'new',
      merchantId: 'M-001',
      merchantName: 'Blue Sky Coffee',
      orderNumber: 'ORD-2024-001',
      serialNumbers: [],
      timestamp: new Date(),
      status: 'pending'
    },
    {
      id: 'RCV-002',
      sku: 'SQ-TERMINAL-001',
      name: 'Square Terminal',
      category: 'POS Terminal',
      expectedQuantity: 2,
      receivedQuantity: 0,
      condition: 'new',
      merchantId: 'M-002',
      merchantName: 'Downtown Deli',
      orderNumber: 'ORD-2024-002',
      serialNumbers: [],
      timestamp: new Date(),
      status: 'pending'
    },
    {
      id: 'RCV-003',
      sku: 'SQ-STAND-001',
      name: 'Square Stand for iPad',
      category: 'Stand',
      expectedQuantity: 3,
      receivedQuantity: 1,
      condition: 'new',
      merchantId: 'M-003',
      merchantName: 'Tech Repair Shop',
      orderNumber: 'ORD-2024-003',
      serialNumbers: ['SN123456789'],
      timestamp: new Date(),
      status: 'partial'
    }
  ]);
  
  // Timer
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Auto-start timer when component mounts
  useEffect(() => {
    setIsTimerRunning(true);
    return () => setIsTimerRunning(false);
  }, []);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const suppliers = [
    'Square Inc.',
    'Clover Network',
    'Toast POS',
    'Lightspeed',
    'Shopify POS',
    'Other'
  ];

  const warehouseLocations = [
    { id: 'A1-01', name: 'Aisle A1, Shelf 01', zone: 'Receiving Zone A', capacity: 100 },
    { id: 'A1-02', name: 'Aisle A1, Shelf 02', zone: 'Receiving Zone A', capacity: 100 },
    { id: 'B2-01', name: 'Aisle B2, Shelf 01', zone: 'Receiving Zone B', capacity: 150 },
    { id: 'B2-02', name: 'Aisle B2, Shelf 02', zone: 'Receiving Zone B', capacity: 150 },
    { id: 'C3-01', name: 'Aisle C3, Shelf 01', zone: 'Receiving Zone C', capacity: 200 }
  ];

  const getDeviceIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'card reader':
        return <Monitor className="w-5 h-5" />;
      case 'pos terminal':
        return <Tablet className="w-5 h-5" />;
      case 'stand':
        return <Smartphone className="w-5 h-5" />;
      default:
        return <Package className="w-5 h-5" />;
    }
  };

  const getOverallProgress = () => {
    const total = 7; // Total steps
    return (completedSteps.size / total) * 100;
  };

  const markStepComplete = (step: string) => {
    setCompletedSteps(prev => new Set([...prev, step]));
  };

  const isStepComplete = (step: string) => {
    return completedSteps.has(step);
  };

  // Signature canvas handlers
  useEffect(() => {
    if (signatureCanvasRef.current) {
      const canvas = signatureCanvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
      }
    }
  }, [activeStep]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    if (signatureCanvasRef.current) {
      setSignature(signatureCanvasRef.current.toDataURL());
      setIsDrawingSignature(true);
    }
  };

  const clearSignature = () => {
    const canvas = signatureCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setSignature('');
        setIsDrawingSignature(false);
      }
    }
  };

  // File upload handlers
  const handleFileUpload = (type: 'packingSlip' | 'invoice' | 'bulkImport', file: File) => {
    if (type === 'bulkImport') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setBulkItems(text);
        toast.success('CSV file loaded successfully');
      };
      reader.readAsText(file);
    }
    
    setShipmentInfo(prev => ({
      ...prev,
      [type]: file
    }));
    
    toast.success(`${type === 'packingSlip' ? 'Packing slip' : type === 'invoice' ? 'Invoice' : 'CSV file'} uploaded`);
  };

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const photoUrl = event.target?.result as string;
        setPhotoCaptures(prev => [...prev, photoUrl]);
        toast.success('Photo captured successfully');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotoCaptures(prev => prev.filter((_, i) => i !== index));
  };

  const handleScan = async (sku?: string) => {
    setIsScanning(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Auto-populate 3 items from pending list
    const itemsToScan = pendingItems.slice(0, 3);
    
    // Initialize processing data for each item
    const newProcessingData: Record<string, ItemProcessingData> = {};
    itemsToScan.forEach(item => {
      newProcessingData[item.id] = {
        expectedQuantity: item.expectedQuantity,
        receivedQuantity: item.expectedQuantity,
        condition: 'new' as const,
        location: '',
        serialNumbers: [],
        serialInput: '',
        notes: '',
        photos: []
      };
    });
    
    setItemProcessingData(newProcessingData);
    setScannedItemsList(itemsToScan);
    setIsScanning(false);
    
    toast.success(`${itemsToScan.length} items scanned successfully`);
  };

  const handleRemoveScannedItem = (itemId: string) => {
    setScannedItemsList(prev => prev.filter(item => item.id !== itemId));
    setItemProcessingData(prev => {
      const updated = { ...prev };
      delete updated[itemId];
      return updated;
    });
    if (expandedItemId === itemId) {
      setExpandedItemId(null);
    }
    toast.success('Item removed from scanned list');
  };

  const updateItemProcessingData = (itemId: string, field: keyof ItemProcessingData, value: ItemProcessingData[keyof ItemProcessingData]) => {
    setItemProcessingData(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        [field]: value
      }
    }));
  };

  const handleAddSerialNumberForItem = (itemId: string) => {
    const data = itemProcessingData[itemId];
    if (data && data.serialInput.trim()) {
      updateItemProcessingData(itemId, 'serialNumbers', [...data.serialNumbers, data.serialInput.trim()]);
      updateItemProcessingData(itemId, 'serialInput', '');
      toast.success('Serial number added');
    }
  };

  const handleRemoveSerialNumberForItem = (itemId: string, index: number) => {
    const data = itemProcessingData[itemId];
    if (data) {
      updateItemProcessingData(itemId, 'serialNumbers', data.serialNumbers.filter((_, i) => i !== index));
    }
  };

  const handlePhotoForItem = (itemId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const photoUrl = event.target?.result as string;
        const data = itemProcessingData[itemId];
        if (data) {
          updateItemProcessingData(itemId, 'photos', [...data.photos, photoUrl]);
          toast.success('Photo captured successfully');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhotoForItem = (itemId: string, index: number) => {
    const data = itemProcessingData[itemId];
    if (data) {
      updateItemProcessingData(itemId, 'photos', data.photos.filter((_, i) => i !== index));
    }
  };

  const handleConfirmItem = (item: ReceivingItem) => {
    const data = itemProcessingData[item.id];
    if (!data) return;

    const updatedItem: ReceivingItem = {
      ...item,
      receivedQuantity: data.receivedQuantity,
      condition: data.condition,
      location: data.location,
      serialNumbers: data.serialNumbers,
      notes: data.notes,
      photos: data.photos,
      status: data.receivedQuantity === item.expectedQuantity ? 'completed' : 
              data.receivedQuantity > 0 ? 'partial' : 'pending',
      timestamp: new Date()
    };

    setReceivingSession(prev => [...prev, updatedItem]);
    setPendingItems(prev => 
      prev.map(pendingItem => 
        pendingItem.id === updatedItem.id ? updatedItem : pendingItem
      )
    );

    // Remove from scanned list
    setScannedItemsList(prev => prev.filter(scannedItem => scannedItem.id !== item.id));
    
    // Remove processing data
    setItemProcessingData(prev => {
      const updated = { ...prev };
      delete updated[item.id];
      return updated;
    });

    if (expandedItemId === item.id) {
      setExpandedItemId(null);
    }

    toast.success(`${item.name} received successfully`);
  };

  const handleManualEntry = () => {
    if (searchQuery) {
      const foundItem = pendingItems.find(item => 
        item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      if (foundItem) {
        // Check if item is already in scanned list
        const alreadyScanned = scannedItemsList.find(item => item.id === foundItem.id);
        
        if (alreadyScanned) {
          toast.error('Item already scanned');
        } else {
          // Add to scanned items list
          setScannedItemsList(prev => [...prev, foundItem]);
          setSearchQuery('');
          toast.success('Item added to scanned list');
        }
      } else {
        toast.error('Item not found');
      }
    }
  };

  const handleQuantityUpdate = (quantity: number) => {
    if (currentItem) {
      setCurrentItem({
        ...currentItem,
        receivedQuantity: quantity
      });
    }
  };

  const handleAddSerialNumber = () => {
    if (currentItem && serialNumberInput.trim()) {
      setCurrentItem({
        ...currentItem,
        serialNumbers: [...currentItem.serialNumbers, serialNumberInput.trim()]
      });
      setSerialNumberInput('');
      toast.success('Serial number added');
    }
  };

  const handleRemoveSerialNumber = (index: number) => {
    if (currentItem) {
      setCurrentItem({
        ...currentItem,
        serialNumbers: currentItem.serialNumbers.filter((_, i) => i !== index)
      });
    }
  };

  const handleConditionCheck = (condition: 'new' | 'refurbished' | 'damaged') => {
    if (currentItem) {
      setCurrentItem({
        ...currentItem,
        condition: condition
      });
      toast.success(`Condition set to ${condition}`);
    }
  };

  const handleLocationAssignment = () => {
    if (currentItem && selectedLocation) {
      setCurrentItem({
        ...currentItem,
        location: selectedLocation
      });
      toast.success('Location assigned');
    }
  };

  const handleConfirmReceiving = () => {
    if (currentItem) {
      const updatedItem: ReceivingItem = {
        ...currentItem,
        notes: notes,
        photos: photoCaptures,
        status: currentItem.receivedQuantity === currentItem.expectedQuantity ? 'completed' : 
                currentItem.receivedQuantity > 0 ? 'partial' : 'pending',
        timestamp: new Date()
      };

      setReceivingSession(prev => [...prev, updatedItem]);
      setPendingItems(prev => 
        prev.map(item => 
          item.id === updatedItem.id ? updatedItem : item
        )
      );

      // Remove processed item from scanned list
      setScannedItemsList(prev => prev.filter(item => item.id !== currentItem.id));

      toast.success('Item received successfully');
      
      // Check if there are more items in scanned list
      const remainingScannedItems = scannedItemsList.filter(item => item.id !== currentItem.id);
      
      // Reset for next item
      setSearchQuery('');
      setNotes('');
      setSelectedLocation('');
      setSerialNumberInput('');
      setPhotoCaptures([]);
      
      // Auto-load next scanned item or clear current item
      if (remainingScannedItems.length > 0) {
        setCurrentItem(remainingScannedItems[0]);
        toast.info(`Processing next item: ${remainingScannedItems[0].name}`);
      } else {
        setCurrentItem(null);
        setActiveStep('step2'); // Go back to scanning if no more items
      }
    }
  };

  const handleCompleteReceiving = () => {
    setIsTimerRunning(false);
    toast.success('Inventory receiving completed successfully', {
      description: `${receivingSession.length} items processed in ${formatTime(elapsedTime)}`
    });
  };

  const downloadTemplate = () => {
    const csvContent = "SKU,Expected Quantity\nSQ-READER-001,5\nSQ-TERMINAL-001,2\nSQ-STAND-001,3";
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'receiving_template.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Template downloaded');
  };

  const exportSessionReport = () => {
    const report = receivingSession.map(item => 
      `${item.sku},${item.name},${item.receivedQuantity},${item.condition},${item.location || 'N/A'}`
    ).join('\n');
    
    const csvContent = "SKU,Name,Received Quantity,Condition,Location\n" + report;
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receiving_report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Report exported');
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl text-foreground">Receive Inventory</h1>
              <p className="text-sm text-muted-foreground">Complete hardware receiving workflow</p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Inventory
          </Button>
        </div>

        {/* Accordion Steps */}
        <Accordion
          type="single"
          collapsible
          value={activeStep}
          onValueChange={setActiveStep}
          className="space-y-4"
        >
          {/* Step 1: Shipment Information */}
          <AccordionItem value="step1" className="bg-card rounded-lg border shadow-sm">
            <AccordionTrigger className="px-6 hover:no-underline">
              <div className="flex items-center gap-4 flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isStepComplete('step1') ? 'bg-transparent dark:bg-green-950/30' : 'bg-transparent dark:bg-blue-950/20'
                }`}>
                  {isStepComplete('step1') ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <FileText className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-foreground">Step 1: Shipment Information</h3>
                  <p className="text-sm text-muted-foreground">Enter shipment details and upload documents</p>
                </div>
                {isStepComplete('step1') && (
                  <Badge variant="outline" className="bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800">
                    Completed
                  </Badge>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="space-y-4 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Reference / PO Number *</Label>
                    <Input
                      placeholder="Enter PO or reference number"
                      value={shipmentInfo.referenceNumber}
                      onChange={(e) => setShipmentInfo(prev => ({ ...prev, referenceNumber: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Supplier *</Label>
                    <Select value={shipmentInfo.supplier} onValueChange={(value) => setShipmentInfo(prev => ({ ...prev, supplier: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select supplier" />
                      </SelectTrigger>
                      <SelectContent>
                        {suppliers.map(supplier => (
                          <SelectItem key={supplier} value={supplier}>{supplier}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Today's Date</Label>
                    <div className="relative">
                      <Input
                        type="text"
                        placeholder="MM/DD/YYYY"
                        value={displayDate}
                        onChange={(e) => {
                          const formatted = validateAndFormatUSDate(e.target.value);
                          setDisplayDate(formatted);
                          
                          // Update ISO date if valid
                          if (formatted.length === 10) {
                            const isoDate = formatDateToISO(formatted);
                            if (isoDate) {
                              setShipmentInfo(prev => ({ ...prev, expectedDate: isoDate }));
                            }
                          }
                        }}
                        maxLength={10}
                        className="pr-10"
                      />
                      <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                        <PopoverTrigger asChild>
                          <button
                            type="button"
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-muted rounded transition-colors"
                          >
                            <Calendar className="w-4 h-4 text-[#747ED1]" />
                          </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 border border-[rgba(71,85,209,0.12)] bg-card shadow-lg" align="end">
                          <CalendarComponent
                            mode="single"
                            selected={shipmentInfo.expectedDate ? new Date(shipmentInfo.expectedDate + 'T00:00:00') : undefined}
                            onSelect={(date) => {
                              if (date) {
                                const year = date.getFullYear();
                                const month = String(date.getMonth() + 1).padStart(2, '0');
                                const day = String(date.getDate()).padStart(2, '0');
                                const isoDate = `${year}-${month}-${day}`;
                                setShipmentInfo(prev => ({ ...prev, expectedDate: isoDate }));
                                setDisplayDate(formatDateToUS(isoDate));
                                setIsCalendarOpen(false);
                              }
                            }}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  {(currentRole === "warehouse-manager" || currentRole === "super-admin") && (
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-[#747ED1]" />
                        Cost
                      </Label>
                      <Input
                        type="text"
                        placeholder="Enter cost (e.g., 25000.00)"
                        value={shipmentInfo.totalValue || ''}
                        onChange={(e) => {
                          // Allow only numbers and decimal point
                          const value = e.target.value.replace(/[^0-9.]/g, '');
                          // Ensure only one decimal point
                          const parts = value.split('.');
                          const formattedValue = parts.length > 2 
                            ? parts[0] + '.' + parts.slice(1).join('') 
                            : value;
                          setShipmentInfo(prev => ({ ...prev, totalValue: formattedValue }));
                        }}
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Upload className="w-4 h-4 text-[#747ED1]" />
                      Upload Invoice
                    </Label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => e.target.files?.[0] && handleFileUpload('invoice', e.target.files[0])}
                          className="cursor-pointer file:mr-4 file:px-4 file:py-1.5 file:rounded file:border-0 file:bg-gradient-to-r file:from-[#568EF5] file:to-[#4B36BF] file:text-white file:cursor-pointer hover:file:opacity-90 flex items-center"
                        />
                      </div>
                      {shipmentInfo.invoice && (
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          Uploaded
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Enter the shipment details before scanning items. You can upload supporting documents for reference.
                  </AlertDescription>
                </Alert>

                <Button 
                  onClick={() => {
                    if (!shipmentInfo.referenceNumber || !shipmentInfo.supplier) {
                      toast.error('Please fill in shipment reference and supplier');
                      return;
                    }
                    markStepComplete('step1');
                    setActiveStep('step2');
                    toast.success('Shipment information saved');
                  }}
                  className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                  disabled={!shipmentInfo.referenceNumber || !shipmentInfo.supplier}
                >
                  Continue to Item Scanning
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Step 2: Scan Items */}
          <AccordionItem value="step2" className="bg-card rounded-lg border shadow-sm">
            <AccordionTrigger className="px-6 hover:no-underline">
              <div className="flex items-center gap-4 flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isStepComplete('step2') ? 'bg-transparent dark:bg-green-950/30' : 'bg-transparent dark:bg-blue-950/20'
                }`}>
                  {isStepComplete('step2') ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <Scan className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-foreground">Step 2: Scan Hardware Items</h3>
                  <p className="text-sm text-muted-foreground">Scan barcodes or enter items manually</p>
                </div>
                {isStepComplete('step2') && (
                  <Badge variant="outline" className="bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800">
                    Completed
                  </Badge>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="space-y-4 pt-4">
                {/* Shipment Info Summary */}
                {shipmentInfo.referenceNumber && (
                  <Card>

                  </Card>
                )}

                {/* Scan Mode Selection */}
                <div className="flex gap-2">
                  <Button
                    variant={scanMode === 'barcode' ? 'default' : 'outline'}
                    onClick={() => setScanMode('barcode')}
                    className={scanMode === 'barcode' ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF]' : ''}
                  >
                    <Scan className="w-4 h-4 mr-2" />
                    Barcode
                  </Button>
                  <Button
                    variant={scanMode === 'manual' ? 'default' : 'outline'}
                    onClick={() => setScanMode('manual')}
                    className={scanMode === 'manual' ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF]' : ''}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Manual
                  </Button>
                  <Button
                    variant={scanMode === 'bulk' ? 'default' : 'outline'}
                    onClick={() => setScanMode('bulk')}
                    className={scanMode === 'bulk' ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF]' : ''}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Bulk CSV
                  </Button>
                </div>

                {/* Barcode Scan Mode */}
                {scanMode === 'barcode' && (
                  <div className="text-center space-y-4">
                    <div className="p-8 border-2 border-dashed border-border rounded-lg bg-muted">
                      {isScanning ? (
                        <div className="space-y-3">
                          <Loader2 className="w-10 h-10 animate-spin text-blue-600 mx-auto" />
                          <p className="text-muted-foreground">Scanning barcode...</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <Scan className="w-10 h-10 text-muted-foreground mx-auto" />
                          <p className="text-muted-foreground">Position barcode in scanner view</p>
                          <Button onClick={() => handleScan()} className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                            <Scan className="w-4 h-4 mr-2" />
                            Start Scanning
                          </Button>
                        </div>
                      )}
                    </div>
                    

                  </div>
                )}

                {/* Manual Entry Mode */}
                {scanMode === 'manual' && (
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter SKU or search item name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleManualEntry()}
                        className="flex-1"
                      />
                      <Button onClick={handleManualEntry} className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                        <Scan className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    {/* Search Results */}
                    {searchQuery && (
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {pendingItems
                          .filter(item => 
                            item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.name.toLowerCase().includes(searchQuery.toLowerCase())
                          )
                          .map((item) => (
                            <Card key={item.id} className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950/20 dark:bg-blue-950/20" onClick={() => {
                              setCurrentItem(item);
                              markStepComplete('step2');
                              setActiveStep('step3');
                            }}>
                              <CardContent className="p-3">
                                <div className="flex items-center gap-3">
                                  {getDeviceIcon(item.category)}
                                  <div className="flex-1 min-w-0">
                                    <h4 className="truncate">{item.name}</h4>
                                    <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                                  </div>
                                  <Badge variant="outline">{item.status}</Badge>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Bulk CSV Mode */}
                {scanMode === 'bulk' && (
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        type="file"
                        accept=".csv"
                        onChange={(e) => e.target.files?.[0] && handleFileUpload('bulkImport', e.target.files[0])}
                        className="flex-1"
                      />

                    </div>

                    <Button
                      onClick={() => {
                        markStepComplete('step2');
                        toast.success('Bulk items processed');
                      }}
                      className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                      disabled={!bulkItems}
                    >
                      Process Bulk Items
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}

                {/* Scanned Items List with In-Place Processing */}
                {scannedItemsList.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>Scanned Items ({scannedItemsList.length})</span>
                        <Badge variant="outline">{scannedItemsList.length} item{scannedItemsList.length !== 1 ? 's' : ''}</Badge>
                      </CardTitle>
                      <CardDescription>
                        Process each scanned item below. Enter quantities and confirm receipt.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {scannedItemsList.map((item, index) => {
                        const data = itemProcessingData[item.id];
                        
                        return (
                          <Card key={item.id} className="border border-[rgba(71,85,209,0.12)]">
                            <CardContent className="p-4 space-y-3">
                              {/* Item Header */}
                              <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#eef1ff] text-[#747ED1]">
                                  {index + 1}
                                </div>
                                <div className="flex-shrink-0">
                                  {getDeviceIcon(item.category)}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="truncate">{item.name}</h4>
                                  <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                                </div>
                                {data && (
                                  <>
                                    <div className="space-y-1">
                                      <Label className="text-xs text-muted-foreground">Expected</Label>
                                      <Input
                                        type="number"
                                        value={data.expectedQuantity}
                                        onChange={(e) => updateItemProcessingData(item.id, 'expectedQuantity', parseInt(e.target.value) || 0)}
                                        min="0"
                                        className="w-24 h-9"
                                      />
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-xs text-muted-foreground">Received</Label>
                                      <Input
                                        type="number"
                                        value={data.receivedQuantity}
                                        onChange={(e) => updateItemProcessingData(item.id, 'receivedQuantity', parseInt(e.target.value) || 0)}
                                        min="0"
                                        className="w-24 h-9"
                                      />
                                    </div>
                                  </>
                                )}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRemoveScannedItem(item.id)}
                                  className="text-red-600 hover:text-red-700 hover:bg-transparent dark:bg-red-950/20 dark:hover:bg-red-950/20 dark:bg-red-950/20"
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                      
                      {/* Confirm and Continue Button */}
                      <Button
                        onClick={() => {
                          // Initialize allocation data for all items
                          const allocationData: Record<string, { stockQuantity: number; damagedQuantity: number }> = {};
                          const returnData: Record<string, { returnToSupplier: boolean; returnQuantity: number; returnReason: string }> = {};
                          scannedItemsList.forEach(item => {
                            const data = itemProcessingData[item.id];
                            if (data) {
                              allocationData[item.id] = {
                                stockQuantity: data.receivedQuantity,
                                damagedQuantity: 0
                              };
                              returnData[item.id] = {
                                returnToSupplier: false,
                                returnQuantity: 0,
                                returnReason: ''
                              };
                            }
                          });
                          setItemAllocationData(allocationData);
                          setReturnToSupplierData(returnData);
                          
                          markStepComplete('step2');
                          setActiveStep('step3');
                          toast.success('All items confirmed successfully');
                        }}
                        className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 mt-4"
                        disabled={scannedItemsList.length === 0 || scannedItemsList.some(item => {
                          const data = itemProcessingData[item.id];
                          return !data || data.receivedQuantity === 0;
                        })}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Confirm and Continue
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {currentItem && scanMode !== 'bulk' && (
                  <div className="mt-4">
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        Item scanned: <strong>{currentItem.name}</strong>
                      </AlertDescription>
                    </Alert>
                    <Button
                      onClick={() => {
                        markStepComplete('step2');
                        setActiveStep('step3');
                      }}
                      className="w-full mt-4 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    >
                      Continue to Verification
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Step 3: Categorize Items (Stock vs Damaged) */}
          <AccordionItem value="step3" className="bg-card rounded-lg border shadow-sm">
            <AccordionTrigger className="px-6 hover:no-underline">
              <div className="flex items-center gap-4 flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isStepComplete('step3') ? 'bg-transparent dark:bg-green-950/30' : 'bg-transparent dark:bg-blue-950/20'
                }`}>
                  {isStepComplete('step3') ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <Package className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-foreground">Step 3: Categorize Items</h3>
                  <p className="text-sm text-muted-foreground">Allocate received items to stock or damaged</p>
                </div>
                {isStepComplete('step3') && (
                  <Badge variant="outline" className="bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800">
                    Completed
                  </Badge>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="space-y-4 pt-4">
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    For each item, specify how many units should be added to stock and how many are damaged. The total must equal the received quantity.
                  </AlertDescription>
                </Alert>

                {scannedItemsList.map((item, index) => {
                  const processingData = itemProcessingData[item.id];
                  const allocationData = itemAllocationData[item.id];
                  
                  if (!processingData || !allocationData) return null;
                  
                  const receivedQty = processingData.receivedQuantity;
                  const stockQty = allocationData.stockQuantity;
                  const damagedQty = allocationData.damagedQuantity;
                  const totalAllocated = stockQty + damagedQty;
                  const isValid = totalAllocated === receivedQty;
                  
                  return (
                    <Card key={item.id} className="border border-[rgba(71,85,209,0.12)]">
                      <CardContent className="p-4 space-y-3">
                        {/* Item Header */}
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#eef1ff] text-[#747ED1]">
                            {index + 1}
                          </div>
                          <div className="flex-shrink-0">
                            {getDeviceIcon(item.category)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="truncate">{item.name}</h4>
                            <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            Received: {receivedQty}
                          </Badge>
                        </div>

                        {/* Allocation Inputs */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="flex items-center gap-2">
                              <Package className="w-4 h-4 text-green-600" />
                              Stock Quantity
                            </Label>
                            <Input
                              type="number"
                              value={tempStockInputs[item.id] !== undefined ? tempStockInputs[item.id] : stockQty}
                              onChange={(e) => {
                                // Just update temporary value, no popup yet
                                setTempStockInputs(prev => ({
                                  ...prev,
                                  [item.id]: e.target.value
                                }));
                              }}
                              onBlur={() => {
                                // When user clicks away, trigger confirmation
                                const tempValue = tempStockInputs[item.id];
                                if (tempValue !== undefined && tempValue !== '') {
                                  const newStock = parseInt(tempValue) || 0;
                                  const validatedStock = Math.max(0, Math.min(newStock, receivedQty));
                                  
                                  // Only show popup if value actually changed
                                  if (validatedStock !== stockQty) {
                                    setPendingStockQuantity(validatedStock);
                                    setRestockConfirmItemId(item.id);
                                  } else {
                                    // Clear temp input if no change
                                    setTempStockInputs(prev => {
                                      const updated = { ...prev };
                                      delete updated[item.id];
                                      return updated;
                                    });
                                  }
                                }
                              }}
                              onKeyDown={(e) => {
                                // When user presses Enter, trigger confirmation
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  const tempValue = tempStockInputs[item.id];
                                  if (tempValue !== undefined && tempValue !== '') {
                                    const newStock = parseInt(tempValue) || 0;
                                    const validatedStock = Math.max(0, Math.min(newStock, receivedQty));
                                    
                                    // Only show popup if value actually changed
                                    if (validatedStock !== stockQty) {
                                      setPendingStockQuantity(validatedStock);
                                      setRestockConfirmItemId(item.id);
                                    } else {
                                      // Clear temp input if no change
                                      setTempStockInputs(prev => {
                                        const updated = { ...prev };
                                        delete updated[item.id];
                                        return updated;
                                      });
                                    }
                                  }
                                  e.currentTarget.blur(); // Remove focus
                                }
                              }}
                              min="0"
                              max={receivedQty}
                              className="h-9"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 text-red-600" />
                              Damaged Quantity
                            </Label>
                            <Input
                              type="number"
                              value={damagedQty}
                              onChange={(e) => {
                                const newDamaged = parseInt(e.target.value) || 0;
                                setItemAllocationData(prev => ({
                                  ...prev,
                                  [item.id]: {
                                    ...prev[item.id],
                                    damagedQuantity: Math.max(0, Math.min(newDamaged, receivedQty))
                                  }
                                }));
                              }}
                              min="0"
                              max={receivedQty}
                              className="h-9"
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}

                {/* Complete Categorization Button */}
                <Button
                  onClick={() => {
                    // Validate all items
                    const validationErrors: string[] = [];
                    
                    const allValid = scannedItemsList.every(item => {
                      const processingData = itemProcessingData[item.id];
                      const allocationData = itemAllocationData[item.id];
                      const returnData = returnToSupplierData[item.id];
                      
                      if (!processingData || !allocationData) return false;
                      
                      // Check allocation totals
                      if ((allocationData.stockQuantity + allocationData.damagedQuantity) !== processingData.receivedQuantity) {
                        return false;
                      }
                      
                      // Check return to supplier validation
                      if (returnData?.returnToSupplier) {
                        if (!returnData.returnReason || returnData.returnReason.trim() === '') {
                          validationErrors.push(`${item.name}: Return reason is required`);
                          return false;
                        }
                        if (returnData.returnQuantity === 0) {
                          validationErrors.push(`${item.name}: Return quantity must be greater than 0`);
                          return false;
                        }
                        if (returnData.returnQuantity > allocationData.damagedQuantity) {
                          validationErrors.push(`${item.name}: Return quantity cannot exceed damaged quantity`);
                          return false;
                        }
                      }
                      
                      return true;
                    });

                    if (!allValid) {
                      if (validationErrors.length > 0) {
                        toast.error(validationErrors[0]);
                      } else {
                        toast.error('Please ensure all items have valid allocations');
                      }
                      return;
                    }

                    // Process all items and add to receiving session
                    scannedItemsList.forEach(item => {
                      handleConfirmItem(item);
                    });

                    // Count items being returned to supplier
                    const returnCount = scannedItemsList.filter(item => 
                      returnToSupplierData[item.id]?.returnToSupplier
                    ).length;

                    markStepComplete('step3');
                    
                    if (returnCount > 0) {
                      toast.success(`Items categorized successfully! ${returnCount} ${returnCount === 1 ? 'item' : 'items'} marked for supplier return.`);
                    } else {
                      toast.success('Items categorized and received successfully!');
                    }
                    
                    // Show success and return after delay
                    setTimeout(() => {
                      onBack();
                    }, 2000);
                  }}
                  className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                  disabled={scannedItemsList.some(item => {
                    const processingData = itemProcessingData[item.id];
                    const allocationData = itemAllocationData[item.id];
                    const returnData = returnToSupplierData[item.id];
                    
                    if (!processingData || !allocationData) return true;
                    if ((allocationData.stockQuantity + allocationData.damagedQuantity) !== processingData.receivedQuantity) return true;
                    
                    // Validate return to supplier fields
                    if (returnData?.returnToSupplier) {
                      if (!returnData.returnReason || returnData.returnReason.trim() === '') return true;
                      if (returnData.returnQuantity === 0) return true;
                      if (returnData.returnQuantity > allocationData.damagedQuantity) return true;
                    }
                    
                    return false;
                  })}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete Receiving Process
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>

        </Accordion>
      </div>

      {/* Supplier Return Dialog */}
      <Dialog open={supplierReturnItemId !== null} onOpenChange={(open) => {
        if (!open) {
          setSupplierReturnItemId(null);
          setSupplierContact("");
          setSupplierReturnNotes("");
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF] flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <div>
                <DialogTitle className="text-xl">Create Supplier Return Order</DialogTitle>
                <DialogDescription className="text-sm">
                  Process return to supplier for damaged items
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-6 p-6">
            {/* Item Information */}
            {supplierReturnItemId && scannedItemsList.find(i => i.id === supplierReturnItemId) && (() => {
              const currentItem = scannedItemsList.find(i => i.id === supplierReturnItemId);
              const damagedQty = itemAllocationData[supplierReturnItemId]?.damagedQuantity || 0;
              
              return (
                <>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Package className="w-5 h-5 text-blue-600" />
                      <h3 className="font-medium text-blue-900">Item Details</h3>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="text-sm text-blue-700">Item Name:</span>
                        <span className="font-medium text-blue-900 text-right">{currentItem?.name}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-blue-700">SKU:</span>
                        <span className="font-medium text-blue-900">{currentItem?.sku}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-blue-700">Category:</span>
                        <span className="font-medium text-blue-900">{currentItem?.category}</span>
                      </div>

                      <Separator className="bg-blue-200" />
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-blue-700">Damaged Quantity:</span>
                        <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-300">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          {damagedQty} {damagedQty === 1 ? 'item' : 'items'}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-blue-700">Supplier:</span>
                        <span className="font-medium text-blue-900">{shipmentInfo.supplier || 'N/A'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Return Quantity */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      Return Order ID
                    </Label>
                    <Input
                      type="text"
                      value={`SRO-${Date.now().toString().slice(-6)}`}
                      readOnly
                      disabled
                      className="font-mono bg-muted"
                    />
                    <p className="text-xs text-muted-foreground">Auto-generated supplier return order reference</p>
                  </div>

                  {/* Supplier Contact */}
                  <div className="space-y-2">
                    <Label htmlFor="supplierContact" className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      Supplier Email or Mobile Number
                    </Label>
                    <Input
                      id="supplierContact"
                      type="text"
                      placeholder="Enter supplier email or mobile number..."
                      value={supplierContact}
                      onChange={(e) => setSupplierContact(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">Contact information for return coordination</p>
                  </div>

                  {/* Important Notice */}
                  <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-amber-800">
                      <p className="font-medium">Important:</p>
                      <p className="mt-1">A new Supplier Return Order will be created in the order management system. The item will be prepared for shipment back to {shipmentInfo.supplier || 'the supplier'}.</p>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>

          <DialogFooter>
            <Button
              onClick={() => {
                if (supplierReturnItemId) {
                  const currentItem = scannedItemsList.find(i => i.id === supplierReturnItemId);
                  const damagedQty = itemAllocationData[supplierReturnItemId]?.damagedQuantity || 0;
                  const returnQty = returnToSupplierData[supplierReturnItemId]?.returnQuantity || damagedQty;
                  
                  // Generate supplier return order ID
                  const supplierOrderId = `SRO-${Date.now().toString().slice(-6)}`;
                  
                  // Update return to supplier data
                  setReturnToSupplierData(prev => ({
                    ...prev,
                    [supplierReturnItemId]: {
                      returnToSupplier: true,
                      returnQuantity: returnQty,
                      returnReason: supplierReturnNotes
                    }
                  }));
                  
                  // Create supplier return order (this would integrate with OrderManagementPage)
                  const supplierReturnOrder = {
                    id: supplierOrderId,
                    type: "Supplier Return",
                    status: "Pending Shipment",
                    supplier: shipmentInfo.supplier,
                    itemName: currentItem?.name,
                    sku: currentItem?.sku,
                    quantity: returnQty,
                    supplierContact: supplierContact || "Not provided",
                    notes: supplierReturnNotes,
                    createdDate: new Date().toISOString().split('T')[0],
                    shipmentReference: shipmentInfo.referenceNumber
                  };
                  
                  // Store in localStorage for demonstration (would be API call in production)
                  const existingOrders = JSON.parse(localStorage.getItem('supplierReturnOrders') || '[]');
                  existingOrders.push(supplierReturnOrder);
                  localStorage.setItem('supplierReturnOrders', JSON.stringify(existingOrders));
                  
                  toast.success("Supplier Return Order Created", {
                    description: `${supplierOrderId} - ${returnQty} ${returnQty === 1 ? 'item' : 'items'} will be returned to ${shipmentInfo.supplier || 'supplier'}.`
                  });
                  
                  // Reset dialog state
                  setSupplierReturnItemId(null);
                  setSupplierContact("");
                  setSupplierReturnNotes("");
                }
              }}
              disabled={!supplierReturnNotes.trim() || Boolean(supplierReturnItemId && (returnToSupplierData[supplierReturnItemId]?.returnQuantity || 0) === 0)}
              className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
            >
              <Truck className="w-4 h-4 mr-2" />
              Create Return Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Restock Confirmation AlertDialog */}
      <AlertDialog open={restockConfirmItemId !== null} onOpenChange={(open) => {
        if (!open) {
          // Clear temp input when closing via X button (reverts to original value)
          if (restockConfirmItemId) {
            setTempStockInputs(prev => {
              const updated = { ...prev };
              delete updated[restockConfirmItemId];
              return updated;
            });
          }
          setRestockConfirmItemId(null);
          setPendingStockQuantity(0);
          setRestockLocation('');
        }
      }}>
        <AlertDialogContent className="max-w-lg">
          <AlertDialogHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF] flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <div>
                  <AlertDialogTitle className="text-xl">Confirm Restock</AlertDialogTitle>
                  <AlertDialogDescription className="text-sm">
                    Do you want to restock this quantity?
                  </AlertDialogDescription>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-full hover:bg-muted -mt-1 -mr-1"
                onClick={() => {
                  // Clear temp input when closing via X button (reverts to original value)
                  if (restockConfirmItemId) {
                    setTempStockInputs(prev => {
                      const updated = { ...prev };
                      delete updated[restockConfirmItemId];
                      return updated;
                    });
                  }
                  setRestockConfirmItemId(null);
                  setPendingStockQuantity(0);
                  setRestockLocation('');
                }}
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          </AlertDialogHeader>

          <div className="space-y-4 py-4">
            {/* Location Selection */}
            <div className="space-y-2">
              <Label htmlFor="restockLocation" className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                Storage Location
              </Label>
              <Select value={restockLocation} onValueChange={setRestockLocation}>
                <SelectTrigger id="restockLocation" className="h-9">
                  <SelectValue placeholder="Select a location to stock inventory..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="zone-a-1">Zone A - Aisle 1</SelectItem>
                  <SelectItem value="zone-a-2">Zone A - Aisle 2</SelectItem>
                  <SelectItem value="zone-a-3">Zone A - Aisle 3</SelectItem>
                  <SelectItem value="zone-b-1">Zone B - Aisle 1</SelectItem>
                  <SelectItem value="zone-b-2">Zone B - Aisle 2</SelectItem>
                  <SelectItem value="zone-b-3">Zone B - Aisle 3</SelectItem>
                  <SelectItem value="zone-c-1">Zone C - Aisle 1</SelectItem>
                  <SelectItem value="zone-c-2">Zone C - Aisle 2</SelectItem>
                  <SelectItem value="zone-c-3">Zone C - Aisle 3</SelectItem>
                  <SelectItem value="zone-d-storage">Zone D - Bulk Storage</SelectItem>
                  <SelectItem value="zone-e-returns">Zone E - Returns Processing</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">Select where this inventory will be stored</p>
            </div>

            {/* Info Notice */}
            <div className="flex items-start gap-2 p-3 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800 dark:text-blue-400">
                <p>This quantity will be added to your available inventory for picking and dispatch.</p>
              </div>
            </div>
          </div>

          <AlertDialogFooter>
            <AlertDialogAction
              onClick={() => {
                if (restockConfirmItemId) {
                  // Get location display name
                  const locationMap: Record<string, string> = {
                    'zone-a-1': 'Zone A - Aisle 1',
                    'zone-a-2': 'Zone A - Aisle 2',
                    'zone-a-3': 'Zone A - Aisle 3',
                    'zone-b-1': 'Zone B - Aisle 1',
                    'zone-b-2': 'Zone B - Aisle 2',
                    'zone-b-3': 'Zone B - Aisle 3',
                    'zone-c-1': 'Zone C - Aisle 1',
                    'zone-c-2': 'Zone C - Aisle 2',
                    'zone-c-3': 'Zone C - Aisle 3',
                    'zone-d-storage': 'Zone D - Bulk Storage',
                    'zone-e-returns': 'Zone E - Returns Processing'
                  };
                  
                  const locationName = locationMap[restockLocation] || restockLocation;
                  
                  // Update the stock quantity and location
                  setItemAllocationData(prev => ({
                    ...prev,
                    [restockConfirmItemId]: {
                      ...prev[restockConfirmItemId],
                      stockQuantity: pendingStockQuantity
                    }
                  }));
                  
                  // Update the location for the item
                  setScannedItemsList(prev => 
                    prev.map(item => 
                      item.id === restockConfirmItemId 
                        ? { ...item, location: locationName }
                        : item
                    )
                  );
                  
                  // Clear temp input
                  setTempStockInputs(prev => {
                    const updated = { ...prev };
                    delete updated[restockConfirmItemId];
                    return updated;
                  });
                  
                  toast.success("Stock Confirmed", {
                    description: `${pendingStockQuantity} ${pendingStockQuantity === 1 ? 'item' : 'items'} will be added to ${locationName}.`
                  });
                  
                  // Reset dialog state
                  setRestockConfirmItemId(null);
                  setPendingStockQuantity(0);
                  setRestockLocation('');
                }
              }}
              disabled={!restockLocation}
              className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Yes, Restock
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
    </AsyncDataContainer>
  );
}
