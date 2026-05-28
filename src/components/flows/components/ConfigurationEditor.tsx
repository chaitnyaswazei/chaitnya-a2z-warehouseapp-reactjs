import { useState, useEffect } from "react";
import { Card, CardContent } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Switch } from "../../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Info, ArrowLeft, Save } from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface SettingValidation {
  min?: number;
  max?: number;
  required?: boolean;
}

interface Setting {
  id: string;
  name: string;
  type: 'text' | 'number' | 'boolean' | 'select' | 'password' | 'textarea';
  value: string | number | boolean;
  category: string;
  description?: string;
  sensitive?: boolean;
  validation?: SettingValidation;
  options?: string[];
}

interface ConfigurationEditorProps {
  sectionName: string;
  settings: Setting[];
  sectionId: string;
  onBack: () => void;
  onSave: (sectionId: string, values: Record<string, string | number | boolean>) => void;
}

export function ConfigurationEditor({ sectionName, settings, sectionId, onBack, onSave }: ConfigurationEditorProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [values, setValues] = useState(() => {
    const initial: Record<string, string | number | boolean> = {};
    settings.forEach((setting: Setting) => {
      initial[setting.id] = setting.value;
    });
    return initial;
  });

  const [hasChanges, setHasChanges] = useState(false);

  const handleSettingChange = (settingId: string, value: string | number | boolean) => {
    setValues(prev => ({ ...prev, [settingId]: value }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onSave(sectionId, values);
    setHasChanges(false);
  };

  const getConfigurationTips = (sectionId: string) => {
    const tips: Record<string, string[]> = {
      general: [
        "System names should be descriptive and unique",
        "Consider timezone impacts on reporting and scheduling",
        "Debug mode should only be enabled for troubleshooting"
      ],
      security: [
        "Strong password policies improve system security",
        "Multi-factor authentication adds an extra layer of protection",
        "Keep API keys secure and rotate them regularly"
      ],
      notifications: [
        "Email notifications ensure important issues aren't missed",
        "Adjust alert thresholds based on system capacity",
        "Test notification channels regularly"
      ],
      integrations: [
        "Verify API endpoints are accessible and secure",
        "Webhooks enable real-time data synchronization",
        "Monitor integration health regularly"
      ],
      performance: [
        "Longer cache TTL reduces database load",
        "Performance monitoring helps identify bottlenecks",
        "Balance performance optimizations with resource usage"
      ]
    };

    return tips[sectionId] || [];
  };

  const renderSettingInput = (setting: Setting) => {
    switch (setting.type) {
      case "text":
        return (
          <Input
            id={setting.id}
            value={values[setting.id] || ""}
            onChange={(e) => handleSettingChange(setting.id, e.target.value)}
            placeholder={`Enter ${setting.name.toLowerCase()}`}
          />
        );

      case "number":
        return (
          <Input
            id={setting.id}
            type="number"
            value={values[setting.id] || 0}
            onChange={(e) => handleSettingChange(setting.id, parseInt(e.target.value) || 0)}
            min={setting.validation?.min}
            max={setting.validation?.max}
          />
        );

      case "boolean":
        return (
          <div className="flex items-center space-x-2">
            <Switch
              id={setting.id}
              checked={values[setting.id] || false}
              onCheckedChange={(checked) => handleSettingChange(setting.id, checked)}
            />
            <span className="text-sm text-muted-foreground">
              {values[setting.id] ? "Enabled" : "Disabled"}
            </span>
          </div>
        );

      case "select":
        return (
          <Select 
            value={values[setting.id]} 
            onValueChange={(value) => handleSettingChange(setting.id, value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {setting.options?.map((option: string) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case "password":
        return (
          <Input
            id={setting.id}
            type="password"
            value={values[setting.id] || ""}
            onChange={(e) => handleSettingChange(setting.id, e.target.value)}
            placeholder="Enter password"
          />
        );

      default:
        return (
          <Textarea
            id={setting.id}
            value={values[setting.id] || ""}
            onChange={(e) => handleSettingChange(setting.id, e.target.value)}
            placeholder={`Enter ${setting.name.toLowerCase()}`}
          />
        );
    }
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-end">
        <Button 
          onClick={handleSave}
          disabled={!hasChanges}
          className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          <Save className="w-4 h-4 mr-1" />
          Save Changes
        </Button>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {settings.map((setting: Setting) => (
          <Card key={setting.id} className="border border-gray-200/60">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor={setting.id} className="text-sm font-medium">
                    {setting.name}
                    {setting.validation?.required && (
                      <span className="text-red-500 ml-1">*</span>
                    )}
                  </Label>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {setting.category}
                    </Badge>
                    {setting.sensitive && (
                      <Badge variant="outline" className="text-xs bg-transparent dark:bg-yellow-950/20 text-yellow-700 border-yellow-200 dark:border-yellow-800">
                        Sensitive
                      </Badge>
                    )}
                  </div>
                </div>
                
                {renderSettingInput(setting)}
                
                {setting.description && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {setting.description}
                  </p>
                )}

                {setting.validation && (
                  <div className="text-xs text-muted-foreground">
                    {setting.validation.min !== undefined && setting.validation.max !== undefined && (
                      <span>Range: {setting.validation.min} - {setting.validation.max}</span>
                    )}
                    {setting.validation.required && (
                      <span className="text-red-500">Required</span>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Configuration Tips */}
      <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20/50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-2">Configuration Tips</h4>
              <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
                {getConfigurationTips(sectionId).map((tip, index) => (
                  <li key={index}>• {tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Notice */}
      {hasChanges && (
        <Card className="border border-amber-200 bg-amber-50">
          <CardContent className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-800">
                <Info className="w-4 h-4" />
                <span className="text-sm font-medium">You have unsaved changes</span>
              </div>
              <Button 
                size="sm" 
                onClick={handleSave}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              >
                Save Now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
    </AsyncDataContainer>
  );
}
