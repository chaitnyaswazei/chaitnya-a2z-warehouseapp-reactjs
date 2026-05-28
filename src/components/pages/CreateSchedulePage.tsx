import { useState, useEffect } from "react";
import { ArrowLeft, CheckCircle, Calendar as CalendarIcon } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Checkbox } from "../ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { toast } from "sonner";
import { format, addDays, startOfWeek } from "date-fns";

interface CreateSchedulePageProps {
  onBack: () => void;
}

interface EmployeeSchedule {
  name: string;
  position: string;
  schedule: {
    [key: string]: string;
  };
}

interface TimeRangePickerProps {
  value: string;
  onChange: (value: string) => void;
  employeeName: string;
  day: string;
}

// Custom Time Range Picker Component
function TimeRangePicker({ value, onChange, employeeName, day }: TimeRangePickerProps) {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [isOff, setIsOff] = useState(false);

  // Initialize from value
  useEffect(() => {
    if (value === "Off") {
      setIsOff(true);
      setStartTime("");
      setEndTime("");
    } else {
      setIsOff(false);
      const parts = value.split(" - ");
      if (parts.length === 2) {
        setStartTime(convertTo24Hour(parts[0]));
        setEndTime(convertTo24Hour(parts[1]));
      }
    }
  }, [value]);

  const convertTo24Hour = (time12h: string): string => {
    if (!time12h) return "";
    const [time, modifier] = time12h.split(" ");
    let [hours, minutes] = time.split(":");

    if (hours === "12") {
      hours = modifier === "AM" ? "00" : "12";
    } else {
      hours = modifier === "PM" ? String(parseInt(hours, 10) + 12) : hours;
    }

    return `${hours.padStart(2, "0")}:${minutes}`;
  };

  const convertTo12Hour = (time24h: string): string => {
    if (!time24h) return "";
    const [hours, minutes] = time24h.split(":");
    const hour = parseInt(hours, 10);
    const modifier = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${modifier}`;
  };

  const handleStartTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStartTime = e.target.value;
    setStartTime(newStartTime);

    if (newStartTime && endTime) {
      // Validate that end time is after start time
      if (endTime > newStartTime) {
        const timeRange = `${convertTo12Hour(newStartTime)} - ${convertTo12Hour(endTime)}`;
        onChange(timeRange);
      } else {
        toast.error("End time must be after start time");
      }
    }
  };

  const handleEndTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEndTime = e.target.value;
    setEndTime(newEndTime);

    if (startTime && newEndTime) {
      // Validate that end time is after start time
      if (newEndTime > startTime) {
        const timeRange = `${convertTo12Hour(startTime)} - ${convertTo12Hour(newEndTime)}`;
        onChange(timeRange);
      } else {
        toast.error("End time must be after start time");
      }
    }
  };

  const handleOffToggle = (checked: boolean) => {
    setIsOff(checked);
    if (checked) {
      onChange("Off");
      setStartTime("");
      setEndTime("");
    } else {
      // Set default time
      setStartTime("08:00");
      setEndTime("16:00");
      onChange("8:00 AM - 4:00 PM");
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 mb-1">
        <Checkbox
          id={`off-${employeeName}-${day}`}
          checked={isOff}
          onCheckedChange={handleOffToggle}
        />
        <Label
          htmlFor={`off-${employeeName}-${day}`}
          className="text-xs cursor-pointer"
        >
          Off
        </Label>
      </div>

      {!isOff && (
        <div className="flex flex-col gap-1">
          <Input
            type="time"
            value={startTime}
            onChange={handleStartTimeChange}
            className="text-xs h-8"
            placeholder="Start time"
          />
          <Input
            type="time"
            value={endTime}
            onChange={handleEndTimeChange}
            className="text-xs h-8"
            placeholder="End time"
          />
        </div>
      )}

      {isOff && (
        <div className="text-xs text-muted-foreground py-1 px-2 bg-muted rounded text-center">
          Off
        </div>
      )}
    </div>
  );
}

export function CreateSchedulePage({ onBack }: CreateSchedulePageProps) {

  // Date and week management
  const [startDate, setStartDate] = useState<Date>(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const [weekCount, setWeekCount] = useState(1);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  // Calculate end date based on start date and week count
  const endDate = addDays(startDate, (weekCount * 7) - 1);
  const scheduleWeek = `${format(startDate, "MMM dd")} - ${format(endDate, "MMM dd, yyyy")}`;

  // Mock employee data - in production this would come from props or API
  const [employees] = useState<EmployeeSchedule[]>([
    {
      name: "John Smith",
      position: "Picker",
      schedule: {
        monday: "8:00 AM - 4:00 PM",
        tuesday: "8:00 AM - 4:00 PM",
        wednesday: "8:00 AM - 4:00 PM",
        thursday: "8:00 AM - 4:00 PM",
        friday: "8:00 AM - 4:00 PM",
        saturday: "Off",
        sunday: "Off"
      }
    },
    {
      name: "Sarah Johnson",
      position: "Packer",
      schedule: {
        monday: "8:00 AM - 4:00 PM",
        tuesday: "8:00 AM - 4:00 PM",
        wednesday: "8:00 AM - 4:00 PM",
        thursday: "8:00 AM - 4:00 PM",
        friday: "8:00 AM - 4:00 PM",
        saturday: "Off",
        sunday: "Off"
      }
    },
    {
      name: "Mike Wilson",
      position: "Quality Control",
      schedule: {
        monday: "8:00 AM - 4:00 PM",
        tuesday: "8:00 AM - 4:00 PM",
        wednesday: "8:00 AM - 4:00 PM",
        thursday: "8:00 AM - 4:00 PM",
        friday: "8:00 AM - 4:00 PM",
        saturday: "Off",
        sunday: "Off"
      }
    },
    {
      name: "Lisa Brown",
      position: "Shipper",
      schedule: {
        monday: "8:00 AM - 4:00 PM",
        tuesday: "8:00 AM - 4:00 PM",
        wednesday: "8:00 AM - 4:00 PM",
        thursday: "8:00 AM - 4:00 PM",
        friday: "8:00 AM - 4:00 PM",
        saturday: "Off",
        sunday: "Off"
      }
    },
    {
      name: "David Lee",
      position: "Receiver",
      schedule: {
        monday: "8:00 AM - 4:00 PM",
        tuesday: "8:00 AM - 4:00 PM",
        wednesday: "8:00 AM - 4:00 PM",
        thursday: "8:00 AM - 4:00 PM",
        friday: "8:00 AM - 4:00 PM",
        saturday: "Off",
        sunday: "Off"
      }
    }
  ]);

  const [schedules, setSchedules] = useState<{[key: string]: {[key: string]: string}}>(
    employees.reduce((acc, emp) => {
      acc[emp.name] = { ...emp.schedule };
      return acc;
    }, {} as {[key: string]: {[key: string]: string}})
  );

  // Employee selection state
  const [selectedEmployees, setSelectedEmployees] = useState<Set<string>>(new Set());

  // Save confirmation dialog
  const [showSaveDialog, setShowSaveDialog] = useState(false);

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const dayLabels = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleScheduleChange = (employeeName: string, day: string, value: string) => {
    setSchedules(prev => ({
      ...prev,
      [employeeName]: {
        ...prev[employeeName],
        [day]: value
      }
    }));
  };

  // Checkbox handlers
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedEmployees(new Set(employees.map(e => e.name)));
    } else {
      setSelectedEmployees(new Set());
    }
  };

  const handleSelectEmployee = (employeeName: string, checked: boolean) => {
    const newSelected = new Set(selectedEmployees);
    if (checked) {
      newSelected.add(employeeName);
    } else {
      newSelected.delete(employeeName);
    }
    setSelectedEmployees(newSelected);
  };

  // Bulk action handlers
  const handleCopyForAll = () => {
    if (selectedEmployees.size === 0) {
      toast.error("Please select at least one employee");
      return;
    }

    const updatedSchedules = { ...schedules };
    selectedEmployees.forEach(employeeName => {
      const mondaySchedule = schedules[employeeName]?.monday || "8:00 AM - 4:00 PM";
      days.forEach(day => {
        if (day !== 'monday') {
          updatedSchedules[employeeName] = {
            ...updatedSchedules[employeeName],
            [day]: mondaySchedule
          };
        }
      });
    });

    setSchedules(updatedSchedules);
    toast.success(`Monday schedule copied to all days for ${selectedEmployees.size} employee(s)`);
  };

  const handleClearWeek = () => {
    if (selectedEmployees.size === 0) {
      toast.error("Please select at least one employee");
      return;
    }

    const updatedSchedules = { ...schedules };
    selectedEmployees.forEach(employeeName => {
      days.forEach(day => {
        updatedSchedules[employeeName] = {
          ...updatedSchedules[employeeName],
          [day]: "Off"
        };
      });
    });

    setSchedules(updatedSchedules);
    toast.success(`Week cleared for ${selectedEmployees.size} employee(s)`);
  };

  const handleCopyPreviousWeek = () => {
    if (selectedEmployees.size === 0) {
      toast.error("Please select at least one employee");
      return;
    }

    // Generate localStorage key for previous week
    const previousWeekStart = addDays(startDate, -7);
    const storageKey = `schedule_${format(previousWeekStart, "yyyy-MM-dd")}`;

    const previousWeekData = localStorage.getItem(storageKey);

    if (!previousWeekData) {
      toast.error("No previous week data found", {
        description: "Previous week's schedule has not been saved yet."
      });
      return;
    }

    try {
      const parsedData = JSON.parse(previousWeekData);
      const updatedSchedules = { ...schedules };

      let copiedCount = 0;
      selectedEmployees.forEach(employeeName => {
        if (parsedData[employeeName]) {
          updatedSchedules[employeeName] = { ...parsedData[employeeName] };
          copiedCount++;
        }
      });

      setSchedules(updatedSchedules);
      toast.success(`Previous week loaded for ${copiedCount} employee(s)`);
    } catch (error) {
      toast.error("Failed to load previous week data");
    }
  };

  const handleSave = () => {
    // Save to localStorage for future "Copy Previous Week" operations
    const storageKey = `schedule_${format(startDate, "yyyy-MM-dd")}`;
    localStorage.setItem(storageKey, JSON.stringify(schedules));

    console.log("Saving schedule:", schedules);
    toast.success("Schedule saved successfully", {
      description: `Schedule for week of ${scheduleWeek} has been created.`
    });
    // In production, this would save to backend
    onBack();
  };

  const handleCancel = () => {
    onBack();
  };

  return (
    <>
    <div className="min-h-screen p-6">
      <div className="mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-foreground">Create New Schedule</h2>
            <p className="text-sm text-muted-foreground">
              Week of {scheduleWeek}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              onClick={() => setShowSaveDialog(true)}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 text-white"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Save Schedule
            </Button>
            <Button
              onClick={onBack}
              variant="outline"
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to HRMS
            </Button>
          </div>
        </div>

        {/* Main Card */}
          <CardContent className="space-y-6">
            {/* Date and Week Selector */}
            <div className="p-4 bg-muted rounded-lg border">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Label className="text-sm font-medium mb-2 block">Start Date</Label>
                  <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {format(startDate, "PPP")}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={startDate}
                        onSelect={(date) => {
                          if (date) {
                            setStartDate(startOfWeek(date, { weekStartsOn: 1 }));
                            setIsCalendarOpen(false);
                          }
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="flex-1">
                  <Label htmlFor="weekCount" className="text-sm font-medium mb-2 block">
                    Number of Weeks (1-12)
                  </Label>
                  <Input
                    id="weekCount"
                    type="number"
                    min="1"
                    max="12"
                    value={weekCount}
                    onChange={(e) => {
                      const value = parseInt(e.target.value, 10);
                      if (value >= 1 && value <= 12) {
                        setWeekCount(value);
                      }
                    }}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="mt-3 text-sm text-muted-foreground">
                Scheduling for: <strong>{scheduleWeek}</strong>
                {weekCount > 1 && ` (${weekCount} weeks)`}
              </div>
            </div>
            
            {/* Bulk Action Buttons */}
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={handleCopyForAll}
                variant="outline"
                size="sm"
                disabled={selectedEmployees.size === 0}
              >
                Copy for All
              </Button>
              <Button
                onClick={handleClearWeek}
                variant="outline"
                size="sm"
                disabled={selectedEmployees.size === 0}
              >
                Clear Week
              </Button>
              <Button
                onClick={handleCopyPreviousWeek}
                variant="outline"
                size="sm"
                disabled={selectedEmployees.size === 0}
              >
                Copy Previous Week
              </Button>
            </div>

            <div className="border rounded-lg overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted hover:bg-muted">
                    <TableHead className="w-[50px]">
                      <Checkbox
                        checked={selectedEmployees.size === employees.length && employees.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead className="w-[200px]">Employee Name</TableHead>
                    {dayLabels.map(day => (
                      <TableHead key={day} className="min-w-[150px]">
                        {day}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employees.map((employee) => (
                    <TableRow key={employee.name}>
                      <TableCell>
                        <Checkbox
                          checked={selectedEmployees.has(employee.name)}
                          onCheckedChange={(checked) => handleSelectEmployee(employee.name, !!checked)}
                        />
                      </TableCell>
                      <TableCell className="font-medium">
                        <div className="font-medium">{employee.name}</div>
                      </TableCell>
                      {days.map((day) => (
                        <TableCell key={day}>
                          <TimeRangePicker
                            value={schedules[employee.name]?.[day] || "8:00 AM - 4:00 PM"}
                            onChange={(value) => handleScheduleChange(employee.name, day, value)}
                            employeeName={employee.name}
                            day={day}
                          />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            
          </CardContent>
      </div>
    </div>

      {/* Save Confirmation Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Save Schedule</DialogTitle>
            <DialogDescription>
              Are you sure you want to save the schedule for the week of {scheduleWeek}?
            </DialogDescription>
          </DialogHeader>
          <div className="p-6">
            <p className="text-sm text-muted-foreground">
              This will create schedules for {employees.length} employees.
            </p>
          </div>
          <DialogFooter>
            <Button
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 text-white"
              onClick={() => {
                setShowSaveDialog(false);
                handleSave();
              }}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Save Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
