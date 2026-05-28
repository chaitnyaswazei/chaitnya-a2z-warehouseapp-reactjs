import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  Wrench,
  Scan,
  CheckCircle,
  AlertTriangle,
  Search,
  FileText,
  Camera,
  Calendar,
  Save,
  ArrowRight,
  Loader2,
  Monitor,
  Smartphone,
  Tablet,
  Package,
  Building,
  RefreshCw,
  Settings
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { UserRole } from "../../../App";

interface EquipmentMaintenanceFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface MaintenanceItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  serialNumber: string;
  location: string;
  status: 'operational' | 'needs-inspection' | 'maintenance-required' | 'repair-in-progress' | 'out-of-service';
  priority: 'low' | 'low' | 'medium' | 'high';
  lastInspection: Date;
  nextInspection: Date;
  merchantId: string;
  merchantName: string;
  issues: MaintenanceIssue[];
  maintenanceHistory: MaintenanceRecord[];
  warrantyExpiry?: Date;
  assignedTechnician?: string;
}

interface MaintenanceIssue {
  id: string;
  type: 'hardware' | 'software' | 'connectivity' | 'physical-damage' | 'performance';
  severity: 'low' | 'low' | 'medium' | 'high';
  description: string;
  reportedBy: string;
  reportedDate: Date;
  estimatedRepairTime: number; // in hours
  parts: string[];
}

interface MaintenanceRecord {
  id: string;
  date: Date;
  type: 'inspection' | 'repair' | 'replacement' | 'cleaning';
  technician: string;
  description: string;
  partsUsed: string[];
  timeSpent: number; // in hours
  cost: number;
  notes: string;
}

type FlowStep = 'scan' | 'inspect' | 'report-issues' | 'schedule' | 'complete';

interface InspectionResults {
  [key: string]: 'pass' | 'fail';
}

