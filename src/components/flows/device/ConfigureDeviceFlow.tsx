import { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  Settings, 
  Save, 
  RotateCcw, 
  CheckCircle, 
  AlertTriangle,
  Info,
  X,
  Download,
  Upload,
  Copy,
  Clock,
  RefreshCw
} from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { UserRole } from "../../../App";
import { configurationSections, recentConfigurations } from "../constants/deviceConfigData";
import { exportConfiguration, getLastModifiedTime } from "../utils/deviceConfigUtils";
import { ConfigurationEditor } from "../components/ConfigurationEditor";

interface DeviceData {
  id: string;
  name: string;
  type: string;
  model: string;
  serial: string;
  merchant: string;
  location: string;
  status: string;
  health: string;
  firmware: string;
  lastUpdate: string;
}

interface ConfigureDeviceFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  deviceData?: DeviceData;
}

export function ConfigureDeviceFlow({ onBack, onClose, currentRole, deviceData }: ConfigureDeviceFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [activeTab, setActiveTab] = useState("general");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [applyProgress, setApplyProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Default device data if none provided
  const device = deviceData || {
    id: "DEV-001",
    name: "POS Terminal Alpha",
    type: "terminal",
    model: "Ingenico iSMP4",
    serial: "ISM4-2024-001",
    merchant: "TechCorp Solutions",
    location: "Store #001 - Main Counter",
    status: "online",
    health: "healthy",
    firmware: "v2.4.1",
    lastUpdate: "2024-01-15"
  };

  const applyConfiguration = () => {
    setIsApplying(true);
    setApplyProgress(0);
    
    // Simulate configuration application
    const interval = setInterval(() => {
      setApplyProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsApplying(false);
          setHasUnsavedChanges(false);
          setCurrentStep(3);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      {/* Device Info Header */}
      <Card className="border border-border/60">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{device.name}</h3>
                <p className="text-sm text-muted-foreground">{device.model} • {device.serial}</p>
                <p className="text-xs text-muted-foreground">{device.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                <CheckCircle className="w-3 h-3 mr-1" />
                {device.status}
              </Badge>
              <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                {device.firmware}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configuration Sections */}
      <AsyncDataContainer
        isLoading={isLoading}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {configurationSections.map((section: any) => {
            const Icon = section.icon;
            return (
              <Card 
                key={section.id}
                className="border border-border/60 hover:border-indigo-200 dark:border-indigo-800 transition-all cursor-pointer group"
                onClick={() => {
                  setActiveTab(section.id);
                  setCurrentStep(2);
                }}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-indigo-500/25 transition-all">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{section.title}</CardTitle>
                      <CardDescription className="text-sm">{section.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Settings Available</span>
                      <span className="font-medium">{section.settings.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Last Modified</span>
                      <span className="font-medium">{getLastModifiedTime(section.id)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </AsyncDataContainer>

      {/* Quick Actions */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="text-base">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Button 
              variant="outline" 
              className="justify-start"
              onClick={() => exportConfiguration({ device: device as any, settings: {} })}
            >
              <Download className="w-4 h-4 mr-2" />
              Export Configuration
            </Button>
            <Button variant="outline" className="justify-start">
              <Upload className="w-4 h-4 mr-2" />
              Import Configuration
            </Button>
            <Button variant="outline" className="justify-start">
              <Copy className="w-4 h-4 mr-2" />
              Clone to Other Devices
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Configurations */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Recent Configuration Templates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
          >
            <div className="space-y-3">
              {recentConfigurations.map((config: any) => (
                <div key={config.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <div className="font-medium text-sm">{config.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Applied to {config.devices} devices • {config.date}
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Apply Template
                  </Button>
                </div>
              ))}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>
    </div>
  );

  const renderStep2 = () => {
    const currentSection = configurationSections.find(s => s.id === activeTab);
    if (!currentSection) return null;

    const Icon = currentSection.icon;

    return (
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Icon className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">{currentSection.title}</h2>
              <p className="text-sm text-muted-foreground">{currentSection.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {hasUnsavedChanges && (
              <Badge variant="outline" className="text-yellow-700 bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800">
                <AlertTriangle className="w-3 h-3 mr-1" />
                Unsaved Changes
              </Badge>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setHasUnsavedChanges(false)}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>

        {/* Configuration Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6">
            {configurationSections.map((section) => {
              const TabIcon = section.icon;
              return (
                <TabsTrigger key={section.id} value={section.id} className="flex items-center gap-2">
                  <TabIcon className="w-3 h-3" />
                  <span className="hidden sm:inline">{section.title.split(' ')[0]}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {configurationSections.map((section) => (
            <TabsContent key={section.id} value={section.id} className="mt-6">
              <ConfigurationEditor
                {...{section, device, onSettingChange: () => setHasUnsavedChanges(true)} as any}
              />
            </TabsContent>
          ))}
        </Tabs>

        {/* Apply Progress */}
        {isApplying && (
          <Card className="border border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin" />
                Applying Configuration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Progress value={applyProgress} className="h-3" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {applyProgress < 30 ? "Preparing configuration..." :
                     applyProgress < 60 ? "Applying settings..." :
                     applyProgress < 90 ? "Verifying changes..." : "Finalizing..."}
                  </span>
                  <span className="font-medium">{applyProgress}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  };

  const renderStep3 = () => (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Configuration Applied Successfully!</h2>
          <p className="text-sm text-muted-foreground">Device settings have been updated and applied</p>
        </div>
      </div>

      {/* Configuration Summary */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="text-base">Applied Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
              <div className="font-semibold text-lg text-green-600">✓</div>
              <div className="text-muted-foreground">Successfully Applied</div>
            </div>
            <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <div className="font-semibold text-lg text-blue-600">{configurationSections.length}</div>
              <div className="text-muted-foreground">Sections Updated</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20/50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-2">What's Next?</h4>
              <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
                <li>• Monitor device performance for the next 24 hours</li>
                <li>• Verify all features are working as expected</li>
                <li>• Save this configuration as a template for similar devices</li>
                <li>• Set up automated monitoring alerts if needed</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">

          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Settings className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Configure Device</h1>
            <p className="text-sm text-muted-foreground">
              {currentStep === 1 ? "Configuration Overview" : 
               currentStep === 2 ? "Edit Settings" : "Configuration Complete"}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto p-6">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`w-2 h-2 rounded-full ${
                    step === currentStep
                      ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF]"
                      : step < currentStep
                      ? "bg-transparent dark:bg-green-950/200"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              Step {currentStep} of 3
            </span>
          </div>
          <div className="flex items-center gap-2">
            {currentStep > 1 && currentStep < 3 && (
              <Button
                variant="outline"
                onClick={() => setCurrentStep(currentStep - 1)}
                disabled={isApplying}
              >
                Previous
              </Button>
            )}
            {currentStep === 1 && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={() => setCurrentStep(2)}
              >
                Configure
              </Button>
            )}
            {currentStep === 2 && !isApplying && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={applyConfiguration}
              >
                <Save className="w-4 h-4 mr-2" />
                Apply Configuration
              </Button>
            )}
            {currentStep === 3 && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={onClose}
              >
                Done
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
