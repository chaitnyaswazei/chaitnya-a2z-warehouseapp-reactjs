import React, { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  Calendar, 
  Clock, 
  Mail, 
  CheckCircle, 
  AlertTriangle,
  X,
  Plus,
  Trash2,
  Settings,
  User,
  FileText,
  RefreshCw
} from "lucide-react";
import { UserRole } from "../../../App";

interface ReportDataSchedule {
  [key: string]: unknown;
}

interface ReportsScheduleFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  reportData?: ReportDataSchedule;
}

type ScheduleStep = 'basic-setup' | 'timing-config' | 'recipients-config' | 'review-schedule' | 'schedule-complete';

export function ReportsScheduleFlow({ onBack, onClose, currentRole, reportData }: ReportsScheduleFlowProps) {
  const [currentStep, setCurrentStep] = useState<ScheduleStep>('basic-setup');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [scheduleConfig, setScheduleConfig] = useState({
    reportName: "",
    reportType: "",
    description: "",
    frequency: "",
    time: "",
    timezone: "America/New_York",
    startDate: "",
    endDate: "",
    weekdays: [] as string[],
    monthDay: "1",
    recipients: [] as string[],
    newRecipient: "",
    includeAttachments: true,
    compressFiles: false,
    customMessage: "",
    enabled: true
  });

  const reportTypes = [
    { value: "daily-summary", label: "Daily Operations Summary" },
    { value: "weekly-performance", label: "Weekly Performance Report" },
    { value: "monthly-analytics", label: "Monthly Analytics Report" },
    { value: "inventory-status", label: "Inventory Status Report" },
    { value: "sla-compliance", label: "SLA Compliance Report" },
    { value: "custom", label: "Custom Report Template" }
  ];

  const frequencies = [
    { value: "daily", label: "Daily", description: "Every day at specified time" },
    { value: "weekly", label: "Weekly", description: "Once per week on selected days" },
    { value: "monthly", label: "Monthly", description: "Once per month on specified date" },
    { value: "quarterly", label: "Quarterly", description: "Every 3 months" },
    { value: "custom", label: "Custom", description: "Define custom schedule" }
  ];

  const weekdays = [
    { value: "monday", label: "Monday", short: "Mon" },
    { value: "tuesday", label: "Tuesday", short: "Tue" },
    { value: "wednesday", label: "Wednesday", short: "Wed" },
    { value: "thursday", label: "Thursday", short: "Thu" },
    { value: "friday", label: "Friday", short: "Fri" },
    { value: "saturday", label: "Saturday", short: "Sat" },
    { value: "sunday", label: "Sunday", short: "Sun" }
  ];

  const timezones = [
    { value: "America/New_York", label: "Eastern Time (ET)" },
    { value: "America/Chicago", label: "Central Time (CT)" },
    { value: "America/Denver", label: "Mountain Time (MT)" },
    { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
    { value: "UTC", label: "UTC" }
  ];

  const handleAddRecipient = () => {
    if (scheduleConfig.newRecipient && !scheduleConfig.recipients.includes(scheduleConfig.newRecipient)) {
      setScheduleConfig(prev => ({
        ...prev,
        recipients: [...prev.recipients, prev.newRecipient],
        newRecipient: ""
      }));
    }
  };

  const handleRemoveRecipient = (email: string) => {
    setScheduleConfig(prev => ({
      ...prev,
      recipients: prev.recipients.filter(r => r !== email)
    }));
  };

  const handleWeekdayToggle = (weekday: string) => {
    setScheduleConfig(prev => ({
      ...prev,
      weekdays: prev.weekdays.includes(weekday)
        ? prev.weekdays.filter(w => w !== weekday)
        : [...prev.weekdays, weekday]
    }));
  };

  const handleSubmitSchedule = async () => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setCurrentStep('schedule-complete');
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const renderBasicSetup = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Report Information</h3>
        <div className="space-y-4">
          <div>
            <Label>Report Name</Label>
            <Input
              value={scheduleConfig.reportName}
              onChange={(e) => setScheduleConfig(prev => ({ ...prev, reportName: e.target.value }))}
              placeholder="Enter a name for this scheduled report"
            />
          </div>

          <div>
            <Label>Report Type</Label>
            <Select 
              value={scheduleConfig.reportType} 
              onValueChange={(value) => setScheduleConfig(prev => ({ ...prev, reportType: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select report type" />
              </SelectTrigger>
              <SelectContent>
                {reportTypes.map(type => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Description (Optional)</Label>
            <Textarea
              value={scheduleConfig.description}
              onChange={(e) => setScheduleConfig(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe the purpose of this scheduled report"
              rows={3}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderTimingConfig = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Schedule Configuration</h3>
        
        <div className="space-y-4">
          <div>
            <Label>Frequency</Label>
            <div className="grid gap-3 mt-2">
              {frequencies.map(freq => (
                <div
                  key={freq.value}
                  className={`p-3 border rounded-lg cursor-pointer transition-all ${
                    scheduleConfig.frequency === freq.value
                      ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                      : 'border-border hover:border-border'
                  }`}
                  onClick={() => setScheduleConfig(prev => ({ ...prev, frequency: freq.value }))}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      scheduleConfig.frequency === freq.value
                        ? 'border-blue-500 bg-transparent dark:bg-blue-950/200'
                        : 'border-border'
                    }`}>
                      {scheduleConfig.frequency === freq.value && (
                        <div className="w-full h-full rounded-full bg-card scale-50" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{freq.label}</p>
                      <p className="text-sm text-muted-foreground">{freq.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {scheduleConfig.frequency === "weekly" && (
            <div>
              <Label>Select Days</Label>
              <div className="flex gap-2 mt-2">
                {weekdays.map(day => (
                  <Button
                    key={day.value}
                    variant={scheduleConfig.weekdays.includes(day.value) ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleWeekdayToggle(day.value)}
                    className="h-10 w-12"
                  >
                    {day.short}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {scheduleConfig.frequency === "monthly" && (
            <div>
              <Label>Day of Month</Label>
              <Select 
                value={scheduleConfig.monthDay} 
                onValueChange={(value) => setScheduleConfig(prev => ({ ...prev, monthDay: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({length: 31}, (_, i) => i + 1).map(day => (
                    <SelectItem key={day} value={day.toString()}>
                      {day}
                    </SelectItem>
                  ))}
                  <SelectItem value="last">Last day of month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Time</Label>
              <Input
                type="time"
                value={scheduleConfig.time}
                onChange={(e) => setScheduleConfig(prev => ({ ...prev, time: e.target.value }))}
              />
            </div>
            <div>
              <Label>Timezone</Label>
              <Select 
                value={scheduleConfig.timezone} 
                onValueChange={(value) => setScheduleConfig(prev => ({ ...prev, timezone: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {timezones.map(tz => (
                    <SelectItem key={tz.value} value={tz.value}>
                      {tz.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Start Date</Label>
              <Input
                type="date"
                value={scheduleConfig.startDate}
                onChange={(e) => setScheduleConfig(prev => ({ ...prev, startDate: e.target.value }))}
              />
            </div>
            <div>
              <Label>End Date (Optional)</Label>
              <Input
                type="date"
                value={scheduleConfig.endDate}
                onChange={(e) => setScheduleConfig(prev => ({ ...prev, endDate: e.target.value }))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRecipientsConfig = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Email Configuration</h3>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recipients</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={scheduleConfig.newRecipient}
                onChange={(e) => setScheduleConfig(prev => ({ ...prev, newRecipient: e.target.value }))}
                placeholder="Enter email address"
                type="email"
                className="flex-1"
              />
              <Button onClick={handleAddRecipient} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add
              </Button>
            </div>

            <AsyncDataContainer
              isLoading={isLoading}
              error={null}
            >
              {scheduleConfig.recipients.length > 0 && (
                <div className="space-y-2">
                  <Label>Current Recipients:</Label>
                  {scheduleConfig.recipients.map((email, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{email}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveRecipient(email)}
                      className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
                </div>
              )}
            </AsyncDataContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Email Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Include Attachments</Label>
                <p className="text-sm text-muted-foreground">Attach report files to email</p>
              </div>
              <Checkbox 
                checked={scheduleConfig.includeAttachments}
                onCheckedChange={(checked) => setScheduleConfig(prev => ({ ...prev, includeAttachments: checked === true }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Compress Files</Label>
                <p className="text-sm text-muted-foreground">ZIP files to reduce email size</p>
              </div>
              <Checkbox 
                checked={scheduleConfig.compressFiles}
                onCheckedChange={(checked) => setScheduleConfig(prev => ({ ...prev, compressFiles: checked === true }))}
              />
            </div>

            <div>
              <Label>Custom Message (Optional)</Label>
              <Textarea
                value={scheduleConfig.customMessage}
                onChange={(e) => setScheduleConfig(prev => ({ ...prev, customMessage: e.target.value }))}
                placeholder="Add a custom message to include in the email"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderReviewSchedule = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Review Schedule</h3>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Schedule Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm text-muted-foreground">Report Name</Label>
                <p className="font-medium">{scheduleConfig.reportName}</p>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Report Type</Label>
                <p className="font-medium">
                  {reportTypes.find(t => t.value === scheduleConfig.reportType)?.label}
                </p>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Frequency</Label>
                <p className="font-medium capitalize">{scheduleConfig.frequency}</p>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Time</Label>
                <p className="font-medium">
                  {scheduleConfig.time} ({timezones.find(t => t.value === scheduleConfig.timezone)?.label})
                </p>
              </div>
            </div>

            {scheduleConfig.frequency === "weekly" && scheduleConfig.weekdays.length > 0 && (
              <div>
                <Label className="text-sm text-muted-foreground">Days</Label>
                <div className="flex gap-1 mt-1">
                  {scheduleConfig.weekdays.map(day => (
                    <Badge key={day} variant="secondary">
                      {weekdays.find(w => w.value === day)?.short}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {scheduleConfig.frequency === "monthly" && (
              <div>
                <Label className="text-sm text-muted-foreground">Day of Month</Label>
                <p className="font-medium">
                  {scheduleConfig.monthDay === "last" ? "Last day" : `Day ${scheduleConfig.monthDay}`}
                </p>
              </div>
            )}

            <div>
              <Label className="text-sm text-muted-foreground">Recipients ({scheduleConfig.recipients.length})</Label>
              <div className="flex flex-wrap gap-1 mt-1">
                {scheduleConfig.recipients.slice(0, 3).map((email, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {email}
                  </Badge>
                ))}
                {scheduleConfig.recipients.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{scheduleConfig.recipients.length - 3} more
                  </Badge>
                )}
              </div>
            </div>

            <div>
              <Label className="text-sm text-muted-foreground">Active Period</Label>
              <p className="font-medium">
                {scheduleConfig.startDate} 
                {scheduleConfig.endDate && ` - ${scheduleConfig.endDate}`}
                {!scheduleConfig.endDate && " - Ongoing"}
              </p>
            </div>
          </CardContent>
        </Card>

        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            This schedule will be activated immediately after creation. You can modify or disable it at any time from the Reports dashboard.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );

  const renderScheduleComplete = () => (
    <div className="space-y-6">
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Schedule Created Successfully!</h3>
        <p className="text-muted-foreground">Your report schedule has been set up and activated.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Schedule Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Report Name:</span>
            <span className="font-medium">{scheduleConfig.reportName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Next Run:</span>
            <span className="font-medium text-blue-600">
              {/* Calculate next run time */}
              Tomorrow at {scheduleConfig.time}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Recipients:</span>
            <span className="font-medium">{scheduleConfig.recipients.length} email(s)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status:</span>
            <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Active</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3 justify-center">
        <Button 
          onClick={() => {
            // Reset and create another schedule
            setCurrentStep('basic-setup');
            setScheduleConfig({
              reportName: "",
              reportType: "",
              description: "",
              frequency: "",
              time: "",
              timezone: "America/New_York",
              startDate: "",
              endDate: "",
              weekdays: [],
              monthDay: "1",
              recipients: [],
              newRecipient: "",
              includeAttachments: true,
              compressFiles: false,
              customMessage: "",
              enabled: true
            });
          }}
          className="bg-gradient-to-r from-blue-600 to-indigo-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Another Schedule
        </Button>
        <Button variant="outline">
          <Settings className="w-4 h-4 mr-2" />
          Manage Schedules
        </Button>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 'basic-setup': return renderBasicSetup();
      case 'timing-config': return renderTimingConfig();
      case 'recipients-config': return renderRecipientsConfig();
      case 'review-schedule': return renderReviewSchedule();
      case 'schedule-complete': return renderScheduleComplete();
      default: return renderBasicSetup();
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 'basic-setup':
        return scheduleConfig.reportName && scheduleConfig.reportType;
      case 'timing-config':
        return scheduleConfig.frequency && scheduleConfig.time && scheduleConfig.startDate &&
               (scheduleConfig.frequency !== 'weekly' || scheduleConfig.weekdays.length > 0);
      case 'recipients-config':
        return scheduleConfig.recipients.length > 0;
      case 'review-schedule':
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep === 'review-schedule') {
      handleSubmitSchedule();
    } else {
      const steps: ScheduleStep[] = ['basic-setup', 'timing-config', 'recipients-config', 'review-schedule', 'schedule-complete'];
      const currentIndex = steps.indexOf(currentStep);
      if (currentIndex < steps.length - 1) {
        setCurrentStep(steps[currentIndex + 1]);
      }
    }
  };

  const handlePrevious = () => {
    const steps: ScheduleStep[] = ['basic-setup', 'timing-config', 'recipients-config', 'review-schedule', 'schedule-complete'];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const getStepProgress = () => {
    const steps = ['basic-setup', 'timing-config', 'recipients-config', 'review-schedule', 'schedule-complete'];
    return ((steps.indexOf(currentStep) + 1) / steps.length) * 100;
  };

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">

            <div>
              <h2 className="text-xl font-semibold text-foreground">Schedule Report</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Set up automated report generation and delivery
              </p>
            </div>
          </div>

        </div>

        {/* Progress Bar */}
        {currentStep !== 'schedule-complete' && (
          <div className="mt-4">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Step {['basic-setup', 'timing-config', 'recipients-config', 'review-schedule'].indexOf(currentStep) + 1} of 4</span>
              <span>{Math.round(getStepProgress())}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getStepProgress()}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            {renderStepContent()}
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      {currentStep !== 'schedule-complete' && (
        <div className="flex-shrink-0 border-t bg-card px-6 py-4">
          <div className="flex justify-between">
            <div>
              {currentStep !== 'basic-setup' && (
                <Button variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
              )}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={handleNext}
                disabled={!canProceed() || isSubmitting}
                className="bg-gradient-to-r from-blue-600 to-indigo-600"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  currentStep === 'review-schedule' ? 'Create Schedule' : 'Next'
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
