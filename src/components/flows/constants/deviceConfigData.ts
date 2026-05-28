import { 
  Settings, 
  Wifi, 
  Shield, 
  Zap, 
  Monitor, 
  Bell 
} from "lucide-react";

export const configurationSections = [
  {
    id: "general",
    title: "General Settings",
    icon: Settings,
    description: "Basic device configuration and identification",
    settings: [
      { id: "device_name", label: "Device Name", type: "text", value: "", category: "identity" },
      { id: "location", label: "Physical Location", type: "text", value: "", category: "identity" },
      { id: "timezone", label: "Timezone", type: "select", value: "UTC-8", category: "time", options: ["UTC-8", "UTC-5", "UTC+0"] },
      { id: "language", label: "Display Language", type: "select", value: "en-US", category: "display", options: ["en-US", "es-ES", "fr-FR"] },
      { id: "auto_restart", label: "Auto-restart on Error", type: "switch", value: true, category: "behavior" },
      { id: "debug_mode", label: "Debug Mode", type: "switch", value: false, category: "developer" }
    ]
  },
  {
    id: "network",
    title: "Network & Connectivity",
    icon: Wifi,
    description: "Network settings and connection preferences",
    settings: [
      { id: "wifi_enabled", label: "WiFi Enabled", type: "switch", value: true, category: "connection" },
      { id: "wifi_ssid", label: "WiFi Network", type: "select", value: "Store_WiFi_5G", category: "connection", options: ["Store_WiFi_5G", "Store_WiFi_2G", "Guest_Network"] },
      { id: "ethernet_enabled", label: "Ethernet Backup", type: "switch", value: true, category: "connection" },
      { id: "connection_timeout", label: "Connection Timeout (seconds)", type: "number", value: 30, category: "timeouts" },
      { id: "retry_attempts", label: "Connection Retry Attempts", type: "number", value: 3, category: "reliability" },
      { id: "bandwidth_limit", label: "Bandwidth Limit (Mbps)", type: "slider", value: 10, category: "performance", min: 1, max: 100 }
    ]
  },
  {
    id: "security",
    title: "Security & Authentication",
    icon: Shield,
    description: "Security policies and access controls",
    settings: [
      { id: "encryption_enabled", label: "Data Encryption", type: "switch", value: true, category: "encryption" },
      { id: "encryption_level", label: "Encryption Level", type: "select", value: "AES-256", category: "encryption", options: ["AES-128", "AES-256", "RSA-2048"] },
      { id: "auto_lock", label: "Auto-lock Screen", type: "switch", value: true, category: "access" },
      { id: "lock_timeout", label: "Lock Timeout (minutes)", type: "number", value: 15, category: "access" },
      { id: "require_pin", label: "Require PIN for Admin", type: "switch", value: true, category: "access" },
      { id: "audit_enabled", label: "Audit Logging", type: "switch", value: true, category: "logging" }
    ]
  },
  {
    id: "power",
    title: "Power & Performance",
    icon: Zap,
    description: "Power management and performance optimization",
    settings: [
      { id: "power_profile", label: "Power Profile", type: "select", value: "balanced", category: "profile", options: ["power-saver", "balanced", "performance"] },
      { id: "screen_brightness", label: "Screen Brightness", type: "slider", value: 75, category: "display", min: 10, max: 100 },
      { id: "sleep_mode", label: "Sleep Mode Enabled", type: "switch", value: true, category: "power" },
      { id: "sleep_timeout", label: "Sleep Timeout (minutes)", type: "number", value: 10, category: "power" },
      { id: "cpu_throttle", label: "CPU Throttling", type: "switch", value: false, category: "performance" },
      { id: "temp_threshold", label: "Temperature Alert (°C)", type: "number", value: 65, category: "monitoring" }
    ]
  },
  {
    id: "display",
    title: "Display & Interface",
    icon: Monitor,
    description: "Display settings and user interface preferences",
    settings: [
      { id: "screen_resolution", label: "Screen Resolution", type: "select", value: "1920x1080", category: "display", options: ["1280x720", "1920x1080", "2560x1440"] },
      { id: "theme", label: "Interface Theme", type: "select", value: "light", category: "appearance", options: ["light", "dark", "auto"] },
      { id: "font_size", label: "Font Size", type: "select", value: "medium", category: "appearance", options: ["small", "medium", "large"] },
      { id: "screensaver", label: "Screensaver Enabled", type: "switch", value: true, category: "display" },
      { id: "screensaver_timeout", label: "Screensaver Timeout (minutes)", type: "number", value: 5, category: "display" },
      { id: "orientation", label: "Screen Orientation", type: "select", value: "landscape", category: "display", options: ["portrait", "landscape", "auto"] }
    ]
  },
  {
    id: "notifications",
    title: "Notifications & Alerts",
    icon: Bell,
    description: "Alert settings and notification preferences",
    settings: [
      { id: "notifications_enabled", label: "Notifications Enabled", type: "switch", value: true, category: "general" },
      { id: "sound_enabled", label: "Sound Alerts", type: "switch", value: true, category: "audio" },
      { id: "vibration_enabled", label: "Vibration Alerts", type: "switch", value: false, category: "haptic" },
      { id: "alert_volume", label: "Alert Volume", type: "slider", value: 70, category: "audio", min: 0, max: 100 },
      { id: "critical_only", label: "Critical Alerts Only", type: "switch", value: false, category: "filtering" },
      { id: "quiet_hours", label: "Quiet Hours Enabled", type: "switch", value: false, category: "scheduling" }
    ]
  }
];

export const recentConfigurations = [
  { id: 1, name: "Store Setup - Standard", date: "2024-01-15", devices: 12 },
  { id: 2, name: "High Security Profile", date: "2024-01-12", devices: 8 },
  { id: 3, name: "Power Saving Mode", date: "2024-01-10", devices: 15 }
];
