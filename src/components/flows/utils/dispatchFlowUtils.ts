export const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "delivered": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "in-transit": 
    case "in transit": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    case "delayed": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
    case "scheduled": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
    case "loading": 
    case "loaded": return "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400";
    case "prepared": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
    case "active": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "break": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
    case "offline": return "bg-gray-100 text-gray-800";
    case "connected": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "disconnected": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
    case "error": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
    case "healthy": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "completed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "current": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    case "pending": return "bg-gray-100 text-gray-600";
    default: return "bg-gray-100 text-gray-800";
  }
};

export const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
    case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
    case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    default: return "bg-gray-100 text-gray-800";
  }
};

export const getStatusIcon = (status: string) => {
  switch (status) {
    case "active": return "CheckCircle";
    case "break": return "Clock";
    case "offline": return "X";
    case "completed": return "CheckCircle";
    case "current": return "Activity";
    case "pending": return "Clock";
    default: return "Activity";
  }
};

export const getEventIcon = (type: string) => {
  switch (type) {
    case "location": return "MapPin";
    case "delivery": return "CheckCircle";
    case "traffic": return "AlertTriangle";
    case "merchant": return "Phone";
    case "route": return "Route";
    default: return "Info";
  }
};

export const getEventColor = (severity: string) => {
  switch (severity) {
    case "success": return "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-400";
    case "warning": return "bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-400";
    case "error": return "bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-400";
    default: return "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-400";
  }
};

export const getCommunicationIcon = (type: string) => {
  switch (type) {
    case "call": return "Phone";
    case "sms": return "MessageSquare";
    case "email": return "Mail";
    default: return "MessageSquare";
  }
};

export const getCommunicationColor = (direction: string) => {
  return direction === "inbound" ? "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800" : "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800";
};

export const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const formatCurrency = (amount: string | number) => {
  const num = typeof amount === 'string' ? parseFloat(amount.replace(/[$,]/g, '')) : amount;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(num);
};

export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const calculateProgress = (completed: number, total: number) => {
  return Math.round((completed / total) * 100);
};

export const getEfficiencyColor = (efficiency: number) => {
  if (efficiency >= 90) return 'text-green-600';
  if (efficiency >= 80) return 'text-yellow-600';
  return 'text-red-600';
};
