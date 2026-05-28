import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CheckCircle } from "lucide-react";

interface TimesheetDay {
  hours: string;
  status?: string;
}

interface EmployeeTimesheet {
  monday: TimesheetDay;
  tuesday: TimesheetDay;
  wednesday: TimesheetDay;
  thursday: TimesheetDay;
  friday: TimesheetDay;
  weekend: TimesheetDay;
  totalHours: string;
  status: "complete" | "incomplete";
}

interface TimesheetEmployee {
  name: string;
  position: string;
  timesheets: EmployeeTimesheet;
}

interface HRMSTimesheetSectionProps {
  timesheetData: TimesheetEmployee[];
  handleApproveAllTimesheets: () => void;
  handleTimesheetDetailView: (employeeName: string, day: string, dayData: TimesheetDay) => void;
}

export function HRMSTimesheetSection({
  timesheetData,
  handleApproveAllTimesheets,
  handleTimesheetDetailView
}: HRMSTimesheetSectionProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Team Timesheets</CardTitle>
            <CardDescription>Review and approve employee timesheets for the week</CardDescription>
          </div>
          <Button 
            className="bg-gradient-primary hover:opacity-90"
            onClick={handleApproveAllTimesheets}
            disabled={timesheetData.filter(employee => employee.timesheets.status === "complete").length === 0}
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Approve All Complete
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-3 font-medium">Employee</th>
                <th className="text-center p-3 font-medium">Monday</th>
                <th className="text-center p-3 font-medium">Tuesday</th>
                <th className="text-center p-3 font-medium">Wednesday</th>
                <th className="text-center p-3 font-medium">Thursday</th>
                <th className="text-center p-3 font-medium">Friday</th>
                <th className="text-center p-3 font-medium">Weekend</th>
                <th className="text-center p-3 font-medium">Total Hours</th>
                <th className="text-center p-3 font-medium">Overtime</th>
                <th className="text-center p-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {timesheetData.map((employee) => (
                <tr key={employee.name} className="border-b hover:bg-muted/30">
                  <td className="p-3">
                    <div>
                      <div className="font-medium">{employee.name}</div>
                      <div className="text-sm text-muted-foreground">{employee.position}</div>
                    </div>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleTimesheetDetailView(employee.name, 'monday', employee.timesheets.monday)}
                      className={`text-sm hover:text-primary hover:underline transition-colors ${
                        employee.timesheets.monday.hours === "0.0" ? 'text-muted-foreground cursor-default' : 'cursor-pointer'
                      }`}
                      disabled={employee.timesheets.monday.hours === "0.0"}
                    >
                      {employee.timesheets.monday.hours}h
                    </button>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleTimesheetDetailView(employee.name, 'tuesday', employee.timesheets.tuesday)}
                      className={`text-sm hover:text-primary hover:underline transition-colors ${
                        employee.timesheets.tuesday.hours === "0.0" ? 'text-muted-foreground cursor-default' : 'cursor-pointer'
                      }`}
                      disabled={employee.timesheets.tuesday.hours === "0.0"}
                    >
                      {employee.timesheets.tuesday.hours}h
                    </button>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleTimesheetDetailView(employee.name, 'wednesday', employee.timesheets.wednesday)}
                      className={`text-sm hover:text-primary hover:underline transition-colors ${
                        employee.timesheets.wednesday.hours === "0.0" ? 'text-muted-foreground cursor-default' : 'cursor-pointer'
                      }`}
                      disabled={employee.timesheets.wednesday.hours === "0.0"}
                    >
                      {employee.timesheets.wednesday.hours}h
                    </button>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleTimesheetDetailView(employee.name, 'thursday', employee.timesheets.thursday)}
                      className={`text-sm hover:text-primary hover:underline transition-colors ${
                        employee.timesheets.thursday.hours === "0.0" ? 'text-muted-foreground cursor-default' : 'cursor-pointer'
                      }`}
                      disabled={employee.timesheets.thursday.hours === "0.0"}
                    >
                      {employee.timesheets.thursday.hours}h
                    </button>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleTimesheetDetailView(employee.name, 'friday', employee.timesheets.friday)}
                      className={`text-sm hover:text-primary hover:underline transition-colors ${
                        employee.timesheets.friday.hours === "0.0" ? 'text-muted-foreground cursor-default' : 'cursor-pointer'
                      }`}
                      disabled={employee.timesheets.friday.hours === "0.0"}
                    >
                      {employee.timesheets.friday.hours}h
                    </button>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleTimesheetDetailView(employee.name, 'weekend', employee.timesheets.weekend)}
                      className={`text-sm hover:text-primary hover:underline transition-colors ${
                        employee.timesheets.weekend.hours === "0.0" ? 'text-muted-foreground cursor-default' : 'cursor-pointer'
                      }`}
                      disabled={employee.timesheets.weekend.hours === "0.0"}
                    >
                      {employee.timesheets.weekend.hours}h
                    </button>
                  </td>
                  <td className="p-3 text-center">
                    <div className="font-medium text-primary">{employee.timesheets.totalHours}h</div>
                  </td>
                  <td className="p-3 text-center">
                    <div className="font-medium text-warning">
                      {(() => {
                        const monday = parseFloat(employee.timesheets.monday.hours) > 8 ? parseFloat(employee.timesheets.monday.hours) - 8 : 0;
                        const tuesday = parseFloat(employee.timesheets.tuesday.hours) > 8 ? parseFloat(employee.timesheets.tuesday.hours) - 8 : 0;
                        const wednesday = parseFloat(employee.timesheets.wednesday.hours) > 8 ? parseFloat(employee.timesheets.wednesday.hours) - 8 : 0;
                        const thursday = parseFloat(employee.timesheets.thursday.hours) > 8 ? parseFloat(employee.timesheets.thursday.hours) - 8 : 0;
                        const friday = parseFloat(employee.timesheets.friday.hours) > 8 ? parseFloat(employee.timesheets.friday.hours) - 8 : 0;
                        const weekend = parseFloat(employee.timesheets.weekend.hours);
                        const totalOvertime = monday + tuesday + wednesday + thursday + friday + weekend;
                        return totalOvertime > 0 ? `${totalOvertime.toFixed(1)}h` : '0h';
                      })()}
                    </div>
                  </td>
                  <td className="p-3 text-center">
                    {employee.timesheets.status === "complete" && (
                      <Badge variant="outline" className="text-success border-success">Complete</Badge>
                    )}
                    {employee.timesheets.status === "incomplete" && (
                      <Badge variant="outline" className="text-warning border-warning">Incomplete</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span>Complete</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-warning rounded-full"></div>
                <span>Incomplete</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-muted rounded-full"></div>
                <span>Day Off/Leave</span>
              </div>
            </div>
            <div className="text-muted-foreground">
              Week of Dec 16 - Dec 22, 2024 • Click hours for details
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
