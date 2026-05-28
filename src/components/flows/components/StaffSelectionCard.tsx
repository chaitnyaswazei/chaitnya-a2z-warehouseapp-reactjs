import { useState, useEffect } from "react";
import { Checkbox } from "../../ui/checkbox";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Star } from "lucide-react";
import { getStatusColor, getLoadPercentage } from "../utils/taskAssignmentUtils";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface StaffMember {
  id: string;
  name: string;
  role: string;
  status: string;
  rating: number;
  currentLoad: number;
  maxLoad: number;
  efficiency: number;
  avgTime: string;
  completedToday: number;
  preferredZones: string[];
  specialties: string[];
  [key: string]: unknown;
}

interface StaffSelectionCardProps {
  staff: StaffMember;
  isSelected: boolean;
  onSelect: (staffId: string, checked: boolean) => void;
}

export function StaffSelectionCard({ staff, isSelected, onSelect }: StaffSelectionCardProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const loadPercentage = getLoadPercentage(staff.currentLoad, staff.maxLoad);

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div 
      className={`p-3 border rounded-lg transition-colors ${
        staff.status !== 'available' ? 'opacity-60' :
        isSelected ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' : 'border-gray-200'
      }`}
    >
      <div className="flex items-start gap-3">
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) => onSelect(staff.id, checked as boolean)}
          disabled={staff.status !== 'available'}
          className="mt-1"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-foreground">{staff.name}</span>
            <Badge className={`text-xs ${getStatusColor(staff.status)}`}>
              {staff.status}
            </Badge>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-500" />
              <span className="text-xs text-muted-foreground">{staff.rating}</span>
            </div>
          </div>
          <div className="text-sm text-muted-foreground mb-2">{staff.role}</div>
          
          {/* Workload Progress */}
          <div className="mb-2">
            <div className="flex items-center justify-between text-xs mb-1">
              <span>Current Load</span>
              <span>{staff.currentLoad}/{staff.maxLoad}</span>
            </div>
            <Progress value={loadPercentage} className="h-1.5" />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div>
              <span>Efficiency:</span>
              <span className="ml-1 font-medium">{staff.efficiency}%</span>
            </div>
            <div>
              <span>Avg Time:</span>
              <span className="ml-1 font-medium">{staff.avgTime}</span>
            </div>
            <div>
              <span>Completed:</span>
              <span className="ml-1 font-medium">{staff.completedToday}</span>
            </div>
            <div>
              <span>Zones:</span>
              <span className="ml-1 font-medium">{staff.preferredZones.length}</span>
            </div>
          </div>

          {/* Specialties */}
          <div className="mt-2">
            <div className="flex flex-wrap gap-1">
              {staff.specialties.slice(0, 2).map((specialty: string, index: number) => (
                <Badge key={index} variant="outline" className="text-xs px-1 py-0">
                  {specialty}
                </Badge>
              ))}
              {staff.specialties.length > 2 && (
                <Badge variant="outline" className="text-xs px-1 py-0">
                  +{staff.specialties.length - 2}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
