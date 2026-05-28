import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Phone, 
  Mail, 

  FileText, 
  Search, 
  HelpCircle,
  Send,
  Clock,
  CheckCircle,
  AlertCircle,
  Book,
  Video,
  Download,
  ExternalLink,
  User,
  Headphones,
  Copy
} from "lucide-react";
import { UserRole } from "../../../App";
import { toast } from "sonner";
import { toAppError } from "../../../types/error";

interface SupportFlowProps {
  open: boolean;
  onClose: () => void;
  currentRole: UserRole;
}

export function SupportFlow({ open, onClose, currentRole }: SupportFlowProps) {
  const [activeTab, setActiveTab] = useState("contact");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [ticketForm, setTicketForm] = useState({
    subject: "",
    category: "",
    priority: "medium",
    description: "",
    email: ""
  });
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  interface TicketComment {
    id: number;
    author: string;
    timestamp: string;
    message: string;
  }

  interface SupportTicket {
    id: string;
    subject: string;
    status: string;
    priority: string;
    category: string;
    createdAt: string;
    updatedAt: string;
    description: string;
    fullDescription: string;
    assignedTo: string;
    lastResponse: string;
    responseTime: string;
    resolution: string | null;
    attachments: string[];
    comments: TicketComment[];
  }

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [showTicketDetail, setShowTicketDetail] = useState(false);

  // Mock support data
  const supportTickets = [
    {
      id: "TICK-001",
      subject: "Order validation workflow not working",
      status: "in-progress",
      priority: "high",
      category: "Order Management",
      createdAt: "2024-01-15T10:30:00Z",
      updatedAt: "2024-01-15T14:20:00Z",
      description: "The order validation step is freezing when trying to process orders",
      fullDescription: "We've been experiencing intermittent freezing during the order validation process, specifically when processing orders ORD-2024-156 through ORD-2024-162. The issue occurs after the initial validation checks pass but before the final approval step. This has caused a backlog of 8 orders that need manual intervention.",
      assignedTo: "Technical Support Team",
      lastResponse: "2024-01-15T14:20:00Z",
      responseTime: "4 hours",
      resolution: null,
      attachments: ["system_logs_20240115.txt", "error_screenshot.png"],
      comments: [
        {
          id: 1,
          author: "Support Agent Sarah",
          timestamp: "2024-01-15T12:30:00Z",
          message: "Thank you for reporting this issue. We've escalated this to our technical team and are investigating the validation process."
        },
        {
          id: 2,
          author: "Tech Lead Mike",
          timestamp: "2024-01-15T14:20:00Z",
          message: "We've identified a potential memory leak in the validation service. Deploying a fix now and will monitor the next batch of orders."
        }
      ]
    },
    {
      id: "TICK-002", 
      subject: "Inventory count discrepancy",
      status: "resolved",
      priority: "medium",
      category: "Inventory",
      createdAt: "2024-01-14T16:45:00Z",
      updatedAt: "2024-01-15T09:15:00Z",
      description: "Physical count doesn't match system inventory for warehouse zone A-1",
      fullDescription: "During our weekly inventory audit, we discovered a discrepancy of 12 units for item SKU-2024-789 in warehouse zone A-1. The system shows 45 units, but physical count reveals only 33 units. This affects our inventory accuracy metrics and may impact order fulfillment.",
      assignedTo: "Inventory Management Team",
      lastResponse: "2024-01-15T09:15:00Z", 
      responseTime: "16 hours",
      resolution: "Discrepancy resolved. Missing units were found in zone B-2 due to incorrect putaway. System updated and process improved.",
      attachments: ["inventory_audit_A1.xlsx", "putaway_log_20240114.pdf"],
      comments: [
        {
          id: 1,
          author: "Inventory Specialist John",
          timestamp: "2024-01-14T18:00:00Z",
          message: "We're conducting a detailed search of adjacent zones and reviewing recent putaway activities."
        },
        {
          id: 2,
          author: "Warehouse Supervisor Lisa",
          timestamp: "2024-01-15T09:15:00Z",
          message: "Issue resolved. Items were incorrectly placed in zone B-2. We've updated our putaway training and added additional verification steps."
        }
      ]
    }
  ];

  const faqItems = [
    {
      id: "FAQ-001",
      question: "How do I reset my password?",
      answer: "Go to Settings > Account > Security and click 'Change Password'. Enter your current password and new password twice.",
      category: "Account",
      helpful: 45,
      tags: ["password", "account", "security"]
    },
    {
      id: "FAQ-002",
      question: "Why is my order stuck in validation?",
      answer: "Orders can get stuck due to inventory shortages, missing merchant information, or payment issues. Check the order details for validation errors.",
      category: "Order Management", 
      helpful: 32,
      tags: ["order", "validation", "workflow"]
    },
    {
      id: "FAQ-003",
      question: "How do I assign tasks to team members?",
      answer: "Go to Order Management > Task Assignment. Select orders, choose team member, and click 'Assign Tasks'.",
      category: "Task Management",
      helpful: 28,
      tags: ["tasks", "assignment", "team"]
    },
    {
      id: "FAQ-004",
      question: "How do I generate performance reports?", 
      answer: "Navigate to Reports & Analytics > Performance Reports. Select your date range, choose metrics, and click 'Generate Report'.",
      category: "Reports",
      helpful: 22,
      tags: ["reports", "analytics", "performance"]
    },
    {
      id: "FAQ-005",
      question: "What do I do if the scanner isn't working?",
      answer: "Check if scanner is connected and charged. Try scanning device setup QR code in Settings > Devices. Contact IT support if issue persists.",
      category: "Hardware",
      helpful: 19,
      tags: ["scanner", "hardware", "troubleshooting"]
    }
  ];

  const supportCategories = [
    "Order Management",
    "Inventory", 
    "Reports & Analytics",
    "Team Management",
    "Hardware & Devices",
    "Account & Security",
    "System Issues",
    "Other"
  ];

  const filteredFAQs = faqItems.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSubmitTicket = async () => {
    if (!ticketForm.subject || !ticketForm.description || !ticketForm.category) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success("Support ticket created successfully", {
        description: `Ticket ID: TICK-${Date.now().toString().slice(-3)} has been created and assigned to our support team.`
      });
      
      setTicketForm({
        subject: "",
        category: "",
        priority: "medium", 
        description: "",
        email: ""
      });
      
      setActiveTab("tickets");
    } catch (error) {
      toast.error("Failed to create support ticket", {
        description: "Please try again or contact support directly."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickContact = (method: string) => {
    switch (method) {
      case "phone":
        toast.info("Calling Support", {
          description: "Redirecting to phone: +1 (555) 123-4567"
        });
        break;
      case "email":
        toast.info("Opening Email", {
          description: "Opening email client to: support@a2zpos.com"
        });
        break;

    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "in-progress": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "resolved": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "closed": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low": return "bg-muted text-foreground";
      case "medium": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "urgent": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const handleViewTicket = (ticket: SupportTicket) => {
    setSelectedTicket(ticket);
    setShowTicketDetail(true);
  };

  const handleBackToTickets = () => {
    setShowTicketDetail(false);
    setSelectedTicket(null);
  };

  const renderTicketDetail = () => {
    if (!selectedTicket) return null;

    return (
      <div className="space-y-6">
        {/* Back Button */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleBackToTickets}>
            ← Back to Tickets
          </Button>
        </div>

        {/* Ticket Header */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="flex items-center gap-2 mb-2">
                  <FileText className="w-5 h-5" />
                  {selectedTicket.subject}
                </CardTitle>
                <div className="flex items-center gap-2 mb-3">
                  <Badge className={getStatusColor(selectedTicket.status)}>
                    {selectedTicket.status.replace('-', ' ')}
                  </Badge>
                  <Badge className={getPriorityColor(selectedTicket.priority)}>
                    {selectedTicket.priority}
                  </Badge>
                  <Badge variant="outline">{selectedTicket.category}</Badge>
                </div>
              </div>
              <div className="text-right text-sm text-muted-foreground">
                <p>Ticket ID: {selectedTicket.id}</p>
                <p>Created: {new Date(selectedTicket.createdAt).toLocaleString()}</p>
                <p>Updated: {new Date(selectedTicket.updatedAt).toLocaleString()}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="mb-2">Description</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {selectedTicket.fullDescription || selectedTicket.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm">Assigned To</label>
                <p className="text-sm">{selectedTicket.assignedTo}</p>
              </div>
              <div>
                <label className="text-sm">Response Time</label>
                <p className="text-sm">{selectedTicket.responseTime}</p>
              </div>
              <div>
                <label className="text-sm">Last Response</label>
                <p className="text-sm">{new Date(selectedTicket.lastResponse).toLocaleString()}</p>
              </div>
              <div>
                <label className="text-sm">Status</label>
                <p className="text-sm capitalize">{selectedTicket.status.replace('-', ' ')}</p>
              </div>
            </div>

            {selectedTicket.resolution && (
              <div className="p-3 bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                <h4 className="text-green-900 mb-1">Resolution</h4>
                <p className="text-sm text-green-800 dark:text-green-400">{selectedTicket.resolution}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Attachments */}
        {selectedTicket.attachments && selectedTicket.attachments.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Attachments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {selectedTicket.attachments.map((attachment: string, index: number) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-sm">{attachment}</span>
                    <Button variant="ghost" size="sm" onClick={() => {
                      toast.info("Downloading attachment", {
                        description: `Downloading ${attachment}...`
                      });
                    }}>
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Comments/Timeline */}
        {selectedTicket.comments && selectedTicket.comments.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Timeline & Comments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {selectedTicket.comments.map((comment: TicketComment) => (
                  <div key={comment.id} className="border-l-2 border-primary/20 pl-4">
                    <div className="flex items-center gap-2 mb-1">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{comment.author}</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(comment.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{comment.message}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}


      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Headphones className="w-5 h-5 text-primary" />
            Support Center
          </DialogTitle>
          <DialogDescription>
            Get help with your warehouse management system. Contact support, view your tickets, and browse FAQs.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="contact">Contact</TabsTrigger>
            <TabsTrigger value="tickets">My Tickets</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[600px] mt-4">
            <TabsContent value="contact" className="space-y-6">
              {/* Quick Contact Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleQuickContact("phone")}>
                  <CardContent className="p-4 text-center">
                    <Phone className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h3>Phone Support</h3>
                    <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                    <p className="text-xs text-muted-foreground mt-1">24/7 Available</p>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleQuickContact("email")}>
                  <CardContent className="p-4 text-center">
                    <Mail className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h3>Email Support</h3>
                    <p className="text-sm text-muted-foreground">support@a2zpos.com</p>
                    <p className="text-xs text-muted-foreground mt-1">Response in 2-4 hours</p>
                  </CardContent>
                </Card>
              </div>

              {/* Support Ticket Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Create Support Ticket</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Describe your issue and we'll get back to you as soon as possible
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm">Subject *</label>
                      <Input
                        placeholder="Brief description of your issue"
                        value={ticketForm.subject}
                        onChange={(e) => setTicketForm(prev => ({ ...prev, subject: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm">Category *</label>
                      <select
                        className="w-full p-2 border border-border rounded-md"
                        value={ticketForm.category}
                        onChange={(e) => setTicketForm(prev => ({ ...prev, category: e.target.value }))}
                      >
                        <option value="">Select category</option>
                        {supportCategories.map(category => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm">Priority</label>
                      <select
                        className="w-full p-2 border border-border rounded-md"
                        value={ticketForm.priority}
                        onChange={(e) => setTicketForm(prev => ({ ...prev, priority: e.target.value }))}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm">Email</label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={ticketForm.email}
                        onChange={(e) => setTicketForm(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm">Description *</label>
                    <Textarea
                      placeholder="Please provide detailed information about your issue..."
                      rows={4}
                      value={ticketForm.description}
                      onChange={(e) => setTicketForm(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>

                  <Button 
                    onClick={handleSubmitTicket} 
                    className="w-full bg-gradient-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Creating Ticket...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Create Support Ticket
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tickets" className="space-y-4">
              {!showTicketDetail ? (
                <>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg">My Support Tickets</h3>
                    <Badge variant="outline">{supportTickets.length} tickets</Badge>
                  </div>

                  <AsyncDataContainer
                    isLoading={isLoading}
                    isEmpty={supportTickets.length === 0}
                    error={null}
                    skeletonType="list"
                    skeletonCount={2}
                    emptyState={{
                      icon: HelpCircle,
                      title: "No tickets yet",
                      description: "You haven't created any support tickets",
                      variant: "default" as const,
                    }}
                  >
                    <div className="space-y-3">
                      {supportTickets.map((ticket) => (
                      <Card key={ticket.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4>{ticket.subject}</h4>
                                <Badge className={getStatusColor(ticket.status)}>
                                  {ticket.status.replace('-', ' ')}
                                </Badge>
                                <Badge className={getPriorityColor(ticket.priority)}>
                                  {ticket.priority}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">{ticket.description}</p>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span>ID: {ticket.id}</span>
                                <span>Category: {ticket.category}</span>
                                <span>Created: {new Date(ticket.createdAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => handleViewTicket(ticket)}>
                              <ExternalLink className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                      ))}
                    </div>
                  </AsyncDataContainer>
                </>
              ) : (
                renderTicketDetail()
              )}
            </TabsContent>

            <TabsContent value="faq" className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search frequently asked questions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Badge variant="outline">{filteredFAQs.length} questions</Badge>
              </div>

              <AsyncDataContainer
                isLoading={isLoading}
                isEmpty={filteredFAQs.length === 0}
                error={null}
                skeletonType="list"
                skeletonCount={3}
                emptyState={{
                  icon: HelpCircle,
                  title: "No FAQs found",
                  description: searchQuery ? "Try a different search term" : "No frequently asked questions available",
                  variant: "default" as const,
                }}
              >
                <div className="space-y-3">
                  {filteredFAQs.map((faq) => (
                  <Card key={faq.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h4>{faq.question}</h4>
                        <Badge variant="outline" className="ml-2">{faq.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{faq.answer}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {faq.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{faq.helpful} people found this helpful</span>
                          <Button variant="ghost" size="sm">👍 Helpful</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  ))}
                </div>
              </AsyncDataContainer>
            </TabsContent>


          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
