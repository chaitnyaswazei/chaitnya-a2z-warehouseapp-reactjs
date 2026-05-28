import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Clock, LogIn, LogOut, MapPin } from "lucide-react";

interface HRMSAttendanceCardProps {
  isClockedIn: boolean;
  clockInTime: string | null;
  isCheckingLocation: boolean;
  currentLocation: { lat: number; lng: number } | null;
  onClockIn: () => void;
  onClockOut: () => void;
}

export function HRMSAttendanceCard({
  isClockedIn,
  clockInTime,
  isCheckingLocation,
  currentLocation,
  onClockIn,
  onClockOut
}: HRMSAttendanceCardProps) {
  return (
    <>
    <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Time Tracking
            </CardTitle>
            <CardDescription>
              {isClockedIn ? "You are currently clocked in" : "Clock in to start your shift"}
            </CardDescription>
          </div>
          {currentLocation && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              <span>Location verified</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            {isClockedIn && clockInTime && (
              <div>
                <div className="text-sm text-muted-foreground">Clocked in at</div>
                <div className="text-2xl font-medium">{clockInTime}</div>
              </div>
            )}
            {!isClockedIn && (
              <div className="text-sm text-muted-foreground">
                Ready to clock in • {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric'
                })}
              </div>
            )}
          </div>
          <div className="flex gap-3">
            {!isClockedIn ? (
              <Button
                size="lg"
                className="bg-gradient-primary hover:opacity-90"
                onClick={onClockIn}
                disabled={isCheckingLocation}
              >
                {isCheckingLocation ? (
                  <>
                    <Clock className="w-4 h-4 mr-2 animate-spin" />
                    Checking Location...
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4 mr-2" />
                    Clock In
                  </>
                )}
              </Button>
            ) : (
              <Button
                size="lg"
                variant="outline"
                className="border-destructive text-destructive hover:bg-destructive hover:text-white"
                onClick={onClockOut}
                disabled={isCheckingLocation}
              >
                {isCheckingLocation ? (
                  <>
                    <Clock className="w-4 h-4 mr-2 animate-spin" />
                    Checking Location...
                  </>
                ) : (
                  <>
                    <LogOut className="w-4 h-4 mr-2" />
                    Clock Out
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Location Notice */}
        <div className="mt-4 p-3 bg-info/10 border border-info/20 rounded-lg flex items-start gap-2">
          <MapPin className="w-4 h-4 text-info mt-0.5 flex-shrink-0" />
          <div className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Location Required:</span> You must be within the office premises to clock in or out. We'll verify your location automatically when you click the button.
          </div>
        </div>
      </CardContent>
    </Card>
    </>
  );
}
