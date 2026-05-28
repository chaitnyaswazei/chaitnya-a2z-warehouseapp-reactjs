import { Badge } from "../../ui/badge";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

export const getStatusBadge = (status: string) => {
  switch (status) {
    case "pending":
      return <Badge variant="outline" className="text-warning border-warning"><AlertCircle className="w-3 h-3 mr-1" />Pending</Badge>;
    case "approved":
      return <Badge variant="outline" className="text-success border-success"><CheckCircle className="w-3 h-3 mr-1" />Approved</Badge>;
    case "rejected":
      return <Badge variant="outline" className="text-destructive border-destructive"><XCircle className="w-3 h-3 mr-1" />Rejected</Badge>;
    case "cancelled":
      return <Badge variant="outline" className="text-destructive border-destructive"><XCircle className="w-3 h-3 mr-1" />Rejected</Badge>;
    case "active":
      return <Badge variant="outline" className="text-success border-success">Active</Badge>;
    case "worked":
      return <Badge variant="outline" className="text-success border-success">Worked</Badge>;
    case "scheduled":
      return <Badge variant="outline" className="text-primary border-primary">Scheduled</Badge>;
    case "modified":
      return <Badge variant="outline" className="text-info border-info">Modified</Badge>;
    case "off":
      return <Badge variant="outline" className="text-muted-foreground">Off Day</Badge>;
    case "sick":
      return <Badge variant="outline" className="text-warning border-warning">Sick Leave</Badge>;
    case "vacation":
      return <Badge variant="outline" className="text-warning border-warning">Vacation</Badge>;
    case "personal":
      return <Badge variant="outline" className="text-purple-600 border-purple-600">Personal</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

export const navigateWeek = (currentWeek: string, direction: 'prev' | 'next'): string => {
  // Parse the week string like "Sep 16 - Sep 22, 2025"
  const match = currentWeek.match(/(\w+)\s+(\d+)\s*-\s*(\w+)\s+(\d+),\s*(\d+)/);
  if (!match) return currentWeek;

  const [, startMonth, startDay, endMonth, endDay, year] = match;
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const startMonthIndex = monthNames.indexOf(startMonth);

  // Create date from start of week
  const startDate = new Date(parseInt(year), startMonthIndex, parseInt(startDay));

  // Navigate 7 days forward or backward
  const offset = direction === 'next' ? 7 : -7;
  startDate.setDate(startDate.getDate() + offset);

  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + 6);

  // Format the new week string
  const newStartMonth = monthNames[startDate.getMonth()];
  const newEndMonth = monthNames[endDate.getMonth()];
  const newYear = endDate.getFullYear();

  return `${newStartMonth} ${startDate.getDate()} - ${newEndMonth} ${endDate.getDate()}, ${newYear}`;
};

export const getWeekDateRange = (offset: number) => {
  const baseDate = new Date(2025, 8, 15); // Sep 15, 2025 (Monday) as base
  const startDate = new Date(baseDate);
  startDate.setDate(startDate.getDate() + (offset * 7));
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + 6);

  const formatDate = (date: Date) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}`;
  };

  return `${formatDate(startDate)} - ${formatDate(endDate)}, ${startDate.getFullYear()}`;
};

// Generate week dates from a week string like "Sep 16 - Sep 22, 2025"
export const getWeekDatesFromString = (weekString: string): { day: string; date: string }[] => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Parse the week string like "Sep 16 - Sep 22, 2025"
  const match = weekString.match(/(\w+)\s+(\d+)\s*-\s*(\w+)\s+(\d+),\s*(\d+)/);
  if (!match) {
    // Return default dates if parsing fails (starting from Monday)
    return days.slice(1).concat(days[0]).map((day, i) => ({ day, date: `Sep ${15 + i}` }));
  }

  const [, startMonth, startDay, , , year] = match;
  const startMonthIndex = months.indexOf(startMonth);
  const startDate = new Date(parseInt(year), startMonthIndex, parseInt(startDay));

  // Generate 7 days starting from start date
  const weekDates: { day: string; date: string }[] = [];
  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    weekDates.push({
      day: days[currentDate.getDay()],
      date: `${months[currentDate.getMonth()]} ${currentDate.getDate()}`
    });
  }

  return weekDates;
};
