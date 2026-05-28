export const getStatusColor = (status: string) => {
  switch (status) {
    case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
    case "picking": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    case "packing": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
    case "packed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "shipped": return "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400";
    default: return "bg-muted text-foreground";
  }
};

export const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "urgent": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
    case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
    case "medium": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    case "low": return "bg-muted text-foreground";
    default: return "bg-muted text-foreground";
  }
};

export const getItemStatusColor = (status: string) => {
  switch (status) {
    case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
    case "picked": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "packed": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    default: return "bg-muted text-foreground";
  }
};

export const formatTime = (seconds: number) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const calculateProgress = (completedItems: number, totalItems: number) => {
  return Math.round((completedItems / totalItems) * 100);
};
