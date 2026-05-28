interface DeviceSettings {
  device_name?: string;
  location?: string;
  [key: string]: unknown;
}

interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

interface DeviceConfiguration {
  device: {
    name: string;
    [key: string]: unknown;
  };
  settings: DeviceSettings;
  [key: string]: unknown;
}

export const applyConfigurationTemplate = (templateId: number, deviceSettings: DeviceSettings) => {
  // Simulate applying a configuration template
  console.log(`Applying template ${templateId} to device`);
  return { ...deviceSettings, templateApplied: templateId };
};

export const validateConfiguration = (settings: DeviceSettings): ValidationResult => {
  // Simulate configuration validation
  const errors: string[] = [];

  if (!settings.device_name || settings.device_name.trim() === '') {
    errors.push('Device name is required');
  }

  if (!settings.location || settings.location.trim() === '') {
    errors.push('Location is required');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const exportConfiguration = (deviceConfig: DeviceConfiguration) => {
  // Simulate configuration export
  const config = {
    device: deviceConfig.device,
    settings: deviceConfig.settings,
    exportDate: new Date().toISOString(),
    version: "1.0"
  };
  
  const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `${deviceConfig.device.name}-config.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

interface ImportedConfiguration {
  device?: {
    name: string;
    [key: string]: unknown;
  };
  settings?: DeviceSettings;
  exportDate?: string;
  version?: string;
  [key: string]: unknown;
}

export const importConfiguration = (file: File): Promise<ImportedConfiguration> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const config = JSON.parse(e.target?.result as string) as ImportedConfiguration;
        resolve(config);
      } catch (error) {
        reject(new Error('Invalid configuration file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};

export const getLastModifiedTime = (sectionId: string): string => {
  const times: Record<string, string> = {
    general: "2 hours ago",
    network: "1 day ago", 
    security: "3 days ago",
    power: "1 week ago",
    display: "1 week ago",
    notifications: "1 week ago"
  };
  
  return times[sectionId] || "Unknown";
};
