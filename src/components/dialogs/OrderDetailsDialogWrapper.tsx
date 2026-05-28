import React from 'react';
import { OrderDetailsDialog } from './OrderDetailsDialog';

interface ProcessStep {
  id: string;
  name: string;
  status: "pending" | "in-progress" | "completed" | "skipped" | "failed";
  assignedTo?: string;
  startTime?: string;
  endTime?: string;
  slaTime: number;
  required: boolean;
  order: number;
}

interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  details: string;
  level: "info" | "warning" | "error" | "system";
}

interface Order {
  id: string;
  merchantName: string;
  status: "pending" | "picking" | "packing" | "packed" | "handover" | "shipped" | "delivered" | "exception" | "cancelled" | "on-hold" | "returned";
  priority: "low" | "medium" | "high";
  assignedTo?: string;
  assignedStaff?: string;
  assignedManager?: string;
  warehouse: string;
  zone: string;
  itemCount: number;
  estimatedCompletion: string;
  slaStatus: "on-time" | "at-risk" | "overdue" | "violated";
  timeRemaining: string;
  location: string;
  deliveryPartner?: string;
  specialHandling?: string[];
  progress: number;
  createdAt: string;
  lastUpdated: string;
  exceptions?: string[];
  auditLog: AuditLogEntry[];
  processSteps: ProcessStep[];
  complianceFlags?: string[];
  value?: number;
  returnReason?: string;
  cancellationReason?: string;
}

interface OrderDetailsDialogWrapperProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
}

export function OrderDetailsDialogWrapper({ isOpen, onClose, order }: OrderDetailsDialogWrapperProps) {
  return (
    <OrderDetailsDialog 
      isOpen={isOpen} 
      onClose={onClose} 
      order={order}
    />
  );
}
