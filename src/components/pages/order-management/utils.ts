export const getStatusColor = (status: string) => {
  switch (status) {
    case "pending": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
    case "in-progress": return "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300";
    case "shipped": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
    case "blocked": return "bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-300";
    case "cancelled": return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
    default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
  }
};

export const getReturnStatusColor = (status: string) => {
  switch (status) {
    case "pending": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
    case "in-progress": return "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300";
    case "shipped": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
    default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
  }
};

export const getCancellationStatusColor = (status: string) => {
  switch (status) {
    case "pending": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
    case "in-progress": return "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300";
    case "shipped": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
    default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
  }
};

export const getReplacementStatusColor = (status: string) => {
  switch (status) {
    case "pending": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
    case "in-progress": return "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300";
    case "completed": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
    default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
  }
};

export const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
    case "urgent": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
    case "critical": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
    case "medium": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
    case "low": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
    default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
  }
};

export const getOrderStage = (status: string): 'before-pick' | 'after-pick' | 'after-ship' => {
  const beforePick = ['to-do', 'assigned', 'new', 'pending'];
  const afterPick = ['picked', 'packed', 'ready to ship', 'in-progress', 'validated'];
  const afterShip = ['shipped', 'in-transit', 'delivered', 'completed'];

  const normalizedStatus = status.toLowerCase();

  if (beforePick.includes(normalizedStatus)) {
    return 'before-pick';
  } else if (afterPick.includes(normalizedStatus)) {
    return 'after-pick';
  } else if (afterShip.includes(normalizedStatus)) {
    return 'after-ship';
  }

  return 'before-pick';
};
