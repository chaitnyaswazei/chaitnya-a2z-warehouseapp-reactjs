import { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Calendar, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { TimesheetData } from "./types";
import { getStatusBadge, navigateWeek, getWeekDatesFromString } from "./utils";

interface HRMSTimesheetTabProps {
  timesheetData: TimesheetData;
  selectedWeek: string;
  onWeekChange: (week: string) => void;
  onRequestChange: () => void;
  onShowWeekSelector?: () => void;
}

export function HRMSTimesheetTab({
  timesheetData,
  selectedWeek,
  onWeekChange,
  onRequestChange,
  onShowWeekSelector
}: HRMSTimesheetTabProps) {
  // Generate dynamic dates based on selected week
  const weekDates = useMemo(() => getWeekDatesFromString(selectedWeek), [selectedWeek]);

  // Merge timesheet data with dynamic dates
  const timesheetWithDynamicDates = useMemo(() => {
    return timesheetData.currentWeek.weeklyEntries.map((entry, index) => ({
      ...entry,
      day: weekDates[index]?.day || entry.day,
      date: weekDates[index]?.date || entry.date,
    }));
  }, [timesheetData.currentWeek.weeklyEntries, weekDates]);

  return (
    <>
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-2">
            <CardTitle>Weekly Timesheet</CardTitle>
            <CardDescription>Track your daily work hours and attendance</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => onWeekChange(navigateWeek(selectedWeek, 'prev'))}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onShowWeekSelector}
            >
              <Calendar className="w-4 h-4 mr-2" />
              {selectedWeek}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => onWeekChange(navigateWeek(selectedWeek, 'next'))}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button
              onClick={onRequestChange}
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-2" />
              Request Change
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted hover:bg-muted">
                <TableHead className="text-base">Day</TableHead>
                <TableHead className="text-center text-base">Date</TableHead>
                <TableHead className="text-center text-base">Clock In</TableHead>
                <TableHead className="text-center text-base">Clock Out</TableHead>
                <TableHead className="text-center text-base">Break (hrs)</TableHead>
                <TableHead className="text-center text-base">Overtime</TableHead>
                <TableHead className="text-center text-base">Total Hours</TableHead>
                {/* <TableHead className="text-center text-base">Status</TableHead> */}
              </TableRow>
            </TableHeader>
            <TableBody>
              {timesheetWithDynamicDates.map((entry, index) => (
                <TableRow key={`${entry.day}-${index}`}>
                  <TableCell className="font-medium">{entry.day}</TableCell>
                  <TableCell className="text-center text-muted-foreground">{entry.date}</TableCell>
                  <TableCell className="text-center">
                    <span className={entry.clockIn === "-" ? "text-muted-foreground" : ""}>
                      {entry.clockIn}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className={entry.clockOut === "-" ? "text-muted-foreground" : ""}>
                      {entry.clockOut}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className={entry.breakTime === "-" ? "text-muted-foreground" : ""}>
                      {entry.breakTime}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    {parseFloat(entry.overtime) > 0 ? (
                      <span className="text-destructive font-medium">+{entry.overtime}h</span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-center font-medium">
                    {entry.totalHours}h
                  </TableCell>
                  {/* <TableCell className="text-center">{getStatusBadge(entry.status)}</TableCell> */}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
    </>
  );
}
