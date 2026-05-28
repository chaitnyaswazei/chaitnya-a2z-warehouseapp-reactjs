import { useState, useEffect } from 'react';
import {
  LifeBuoy,
  Plus,
  Search,
  Eye,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { UserRole } from "../../App";
import { UnifiedFormDialog } from "../ui/unified-form-dialog";
import { toast } from "sonner";
import { TicketDetailPage } from "./TicketDetailPage";
import { AsyncDataContainer } from "../ui/async-data-container";

interface Ticket {
  id: string;
  ticket: string;
  subject: string;
  merchant: string;
  status: "open" | "inprogress" | "resolved";
  priority: "low" | "medium" | "high";
  dateCreated: string;
  assignedTo: string;
}

interface GetHelpPageProps {
  currentRole: UserRole;
}

const mockTickets: Ticket[] = [
  {
    id: "1",
    ticket: "#T-2025-001",
    subject: "Merchant Application Form Not Submitting",
    merchant: "Joe's Coffee Shop",
    status: "open",
    priority: "high",
    dateCreated: "01/28/2025",
    assignedTo: "Technical Support"
  },
  {
    id: "2",
    ticket: "#T-2025-002",
    subject: "Payment Gateway Integration Issue",
    merchant: "Urban Bistro",
    status: "inprogress",
    priority: "high",
    dateCreated: "01/27/2025",
    assignedTo: "Development Team"
  },
  {
    id: "3",
    ticket: "#T-2025-003",
    subject: "Unable to Access Dashboard",
    merchant: "Tech Corner Store",
    status: "resolved",
    priority: "medium",
    dateCreated: "01/26/2025",
    assignedTo: "Technical Support"
  },
  {
    id: "4",
    ticket: "#T-2025-004",
    subject: "Order Processing Delay",
    merchant: "Fashion Boutique",
    status: "open",
    priority: "high",
    dateCreated: "01/25/2025",
    assignedTo: "Operations Team"
  },
  {
    id: "5",
    ticket: "#T-2025-005",
    subject: "Inventory Sync Problem",
    merchant: "Electronics Hub",
    status: "inprogress",
    priority: "medium",
    dateCreated: "01/24/2025",
    assignedTo: "Technical Support"
  },
  {
    id: "6",
    ticket: "#T-2025-006",
    subject: "Report Generation Error",
    merchant: "Home Decor Plus",
    status: "resolved",
    priority: "low",
    dateCreated: "01/23/2025",
    assignedTo: "Development Team"
  },
  {
    id: "7",
    ticket: "#T-2025-007",
    subject: "Email Notification Not Working",
    merchant: "Pet Supplies Co",
    status: "open",
    priority: "medium",
    dateCreated: "01/22/2025",
    assignedTo: "Technical Support"
  },
  {
    id: "8",
    ticket: "#T-2025-008",
    subject: "Mobile App Login Issue",
    merchant: "Book Haven",
    status: "inprogress",
    priority: "high",
    dateCreated: "01/21/2025",
    assignedTo: "Development Team"
  },
  {
    id: "9",
    ticket: "#T-2025-009",
    subject: "Shipping Label Printing Error",
    merchant: "Sports Gear Store",
    status: "resolved",
    priority: "medium",
    dateCreated: "01/20/2025",
    assignedTo: "Operations Team"
  },
  {
    id: "10",
    ticket: "#T-2025-010",
    subject: "Customer Data Export Issue",
    merchant: "Organic Market",
    status: "open",
    priority: "low",
    dateCreated: "01/19/2025",
    assignedTo: "Technical Support"
  },
  {
    id: "11",
    ticket: "#T-2025-011",
    subject: "API Rate Limit Exceeded",
    merchant: "Digital Store",
    status: "inprogress",
    priority: "high",
    dateCreated: "01/18/2025",
    assignedTo: "Development Team"
  },
  {
    id: "12",
    ticket: "#T-2025-012",
    subject: "Invoice Template Not Loading",
    merchant: "Craft Supplies",
    status: "resolved",
    priority: "low",
    dateCreated: "01/17/2025",
    assignedTo: "Technical Support"
  }
];

export function GetHelpPage({ currentRole }: GetHelpPageProps) {
  const [pageIsLoading, setPageIsLoading] = useState(false);
  const [pageError, setPageError] = useState<Error | null>(null);

  const [tickets] = useState<Ticket[]>(mockTickets);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [orderBy, setOrderBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [isCreateTicketDialogOpen, setIsCreateTicketDialogOpen] = useState(false);
  const [relatedToValue, setRelatedToValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  // Reset filters and state when role changes
  useEffect(() => {
    setSearchTerm("");
    setStatusFilter("all");
    setPriorityFilter("all");
    setCurrentPage(1);
    setSelectedTicket(null);
  }, [currentRole]);
  const itemsPerPage = 10;

  // Filter and sort tickets
  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch =
      ticket.ticket.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.merchant.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || ticket.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  }).sort((a, b) => {
    if (orderBy === "newest") {
      return new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime();
    } else {
      return new Date(a.dateCreated).getTime() - new Date(b.dateCreated).getTime();
    }
  });

  // Pagination
  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTickets = filteredTickets.slice(startIndex, endIndex);

  // Create Ticket Form Configuration
  const getCreateTicketFormSections = () => {
    const entityLabel = relatedToValue === "lead"
      ? "Select Lead"
      : relatedToValue === "merchant"
      ? "Select Merchant"
      : "Select Entity";

    const entityOptions = relatedToValue === "lead"
      ? [
          { value: "lead1", label: "John Smith - Tech Startup" },
          { value: "lead2", label: "Sarah Johnson - Retail Business" },
          { value: "lead3", label: "Michael Brown - E-commerce" },
          { value: "lead4", label: "Emily Davis - Restaurant Chain" },
          { value: "lead5", label: "David Wilson - Logistics Company" }
        ]
      : relatedToValue === "merchant"
      ? [
          { value: "merchant1", label: "Joe's Coffee Shop" },
          { value: "merchant2", label: "Urban Bistro" },
          { value: "merchant3", label: "Tech Corner Store" },
          { value: "merchant4", label: "Fashion Boutique" },
          { value: "merchant5", label: "Electronics Hub" }
        ]
      : [];

    return [
      {
        id: "ticket-details",
        fields: [
          {
            id: "subject",
            label: "Subject",
            type: "text" as const,
            placeholder: "Brief description of your issue",
            required: true,
            width: "half" as const
          },
          {
            id: "category",
            label: "Category",
            type: "select" as const,
            placeholder: "Select category",
            required: true,
            width: "half" as const,
            options: [
              { value: "technical-issue", label: "Technical Issue" },
              { value: "feature-functionality", label: "Feature/Functionality" },
              { value: "account-access", label: "Account/Access" },
              { value: "integration", label: "Integration" },
              { value: "performance", label: "Performance" },
              { value: "training-documentation", label: "Training/Documentation" },
              { value: "billing-subscription", label: "Billing/Subscription" },
              { value: "other", label: "Other" }
            ]
          },
          {
            id: "relatedTo",
            label: "Related To",
            type: "select" as const,
            placeholder: "Select related to",
            required: false,
            width: "half" as const,
            options: [
              { value: "lead", label: "Lead" },
              { value: "merchant", label: "Merchant" }
            ],
            onChange: (value: any) => setRelatedToValue(String(value))
          },
          {
            id: "selectEntity",
            label: entityLabel,
            type: "select" as const,
            placeholder: relatedToValue ? `Select ${relatedToValue}` : "Select related to first",
            required: false,
            width: "half" as const,
            disabled: !relatedToValue,
            options: entityOptions
          },
          {
            id: "priority",
            label: "Priority",
            type: "select" as const,
            placeholder: "Select priority",
            required: false,
            width: "half" as const,
            options: [
              { value: "high", label: "High" },
              { value: "medium", label: "Medium" },
              { value: "low", label: "Low" }
            ]
          },
          {
            id: "assignedTo",
            label: "Assigned To",
            type: "select" as const,
            placeholder: "Select team",
            required: false,
            width: "half" as const,
            defaultValue: "auto-assign",
            options: [
              { value: "auto-assign", label: "Auto Assign (Recommended)" },
              { value: "tech-support", label: "Tech Support Team (Technical)" },
              { value: "billing-support", label: "Billing Support (Finance)" },
              { value: "training-team", label: "Training Team (Training)" },
              { value: "integration-team", label: "Integration Team (Technical)" },
              { value: "customer-success", label: "Customer Success Team (Support)" },
              { value: "sales-support", label: "Sales Support Team (Sales)" }
            ]
          },
          {
            id: "description",
            label: "Description",
            type: "textarea" as const,
            placeholder: "Provide detailed information about your issue...",
            required: true
          },
          {
            id: "attachments",
            label: "Attachments",
            type: "file" as const,
            required: true,
            accept: ".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.gif,.txt,.csv",
            multiple: true
          }
        ]
      }
    ];
  };

  const handleCreateTicketSubmit = async (formData: Record<string, any>) => {
    try {
      setIsLoading(true);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast.success("Ticket Created", {
        description: `Ticket #T-2025-${String(tickets.length + 1).padStart(3, '0')} has been successfully created`
      });

      setIsCreateTicketDialogOpen(false);
      setRelatedToValue("");
      setIsLoading(false);
    } catch (error) {
      toast.error("Error", {
        description: "Failed to create ticket. Please try again."
      });
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return <Badge className="bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300">Open</Badge>;
      case "inprogress":
        return <Badge className="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300">In Progress</Badge>;
      case "resolved":
        return <Badge className="bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300">Resolved</Badge>;
      default:
        return <Badge className="bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300">High</Badge>;
      case "medium":
        return <Badge className="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300">Medium</Badge>;
      case "low":
        return <Badge className="bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300">Low</Badge>;
      default:
        return <Badge className="bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300">{priority}</Badge>;
    }
  };

  const handleViewTicket = (ticketId: string) => {
    const ticket = tickets.find(t => t.id === ticketId);
    if (ticket) {
      setSelectedTicket(ticket);
    }
  };

  const handleCreateTicket = () => {
    setRelatedToValue("");
    setIsCreateTicketDialogOpen(true);
  };

  const handleBackToList = () => {
    setSelectedTicket(null);
  };

  // Show ticket detail page if a ticket is selected
  if (selectedTicket) {
    return <TicketDetailPage ticket={selectedTicket} onBack={handleBackToList} />;
  }

  return (
    <AsyncDataContainer isLoading={pageIsLoading} error={pageError}>
    <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <LifeBuoy className="w-4 h-4 text-white" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
              Get Help
            </h1>
            <p className="text-sm text-muted-foreground font-medium leading-tight">
              Submit and track support tickets for technical assistance
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            onClick={handleCreateTicket}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 text-white font-medium"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Ticket
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-4 sm:space-y-6">
        {/* Tickets Table */}
        <Card className="border border-border/60 shadow-sm">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search tickets, subject, or merchant..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32 h-9">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="inprogress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-32 h-9">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
              <Select value={orderBy} onValueChange={setOrderBy}>
                <SelectTrigger className="w-32 h-9">
                  <SelectValue placeholder="Order by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="border rounded-lg overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted hover:bg-muted">
                  <TableHead className="text-base">Ticket</TableHead>
                  <TableHead className="text-base">Subject</TableHead>
                  <TableHead className="hidden md:table-cell text-base">Merchant</TableHead>
                  <TableHead className="text-base">Status</TableHead>
                  <TableHead className="text-base">Priority</TableHead>
                  <TableHead className="hidden lg:table-cell text-base">Date</TableHead>
                  <TableHead className="hidden xl:table-cell text-base">Assigned To</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedTickets.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="py-8 text-muted-foreground">
                      No tickets found
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedTickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                      <TableCell className="font-medium">
                        <span
                          className="text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                          onClick={() => handleViewTicket(ticket.id)}
                        >
                          {ticket.ticket}
                        </span>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{ticket.subject}</TableCell>
                      <TableCell className="hidden md:table-cell">{ticket.merchant}</TableCell>
                      <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                      <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                      <TableCell className="hidden lg:table-cell">{ticket.dateCreated}</TableCell>
                      <TableCell className="hidden xl:table-cell">{ticket.assignedTo}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {filteredTickets.length > 0 && (
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredTickets.length)} of {filteredTickets.length} tickets
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
                <div className="text-sm text-muted-foreground px-2">
                  Page {currentPage} of {totalPages}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="gap-1"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Create Ticket Dialog */}
      <UnifiedFormDialog
        open={isCreateTicketDialogOpen}
        onOpenChange={setIsCreateTicketDialogOpen}
        title="Create New Ticket"
        description="Submit a support ticket for technical assistance"
        sections={getCreateTicketFormSections()}
        onSubmit={handleCreateTicketSubmit}
        submitLabel="Create Ticket"
        hideCancelButton={true}
      />
    </div>
    </AsyncDataContainer>
  );
}
