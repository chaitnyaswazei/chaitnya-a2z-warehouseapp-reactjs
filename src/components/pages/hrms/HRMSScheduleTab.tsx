import { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Calendar, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { ScheduleData } from "./types";
import { getStatusBadge, navigateWeek, getWeekDatesFromString } from "./utils";

interface HRMSScheduleTabProps {
  scheduleData: ScheduleData;
  selectedWeek: string;
  onWeekChange: (week: string) => void;
  onRequestChange: () => void;
  onShowWeekSelector?: () => void;
}

export function HRMSScheduleTab({
  scheduleData,
  selectedWeek,
  onWeekChange,
  onRequestChange,
  onShowWeekSelector
}: HRMSScheduleTabProps) {
  // Generate dynamic dates based on selected week
  const weekDates = useMemo(() => getWeekDatesFromString(selectedWeek), [selectedWeek]);

  // Merge schedule data with dynamic dates
  const scheduleWithDynamicDates = useMemo(() => {
    return scheduleData.thisWeek.map((day, index) => ({
      ...day,
      day: weekDates[index]?.day || day.day,
      date: weekDates[index]?.date || day.date,
    }));
  }, [scheduleData.thisWeek, weekDates]);

  return (
    <>
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-2">
            <CardTitle>Weekly Schedule</CardTitle>
            <CardDescription>Your upcoming work schedule and assignments</CardDescription>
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
                <TableHead className="text-center text-base">Start Time</TableHead>
                <TableHead className="text-center text-base">End Time</TableHead>
                <TableHead className="text-center text-base">Total Hours</TableHead>
                <TableHead className="text-center text-base">Location</TableHead>
                {/* <TableHead className="text-center text-base">Status</TableHead> */}
              </TableRow>
            </TableHeader>
            <TableBody>
              {scheduleWithDynamicDates.map((day, index) => (
                <TableRow key={`${day.day}-${index}`}>
                  <TableCell className="font-medium">{day.day}</TableCell>
                  <TableCell className="text-center text-muted-foreground">{day.date}</TableCell>
                  <TableCell className="text-center">
                    <span className={day.startTime === "-" ? "text-muted-foreground" : "font-medium"}>
                      {day.startTime}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className={day.endTime === "-" ? "text-muted-foreground" : "font-medium"}>
                      {day.endTime}
                    </span>
                  </TableCell>
                  <TableCell className="text-center font-medium">
                    {day.totalHours}h
                  </TableCell>
                  <TableCell className="text-center">
                    <span className={day.location === "-" ? "text-muted-foreground" : "text-sm"}>
                      {day.location}
                    </span>
                  </TableCell>
                  {/* <TableCell className="text-center">{getStatusBadge(day.status)}</TableCell> */}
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
