import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { 
  Scan, 
  CheckCircle, 
  AlertTriangle, 
  Monitor, 
  Activity,
  User,
  Package,
  Settings,
  Printer,
  PlayCircle,
  PauseCircle,
  Clock,
  ArrowRight,
  Zap
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { UserRole } from "../../../App";

interface DevicePersonalizationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function DevicePersonalizationFlow({ onBack, onClose, currentRole }: DevicePersonalizationFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [scanResult, setScanResult] = useState('');
  const [personalizationProgress, setPersonalizationProgress] = useState(0);
  const [isPersonalizing, setIsPersonalizing] = useState(false);
  const [activeTab, setActiveTab] = useState('scan');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const mockDevice = {
    serial: 'ISM4-2024-001',
    model: 'Ingenico iSMP4',
    orderId: 'ORD-2024-1234',
    merchantName: 'TechCorp Solutions',
    merchantId: 'MCH-001',
    configuration: {
      terminalId: 'TC001-POS1',
      merchantCode: 'TECHCORP',
      branding: 'TechCorp Custom Theme'
    }
  };

  const personalizationSteps = [
    { name: 'Device Scanning', status: 'completed', duration: '30s' },
    { name: 'Profile Loading', status: 'completed', duration: '45s' },
    { name: 'Configuration Flash', status: 'in_progress', duration: '2m 30s' },
    { name: 'Quality Testing', status: 'pending', duration: '1m 15s' },
    { name: 'Label Generation', status: 'pending', duration: '45s' }
  ];

  const handleScanDevice = () => {
    if (scanResult.length >= 10) {
      setCurrentStep(2);
      setActiveTab('profile');
    }
  };

  const startPersonalization = () => {
    setIsPersonalizing(true);
    setActiveTab('progress');
    
    // Simulate personalization progress
    const interval = setInterval(() => {
      setPersonalizationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsPersonalizing(false);
          setCurrentStep(4);
          setActiveTab('complete');
          return 100;
        }
        return prev + 5;
      });
    }, 200);
  };

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'in_progress': return <Activity className="w-4 h-4 text-blue-600 animate-spin" />;
      case 'pending': return <Clock className="w-4 h-4 text-muted-foreground" />;
      default: return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStepColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'in_progress': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'pending': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 px-6 py-4 border-b border-border bg-gradient-to-r from-gray-50 to-slate-50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-muted rounded-lg">
            <Scan className="w-5 h-5 text-muted-foreground" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Device Personalization</h2>
            <p className="text-sm text-muted-foreground">Configure devices for merchant-specific deployment</p>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-6 pt-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="scan">Device Scan</TabsTrigger>
              <TabsTrigger value="profile" disabled={currentStep < 2}>Profile</TabsTrigger>
              <TabsTrigger value="progress" disabled={currentStep < 3}>Progress</TabsTrigger>
              <TabsTrigger value="complete" disabled={currentStep < 4}>Complete</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-y-auto">
            <TabsContent value="scan" className="h-full mt-0">
              <div className="p-6 space-y-6">
                <Card className="border border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Scan className="w-4 h-4" />
                      Device Serial Scanning
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <Scan className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">Scan Device Serial Number</h3>
                      <p className="text-muted-foreground mb-4">Use your barcode scanner or enter manually</p>
                      
                      <div className="max-w-md mx-auto space-y-4">
                        <Input
                          placeholder="Scan or enter serial number..."
                          value={scanResult}
                          onChange={(e) => setScanResult(e.target.value)}
                          className="text-center"
                        />
                        <Button 
                          onClick={handleScanDevice}
                          disabled={scanResult.length < 10}
                          className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                        >
                          <Zap className="w-4 h-4 mr-2" />
                          Validate Device
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-border">
                  <CardHeader>
                    <CardTitle>Recently Scanned Devices</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AsyncDataContainer
                      isLoading={isLoading}
                    >
                      <div className="space-y-3">
                        {['ISM4-2024-002', 'P400-2024-005', 'TM88-2024-008'].map((serial: string, index: number) => (
                          <div key={serial} className="flex items-center justify-between p-3 border border-border rounded-lg">
                            <div className="flex items-center gap-3">
                              <Monitor className="w-4 h-4 text-muted-foreground" />
                              <span className="font-medium text-foreground">{serial}</span>
                            </div>
                            <Badge variant="outline" className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                              Personalized
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </AsyncDataContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="profile" className="h-full mt-0">
              <div className="p-6 space-y-6">
                <Card className="border border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Merchant Profile
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Merchant Name</label>
                        <p className="font-semibold text-foreground">{mockDevice.merchantName}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Order ID</label>
                        <p className="font-semibold text-foreground">{mockDevice.orderId}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Terminal ID</label>
                        <p className="font-semibold text-foreground">{mockDevice.configuration.terminalId}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Merchant Code</label>
                        <p className="font-semibold text-foreground">{mockDevice.configuration.merchantCode}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Configuration Template
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Branding Theme:</span>
                        <span className="font-medium">{mockDevice.configuration.branding}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Payment Processor:</span>
                        <span className="font-medium">First Data</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Receipt Format:</span>
                        <span className="font-medium">Standard + Logo</span>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <Button 
                        onClick={startPersonalization}
                        className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                      >
                        <PlayCircle className="w-4 h-4 mr-2" />
                        Start Personalization
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="progress" className="h-full mt-0">
              <div className="p-6 space-y-6">
                <Card className="border border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      Personalization Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground mb-2">{personalizationProgress}%</div>
                      <Progress 
                        value={personalizationProgress} 
                        className="h-3 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                      />
                      <p className="text-muted-foreground mt-2">Configuration in progress...</p>
                    </div>

                    <div className="space-y-3">
                      {personalizationSteps.map((step, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div className="flex items-center gap-3">
                            {getStepIcon(step.status)}
                            <span className="font-medium text-foreground">{step.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getStepColor(step.status)}>
                              {step.status.replace('_', ' ').toUpperCase()}
                            </Badge>
                            <span className="text-sm text-muted-foreground">{step.duration}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="complete" className="h-full mt-0">
              <div className="p-6 space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Personalization Complete!</h3>
                  <p className="text-muted-foreground">Device has been successfully configured and is ready for dispatch.</p>
                </div>

                <Card className="border border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      Device Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Serial Number:</span>
                      <span className="font-medium">{mockDevice.serial}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Merchant:</span>
                      <span className="font-medium">{mockDevice.merchantName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Ready for Dispatch</Badge>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1">
                    <Printer className="w-4 h-4 mr-2" />
                    Print Labels
                  </Button>
                  <Button 
                    onClick={onClose}
                    className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                  >
                    <ArrowRight className="w-4 h-4 mr-2" />
                    Next Device
                  </Button>
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
      
      {/* Footer */}
      <div className="flex-shrink-0 border-t bg-card p-4">
        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack} className="flex-1">
            Back
          </Button>
          {isPersonalizing && (
            <Button variant="outline" className="flex-1" disabled>
              <PauseCircle className="w-4 h-4 mr-2" />
              In Progress...
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