export function EquipmentMaintenanceFlow({ onBack, onClose, currentRole }: EquipmentMaintenanceFlowProps) {
  const [currentStep, setCurrentStep] = useState<FlowStep>('scan');
  const [scanMode, setScanMode] = useState<'barcode' | 'manual'>('barcode');
  const [isScanning, setIsScanning] = useState(false);
  const [currentItem, setCurrentItem] = useState<MaintenanceItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectionResults, setInspectionResults] = useState<InspectionResults>({});
  const [reportedIssues, setReportedIssues] = useState<MaintenanceIssue[]>([]);
  const [maintenanceNotes, setMaintenanceNotes] = useState('');
  const [selectedTechnician, setSelectedTechnician] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Mock data for demonstration
  const mockMaintenanceData: MaintenanceItem[] = [
    {
      id: 'DEV-001',
      sku: 'SQ-TERMINAL-001',
      name: 'Square Terminal A100',
      category: 'POS Terminal',
      serialNumber: 'ST001234567',
      location: 'A1-01',
      status: 'needs-inspection',
      priority: 'medium',
      lastInspection: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      nextInspection: new Date(),
      merchantId: 'M-001',
      merchantName: 'Blue Sky Coffee',
      issues: [],
      maintenanceHistory: [],
      warrantyExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      assignedTechnician: 'John Smith'
    },
    {
      id: 'DEV-002',
      sku: 'SQ-READER-001',
      name: 'Square Reader for Contactless',
      category: 'Card Reader',
      serialNumber: 'SR001234567',
      location: 'B2-01',
      status: 'maintenance-required',
      priority: 'high',
      lastInspection: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
      nextInspection: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      merchantId: 'M-002',
      merchantName: 'Downtown Deli',
      issues: [
        {
          id: 'ISS-001',
          type: 'hardware',
          severity: 'medium',
          description: 'Card reader not responding consistently',
          reportedBy: 'Sarah Johnson',
          reportedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
          estimatedRepairTime: 2,
          parts: ['Card Reader Module']
        }
      ],
      maintenanceHistory: [],
      warrantyExpiry: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)
    },
    {
      id: 'DEV-003',
      sku: 'SQ-STAND-001',
      name: 'Square Stand for iPad',
      category: 'Stand',
      serialNumber: 'SS001234567',
      location: 'C3-01',
      status: 'operational',
      priority: 'low',
      lastInspection: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      nextInspection: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      merchantId: 'M-003',
      merchantName: 'Tech Repair Shop',
      issues: [],
      maintenanceHistory: [
        {
          id: 'MR-001',
          date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
          type: 'cleaning',
          technician: 'Mike Wilson',
          description: 'Routine cleaning and calibration',
          partsUsed: [],
          timeSpent: 0.5,
          cost: 25,
          notes: 'Device in excellent condition'
        }
      ]
    }
  ];

  const [equipmentList, setEquipmentList] = useState<MaintenanceItem[]>(mockMaintenanceData);

  const availableTechnicians = [
    { id: 'tech-001', name: 'John Smith', specialties: ['POS Terminals', 'Card Readers'], availability: 'available' },
    { id: 'tech-002', name: 'Sarah Johnson', specialties: ['Stands', 'Accessories'], availability: 'busy' },
    { id: 'tech-003', name: 'Mike Wilson', specialties: ['All Hardware'], availability: 'available' },
    { id: 'tech-004', name: 'Emily Davis', specialties: ['Diagnostic Software'], availability: 'available' }
  ];

  // Simulate equipment scanning
  const handleScan = async (sku?: string) => {
    setIsScanning(true);
    
    // Simulate scanning delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const scannedSku = sku || 'SQ-TERMINAL-001';
    const foundItem = equipmentList.find(item => item.sku === scannedSku);
    
    setIsScanning(false);
    
    if (foundItem) {
      setCurrentItem(foundItem);
      setCurrentStep('inspect');
    } else {
      alert('Equipment not found in maintenance database');
    }
  };

  const handleManualEntry = () => {
    if (searchQuery) {
      const foundItem = equipmentList.find(item => 
        item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.serialNumber.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      if (foundItem) {
        setCurrentItem(foundItem);
        setCurrentStep('inspect');
      }
    }
  };

  const handleInspectionUpdate = (category: string, result: 'pass' | 'fail') => {
    setInspectionResults(prev => ({
      ...prev,
      [category]: result
    }));
  };

  const handleScheduleMaintenance = () => {
    if (currentItem) {
      const updatedItem = {
        ...currentItem,
        status: reportedIssues.length > 0 ? 'repair-in-progress' : 'maintenance-required' as const,
        issues: [...currentItem.issues, ...reportedIssues],
        assignedTechnician: selectedTechnician
      };
      
      setEquipmentList(prev => 
        prev.map(item => item.id === updatedItem.id ? updatedItem : item) as MaintenanceItem[]
      );
      
      setCurrentStep('complete');
    }
  };

  const getStepProgress = () => {
    const steps = ['scan', 'inspect', 'report-issues', 'schedule', 'complete'];
    return ((steps.indexOf(currentStep) + 1) / steps.length) * 100;
  };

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'needs-inspection':
        return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'maintenance-required':
        return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400';
      case 'repair-in-progress':
        return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'out-of-service':
        return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      default:
        return 'bg-muted text-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'high':
        return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400';
      case 'medium':
        return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'low':
        return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default:
        return 'bg-muted text-foreground';
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'scan':
        return (
          <div className="space-y-6">
            {/* Scan Mode Toggle */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="w-5 h-5" />
                  Equipment Maintenance Scanner
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={scanMode} onValueChange={(value) => setScanMode(value as 'barcode' | 'manual')}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="barcode">Barcode Scanner</TabsTrigger>
                    <TabsTrigger value="manual">Manual Entry</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="barcode" className="mt-4">
                    <div className="text-center space-y-4">
                      <div className="p-6 border-2 border-dashed border-border rounded-lg bg-muted">
                        {isScanning ? (
                          <div className="space-y-4">
                            <Loader2 className="w-10 h-10 animate-spin text-blue-600 mx-auto" />
                            <p className="text-muted-foreground">Scanning equipment barcode...</p>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <Camera className="w-10 h-10 text-muted-foreground mx-auto" />
                            <p className="text-muted-foreground">Position equipment barcode in scanner view</p>
                            <Button onClick={() => handleScan()} className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                              <Scan className="w-4 h-4 mr-2" />
                              Start Scanning
                            </Button>
                          </div>
                        )}
                      </div>
                      
                      {/* Quick Scan Options */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {equipmentList.slice(0, 3).map((item) => (
                          <Button
                            key={item.id}
                            variant="outline"
                            size="sm"
                            onClick={() => handleScan(item.sku)}
                            className="p-2 h-auto flex flex-col gap-1"
                          >
                            {getDeviceIcon(item.category)}
                            <span className="text-xs">{item.sku}</span>
                            <Badge className={`text-xs ${getStatusColor(item.status)}`}>
                              {item.status.replace('-', ' ')}
                            </Badge>
                          </Button>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="manual" className="mt-4">
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter SKU, serial number, or search equipment..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="flex-1"
                        />
                        <Button onClick={handleManualEntry} className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                          <Search className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      {/* Search Results */}
                      {searchQuery && (
                        <div className="space-y-2">
                          {equipmentList
                            .filter(item => 
                              item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.serialNumber.toLowerCase().includes(searchQuery.toLowerCase())
                            )
                            .map((item) => (
                              <Card key={item.id} className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950/20 dark:bg-blue-950/20" onClick={() => {
                                setCurrentItem(item);
                                setCurrentStep('inspect');
                              }}>
                                <CardContent className="p-3">
                                  <div className="flex items-center gap-3">
                                    {getDeviceIcon(item.category)}
                                    <div className="flex-1 min-w-0">
                                      <h4 className="truncate">{item.name}</h4>
                                      <p className="text-sm text-muted-foreground truncate">Serial: {item.serialNumber}</p>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                      <Badge className={getStatusColor(item.status)}>
                                        {item.status.replace('-', ' ')}
                                      </Badge>
                                      <Badge className={getPriorityColor(item.priority)}>
                                        {item.priority}
                                      </Badge>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Equipment Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Equipment Requiring Maintenance ({equipmentList.filter(item => item.status !== 'operational').length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AsyncDataContainer
                  isLoading={isLoading}
                >
                  <div className="space-y-3">
                    {equipmentList.filter(item => item.status !== 'operational').map((item: MaintenanceItem) => (
                      <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          {getDeviceIcon(item.category)}
                          <div className="min-w-0 flex-1">
                            <h4 className="truncate">{item.name}</h4>
                            <p className="text-sm text-muted-foreground truncate">{item.merchantName}</p>
                            <p className="text-xs text-muted-foreground">Location: {item.location}</p>
                          </div>
                        </div>
                        <div className="flex flex-col gap-1 ml-2">
                          <Badge className={getStatusColor(item.status)}>
                            {item.status.replace('-', ' ')}
                          </Badge>
                          <Badge className={getPriorityColor(item.priority)}>
                            {item.priority}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </AsyncDataContainer>
              </CardContent>
            </Card>
          </div>
        );

      case 'inspect':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Equipment Inspection
                </CardTitle>
              </CardHeader>
              <CardContent>
                {currentItem && (
                  <div className="space-y-6">
                    {/* Equipment Details */}
                    <div className="flex items-center gap-4 p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
                      {getDeviceIcon(currentItem.category)}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg truncate">{currentItem.name}</h3>
                        <p className="text-muted-foreground">Serial: {currentItem.serialNumber}</p>
                        <p className="text-sm text-muted-foreground">SKU: {currentItem.sku} | Location: {currentItem.location}</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge className={getStatusColor(currentItem.status)}>
                          {currentItem.status.replace('-', ' ')}
                        </Badge>
                        <Badge className={getPriorityColor(currentItem.priority)}>
                          {currentItem.priority} priority
                        </Badge>
                      </div>
                    </div>

                    {/* Inspection Checklist */}
                    <div className="space-y-4">
                      <h4>Inspection Checklist</h4>
                      
                      {/* Physical Condition */}
                      <Card className="border-l-4 border-l-blue-500">
                        <CardContent className="p-4">
                          <h5 className="mb-3">Physical Condition</h5>
                          <div className="space-y-3">
                            {['Housing integrity', 'Screen condition', 'Button responsiveness', 'Cable connections'].map((check) => (
                              <div key={check} className="flex items-center justify-between">
                                <span className="text-sm">{check}</span>
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    variant={inspectionResults[`physical_${check}`] === 'pass' ? 'default' : 'outline'}
                                    onClick={() => handleInspectionUpdate(`physical_${check}`, 'pass')}
                                    className="h-8 px-3"
                                  >
                                    <CheckCircle className="w-3 h-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant={inspectionResults[`physical_${check}`] === 'fail' ? 'destructive' : 'outline'}
                                    onClick={() => handleInspectionUpdate(`physical_${check}`, 'fail')}
                                    className="h-8 px-3"
                                  >
                                    ×
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Functional Tests */}
                      <Card className="border-l-4 border-l-green-500">
                        <CardContent className="p-4">
                          <h5 className="mb-3">Functional Tests</h5>
                          <div className="space-y-3">
                            {['Power on/off', 'Network connectivity', 'Payment processing', 'Receipt printing'].map((test) => (
                              <div key={test} className="flex items-center justify-between">
                                <span className="text-sm">{test}</span>
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    variant={inspectionResults[`functional_${test}`] === 'pass' ? 'default' : 'outline'}
                                    onClick={() => handleInspectionUpdate(`functional_${test}`, 'pass')}
                                    className="h-8 px-3"
                                  >
                                    <CheckCircle className="w-3 h-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant={inspectionResults[`functional_${test}`] === 'fail' ? 'destructive' : 'outline'}
                                    onClick={() => handleInspectionUpdate(`functional_${test}`, 'fail')}
                                    className="h-8 px-3"
                                  >
                                    ×
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Notes */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Inspection Notes</label>
                      <Textarea
                        rows={3}
                        placeholder="Additional observations or notes..."
                        value={maintenanceNotes}
                        onChange={(e) => setMaintenanceNotes(e.target.value)}
                        className="resize-none"
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );

      case 'report-issues':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Report Issues
                </CardTitle>
              </CardHeader>
              <CardContent>
                {currentItem && (
                  <div className="space-y-6">
                    {/* Current Issues */}
                    {currentItem.issues.length > 0 && (
                      <div className="space-y-4">
                        <h4 className="font-medium">Existing Issues</h4>
                        {currentItem.issues.map((issue) => (
                          <div key={issue.id} className="p-4 border border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20 rounded-lg">
                            <div className="flex items-start justify-between">
                              <div>
                                <p className="font-medium text-orange-900">{issue.description}</p>
                                <p className="text-sm text-orange-700 mt-1">
                                  Reported by {issue.reportedBy} • {issue.reportedDate.toLocaleDateString()}
                                </p>
                                <div className="flex gap-2 mt-2">
                                  <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
                                    {issue.type.replace('-', ' ')}
                                  </Badge>
                                  <Badge className={
                                    issue.severity === 'high' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                                    issue.severity === 'medium' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                                    'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400'
                                  }>
                                    {issue.severity} severity
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Inspection-based Issues */}
                    <div className="space-y-4">
                      <h4 className="font-medium">Inspection Results</h4>
                      {Object.entries(inspectionResults).some(([_, result]) => result === 'fail') ? (
                        <div className="space-y-3">
                          {Object.entries(inspectionResults)
                            .filter(([_, result]) => result === 'fail')
                            .map(([key, _]) => (
                              <div key={key} className="p-4 border border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20 rounded-lg">
                                <div className="flex items-center gap-2">
                                  <AlertTriangle className="w-4 h-4 text-red-600" />
                                  <p className="text-red-900 font-medium">
                                    Failed: {key.replace('physical_', '').replace('functional_', '').replace('_', ' ')}
                                  </p>
                                </div>
                                <p className="text-sm text-red-700 mt-1">
                                  This item requires maintenance attention
                                </p>
                              </div>
                            ))}
                        </div>
                      ) : (
                        <div className="p-4 border border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20 rounded-lg text-center">
                          <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                          <p className="text-green-900 font-medium">All Inspection Items Passed</p>
                          <p className="text-sm text-green-700">No new issues identified during inspection</p>
                        </div>
                      )}
                    </div>

                    {/* Additional Notes */}
                    {maintenanceNotes && (
                      <div className="space-y-2">
                        <h4 className="font-medium">Inspection Notes</h4>
                        <div className="p-4 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                          <p className="text-blue-900">{maintenanceNotes}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );

      case 'schedule':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Schedule Maintenance
                </CardTitle>
              </CardHeader>
              <CardContent>
                {currentItem && (
                  <div className="space-y-6">
                    {/* Equipment Summary */}
                    <div className="p-4 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        {getDeviceIcon(currentItem.category)}
                        <div>
                          <h4 className="font-medium text-blue-900">{currentItem.name}</h4>
                          <p className="text-sm text-blue-700">Serial: {currentItem.serialNumber}</p>
                        </div>
                      </div>
                    </div>

                    {/* Maintenance Summary */}
                    <div className="space-y-4">
                      <h4 className="font-medium">Maintenance Summary</h4>
                      
                      {/* Issues Count */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 border rounded-lg text-center">
                          <div className="text-2xl font-bold text-orange-600">
                            {currentItem.issues.length + Object.entries(inspectionResults).filter(([_, result]) => result === 'fail').length}
                          </div>
                          <p className="text-sm text-muted-foreground">Total Issues</p>
                        </div>
                        <div className="p-4 border rounded-lg text-center">
                          <div className="text-2xl font-bold text-green-600">
                            {currentItem.priority === 'high' ? '24h' : 
                             currentItem.priority === 'medium' ? '48h' : '1 week'}
                          </div>
                          <p className="text-sm text-muted-foreground">Target Timeline</p>
                        </div>
                        <div className="p-4 border rounded-lg text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            {currentItem.assignedTechnician ? 'Assigned' : 'Pending'}
                          </div>
                          <p className="text-sm text-muted-foreground">Technician Status</p>
                        </div>
                      </div>

                      {/* Technician Assignment */}
                      <div className="space-y-3">
                        <h5 className="font-medium">Available Technicians</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {availableTechnicians.filter(tech => tech.availability === 'available').map((tech) => (
                            <div 
                              key={tech.id}
                              className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                                selectedTechnician === tech.name 
                                  ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                                  : 'border-border hover:border-border'
                              }`}
                              onClick={() => setSelectedTechnician(tech.name)}
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium">{tech.name}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {tech.specialties.join(', ')}
                                  </p>
                                </div>
                                <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                                  Available
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Next Steps */}
                      <div className="p-4 bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                        <h5 className="font-medium text-green-900 mb-2">Next Steps</h5>
                        <ul className="text-sm text-green-800 dark:text-green-400 space-y-1">
                          <li>• Maintenance task will be created and assigned</li>
                          <li>• Technician will be notified automatically</li>
                          <li>• Equipment status will be updated to "Maintenance Scheduled"</li>
                          <li>• Progress can be tracked in the Devices section</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );

      case 'complete':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Maintenance Process Complete
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-6">
                  <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  
                  <div>
                    <h3 className="text-lg text-green-900 mb-2">Successfully Processed!</h3>
                    <p className="text-muted-foreground">
                      {currentItem?.name} maintenance has been logged and scheduled.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Fixed Header */}
      <div className="flex-shrink-0 p-6 border-b bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Equipment Maintenance</h1>
              <p className="text-sm text-muted-foreground">
                Inspect & maintain POS hardware equipment
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="text-sm">
            {Math.round(getStepProgress())}% Complete
          </Badge>
        </div>
        
        {/* Progress Indicator */}
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Step {['scan', 'inspect', 'report-issues', 'schedule', 'complete'].indexOf(currentStep) + 1} of 5
          </p>
        </div>
        <Progress value={getStepProgress()} className="h-2 mt-2" />
      </div>

      {/* Scrollable Content */}
      <ScrollArea className="flex-1">
        <div className="p-6">
          {renderStepContent()}
        </div>
      </ScrollArea>

      {/* Fixed Footer */}
      <div className="flex-shrink-0 p-6 border-t bg-card">
        <div className="flex justify-end">
          <div className="flex gap-2">
            {currentStep === 'inspect' && (
              <Button
                onClick={() => setCurrentStep('report-issues')}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              >
                <ArrowRight className="w-4 h-4 mr-2" />
                Report Issues
              </Button>
            )}
            
            {currentStep === 'report-issues' && (
              <Button
                onClick={() => setCurrentStep('schedule')}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Maintenance
              </Button>
            )}
            
            {currentStep === 'schedule' && (
              <Button
                onClick={handleScheduleMaintenance}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              >
                <Save className="w-4 h-4 mr-2" />
                Complete Process
              </Button>
            )}
            
            {currentStep === 'complete' && (
              <Button
                onClick={onClose}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              >
                Close
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
