import { Settings, Database, Shield, Bell, Users, Zap, Monitor, Cloud, Lock } from "lucide-react";

export interface ConfigSection {
  id: string;
  name: string;
  category: "general" | "security" | "notifications" | "integrations" | "performance";
  icon: React.ReactNode;
  status: "configured" | "pending" | "error";
  lastModified: string;
  modifiedBy: string;
  description: string;
}

export interface ConfigurationSetting {
  id: string;
  name: string;
  type: "boolean" | "text" | "number" | "select" | "password";
  value: string | number | boolean;
  defaultValue: string | number | boolean;
  description: string;
  category: string;
  sensitive?: boolean;
  options?: string[];
  validation?: {
    required?: boolean;
    min?: number;
    max?: number;
    pattern?: string;
  };
}

export const mockConfigSections: ConfigSection[] = [
  {
    id: "general",
    name: "General Settings",
    category: "general",
    icon: <Settings className="w-5 h-5" />,
    status: "configured",
    lastModified: "2024-01-15T10:30:00Z",
    modifiedBy: "Admin User",
    description: "Basic system configuration and operational parameters"
  },
  {
    id: "security",
    name: "Security & Authentication",
    category: "security",
    icon: <Shield className="w-5 h-5" />,
    status: "configured",
    lastModified: "2024-01-14T16:45:00Z",
    modifiedBy: "Security Team",
    description: "Authentication, authorization, and security protocols"
  },
  {
    id: "notifications",
    name: "Notification Settings",
    category: "notifications",
    icon: <Bell className="w-5 h-5" />,
    status: "pending",
    lastModified: "2024-01-13T09:20:00Z",
    modifiedBy: "System Admin",
    description: "Alert configurations and notification preferences"
  },
  {
    id: "integrations",
    name: "API & Integrations",
    category: "integrations",
    icon: <Cloud className="w-5 h-5" />,
    status: "configured",
    lastModified: "2024-01-15T14:15:00Z",
    modifiedBy: "DevOps Team",
    description: "External API connections and third-party integrations"
  },
  {
    id: "performance",
    name: "Performance & Monitoring",
    category: "performance",
    icon: <Monitor className="w-5 h-5" />,
    status: "error",
    lastModified: "2024-01-12T11:30:00Z",
    modifiedBy: "System Admin",
    description: "Performance tuning and system monitoring configurations"
  }
];

export const mockConfigSettings: Record<string, ConfigurationSetting[]> = {
  general: [
    {
      id: "system_name",
      name: "System Name",
      type: "text",
      value: "A2Z POS Warehouse Management",
      defaultValue: "A2Z POS Warehouse Management",
      description: "Display name for the warehouse management system",
      category: "general",
      validation: { required: true }
    },
    {
      id: "timezone",
      name: "System Timezone",
      type: "select",
      value: "America/Los_Angeles",
      defaultValue: "UTC",
      description: "Default timezone for all system operations",
      category: "general",
      options: ["UTC", "America/New_York", "America/Los_Angeles", "Europe/London"]
    },
    {
      id: "session_timeout",
      name: "Session Timeout (minutes)",
      type: "number",
      value: 120,
      defaultValue: 60,
      description: "User session timeout in minutes",
      category: "general",
      validation: { min: 15, max: 480 }
    },
    {
      id: "enable_debug",
      name: "Enable Debug Mode",
      type: "boolean",
      value: false,
      defaultValue: false,
      description: "Enable detailed system debugging and logging",
      category: "general"
    }
  ],
  security: [
    {
      id: "password_policy",
      name: "Password Minimum Length",
      type: "number",
      value: 12,
      defaultValue: 8,
      description: "Minimum password length for user accounts",
      category: "security",
      validation: { min: 6, max: 32 }
    },
    {
      id: "mfa_required",
      name: "Require Multi-Factor Authentication",
      type: "boolean",
      value: true,
      defaultValue: false,
      description: "Enforce MFA for all user accounts",
      category: "security"
    },
    {
      id: "api_key",
      name: "API Security Key",
      type: "password",
      value: "sk_live_abc123xyz789",
      defaultValue: "",
      description: "Secret key for API authentication",
      category: "security",
      sensitive: true,
      validation: { required: true }
    }
  ],
  notifications: [
    {
      id: "email_notifications",
      name: "Enable Email Notifications",
      type: "boolean",
      value: true,
      defaultValue: true,
      description: "Send system alerts via email",
      category: "notifications"
    },
    {
      id: "alert_threshold",
      name: "Alert Threshold (%)",
      type: "number",
      value: 85,
      defaultValue: 80,
      description: "System performance threshold for alerts",
      category: "notifications",
      validation: { min: 50, max: 99 }
    }
  ],
  integrations: [
    {
      id: "api_endpoint",
      name: "External API Endpoint",
      type: "text",
      value: "https://api.a2zpos.com/v1",
      defaultValue: "",
      description: "Primary API endpoint for external integrations",
      category: "integrations",
      validation: { required: true }
    },
    {
      id: "webhook_enabled",
      name: "Enable Webhooks",
      type: "boolean",
      value: true,
      defaultValue: false,
      description: "Enable webhook notifications for external systems",
      category: "integrations"
    }
  ],
  performance: [
    {
      id: "cache_ttl",
      name: "Cache TTL (seconds)",
      type: "number",
      value: 3600,
      defaultValue: 1800,
      description: "Time-to-live for cached data",
      category: "performance",
      validation: { min: 300, max: 86400 }
    },
    {
      id: "enable_monitoring",
      name: "Enable Performance Monitoring",
      type: "boolean",
      value: true,
      defaultValue: true,
      description: "Monitor system performance metrics",
      category: "performance"
    }
  ]
};
