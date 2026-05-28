export const getStatusColor = (status: string) => {
  switch (status) {
    case "configured": return "bg-transparent dark:bg-green-950/30 text-green-700 border-green-200 dark:border-green-800";
    case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-700 border-yellow-200 dark:border-yellow-800";
    case "error": return "bg-transparent dark:bg-red-950/30 text-red-700 border-red-200 dark:border-red-800";
    default: return "bg-gray-100 text-gray-700 border-gray-200";
  }
};

export const getStatusIcon = (status: string) => {
  switch (status) {
    case "configured": return "✓";
    case "pending": return "⏳";
    case "error": return "⚠️";
    default: return "❓";
  }
};

export const getCategoryColor = (category: string) => {
  switch (category) {
    case "general": return "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800";
    case "security": return "bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800";
    case "notifications": return "bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800";
    case "integrations": return "bg-transparent dark:bg-purple-950/20 border-purple-200 dark:border-purple-800";
    case "performance": return "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800";
    default: return "bg-gray-50 border-gray-200";
  }
};

interface SettingValidation {
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: string;
}

interface Setting {
  type: 'number' | 'text' | 'boolean' | 'select';
  validation?: SettingValidation;
  value?: string | number | boolean;
}

export const validateSetting = (setting: Setting, value: string | number | boolean): string | null => {
  if (!setting.validation) return null;

  const { required, min, max, pattern } = setting.validation;

  if (required && (!value || value === "")) {
    return "This field is required";
  }

  if (setting.type === "number") {
    const numValue = Number(value);
    if (isNaN(numValue)) {
      return "Must be a valid number";
    }
    if (min !== undefined && numValue < min) {
      return `Must be at least ${min}`;
    }
    if (max !== undefined && numValue > max) {
      return `Must be no more than ${max}`;
    }
  }

  if (pattern && typeof value === "string") {
    const regex = new RegExp(pattern);
    if (!regex.test(value)) {
      return "Invalid format";
    }
  }

  return null;
};

export const formatLastModified = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInHours < 1) {
    return "Less than an hour ago";
  } else if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours === 1 ? "" : "s"} ago`;
  } else if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays === 1 ? "" : "s"} ago`;
  } else {
    return date.toLocaleDateString();
  }
};

export const hasUnsavedChanges = (originalSettings: Record<string, Setting>, currentValues: Record<string, string | number | boolean>): boolean => {
  return Object.keys(currentValues).some(key =>
    originalSettings[key]?.value !== currentValues[key]
  );
};
