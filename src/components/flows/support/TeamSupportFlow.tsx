import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Checkbox } from "../../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Switch } from "../../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import { 
  Users,
  ArrowLeft,
  MessageSquare,
  HelpCircle,
  BookOpen,
  Bell,
  Search,
  Filter,
  Plus,
  Send,
  Clock,
  User,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Star,
  ThumbsUp,
  Eye,
  MessageCircle,
  FileText,
  Download,
  RefreshCw,
  ArrowUp,
  Settings,
  Target,
  Award,
  TrendingUp,
  BarChart3,
  Activity,
  Calendar,
  Zap,
  Heart,
  Shield,
  Lightbulb,
  Wrench as Tool,
  Video,
  Phone,
  Mail,
  Share,
  Save,
  Edit,
  Trash2,
  Flag,
  Archive
} from "lucide-react";
import { UserRole } from "../../../App";

interface TeamSupportFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface SupportTicket {
  id: string;
  title: string;
  description: string;
  category: "hardware" | "software" | "training" | "process" | "emergency";
  priority: "low" | "medium" | "high";
  status: "open" | "in-progress" | "resolved" | "closed";
  createdBy: string;
  assignedTo?: string;
  createdAt: string;
  resolvedAt?: string;
  responses: number;
  upvotes: number;
  tags: string[];
  deviceId?: string;
  escalationLevel: number;
}

interface KnowledgeArticle {
  id: string;
  title: string;
  content: string;
  category: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  views: number;
  helpful: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedTime: number;
  tags: string[];
  attachments: string[];
  verified: boolean;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  availability: "available" | "busy" | "away" | "offline";
  specialties: string[];
  rating: number;
  responseTime: number;
  helpfulCount: number;
  lastActive: string;
  location: string;
}

export function TeamSupportFlow({ onBack, onClose, currentRole }: TeamSupportFlowProps) {
  const [activeTab, setActiveTab] = useState("tickets");
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showCreateTicket, setShowCreateTicket] = useState(false);
  const [newTicket, setNewTicket] = useState({
    title: "",
    description: "",
    category: "",
    priority: "medium",
    deviceId: ""
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const supportTickets: SupportTicket[] = [
    {
      id: "TKT-001",
      title: "POS Terminal Won't Boot - Urgent Help Needed",
      description: "Terminal shows black screen after power on. Already tried basic troubleshooting steps. Merchant waiting.",
      category: "hardware",
      priority: "high",
      status: "open",
      createdBy: "Mike Chen",
      createdAt: "10 minutes ago",
      responses: 0,
      upvotes: 2,
      tags: ["pos-terminal", "boot-issue", "urgent"],
      deviceId: "DEV-001",
      escalationLevel: 1
    },
    {
      id: "TKT-002",
      title: "How to Configure Network Settings on New Scanners?",
      description: "Need step-by-step guide for setting up WiFi on Zebra DS2208 scanners. Documentation unclear.",
      category: "training",
      priority: "medium",
      status: "in-progress",
      createdBy: "Sarah Johnson",
      assignedTo: "John Smith",
      createdAt: "2 hours ago",
      responses: 3,
      upvotes: 5,
      tags: ["scanner", "network", "configuration", "zebra"],
      escalationLevel: 0
    },
    {
      id: "TKT-003",
      title: "Printer Paper Jam - Pattern Recognition",
      description: "Receipt printer keeps jamming in same spot. Noticed pattern with certain transaction types. Need expert advice.",
      category: "hardware",
      priority: "medium",
      status: "resolved",
      createdBy: "David Brown",
      assignedTo: "Lisa Wang",
      createdAt: "1 day ago",
      resolvedAt: "6 hours ago",
      responses: 8,
      upvotes: 12,
      tags: ["printer", "paper-jam", "epson", "troubleshooting"],
      escalationLevel: 0
    },
    {
      id: "TKT-004",
      title: "Best Practices for Device Maintenance Scheduling",
      description: "Looking for recommendations on optimal maintenance intervals for different device types.",
      category: "process",
      priority: "low",
      status: "open",
      createdBy: "Jennifer Adams",
      createdAt: "3 days ago",
      responses: 15,
      upvotes: 8,
      tags: ["maintenance", "scheduling", "best-practices"],
      escalationLevel: 0
    }
  ];

  const knowledgeArticles: KnowledgeArticle[] = [
    {
      id: "KB-001",
      title: "Complete POS Terminal Troubleshooting Guide",
      content: "Comprehensive step-by-step troubleshooting for common POS terminal issues...",
      category: "Hardware",
      author: "John Smith",
      createdAt: "1 week ago",
      updatedAt: "2 days ago",
      views: 234,
      helpful: 89,
      difficulty: "beginner",
      estimatedTime: 15,
      tags: ["pos-terminal", "troubleshooting", "hardware"],
      attachments: ["troubleshooting-checklist.pdf", "diagnostic-steps.mp4"],
      verified: true
    },
    {
      id: "KB-002",
      title: "Network Configuration for Barcode Scanners",
      content: "Step-by-step guide for setting up network connectivity on various scanner models...",
      category: "Configuration",
      author: "Lisa Wang",
      createdAt: "2 weeks ago",
      updatedAt: "1 week ago",
      views: 156,
      helpful: 67,
      difficulty: "intermediate",
      estimatedTime: 25,
      tags: ["scanner", "network", "wifi", "configuration"],
      attachments: ["network-setup-guide.pdf"],
      verified: true
    },
    {
      id: "KB-003",
      title: "Advanced Printer Maintenance Procedures",
      content: "Detailed maintenance procedures for thermal receipt printers...",
      category: "Maintenance",
      author: "Mike Chen",
      createdAt: "3 weeks ago",
      updatedAt: "1 week ago",
      views: 98,
      helpful: 45,
      difficulty: "advanced",
      estimatedTime: 45,
      tags: ["printer", "maintenance", "thermal", "cleaning"],
      attachments: ["maintenance-checklist.pdf", "cleaning-procedure.mp4"],
      verified: true
    }
  ];

  const teamMembers: TeamMember[] = [
    {
      id: "team-001",
      name: "John Smith",
      role: "Senior Technician",
      availability: "available",
      specialties: ["POS Terminals", "Network Setup", "Advanced Troubleshooting"],
      rating: 4.8,
      responseTime: 12,
      helpfulCount: 156,
      lastActive: "2 minutes ago",
      location: "Zone A"
    },
    {
      id: "team-002",
      name: "Lisa Wang",
      role: "Support Specialist",
      availability: "busy",
      specialties: ["Software", "Training", "Documentation"],
      rating: 4.7,
      responseTime: 18,
      helpfulCount: 203,
      lastActive: "5 minutes ago",
      location: "Zone D"
    },
    {
      id: "team-003",
      name: "Mike Chen",
      role: "Field Technician",
      availability: "available",
      specialties: ["Hardware Repair", "Installation", "Maintenance"],
      rating: 4.5,
      responseTime: 25,
      helpfulCount: 89,
      lastActive: "15 minutes ago",
      location: "Zone C"
    },
    {
      id: "team-004",
      name: "Sarah Johnson",
      role: "Hardware Specialist",
      availability: "away",
      specialties: ["Printers", "Payment Devices", "Diagnostics"],
      rating: 4.6,
      responseTime: 20,
      helpfulCount: 134,
      lastActive: "1 hour ago",
      location: "Zone B"
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "red";
      case "high": return "orange";
      case "medium": return "yellow";
      case "low": return "blue";
      default: return "gray";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "blue";
      case "in-progress": return "yellow";
      case "resolved": return "green";
      case "closed": return "gray";
      default: return "gray";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "hardware": return Tool;
      case "software": return Settings;
      case "training": return BookOpen;
      case "process": return Target;
      case "emergency": return AlertTriangle;
      default: return HelpCircle;
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "available": return "green";
      case "busy": return "yellow";
      case "away": return "orange";
      case "offline": return "red";
      default: return "gray";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "green";
      case "intermediate": return "yellow";
      case "advanced": return "red";
      default: return "gray";
    }
  };

  const filteredTickets = supportTickets.filter(ticket => {
    const matchesSearch = ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ticket.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || ticket.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const filteredArticles = knowledgeArticles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const submitTicket = () => {
    // Submit ticket logic here
    setShowCreateTicket(false);
    setNewTicket({
      title: "",
      description: "",
      category: "",
      priority: "medium",
      deviceId: ""
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="h-8 w-8 p-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Team Support Center</h1>
                <p className="text-sm text-muted-foreground">
                  Collaborate, learn, and get help from your team
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
              {supportTickets.filter(t => t.status === "open").length} open tickets
            </Badge>
            <Button 
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              onClick={() => setShowCreateTicket(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Ask for Help
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 border-b bg-card px-6">
            <TabsList className="grid w-full max-w-lg grid-cols-4 mx-0">
              <TabsTrigger value="tickets">Support</TabsTrigger>
              <TabsTrigger value="knowledge">Knowledge</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="tickets" className="h-full m-0">
              <div className="h-full flex flex-col">
                {/* Ticket Controls */}
                <div className="flex-shrink-0 border-b bg-card p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search tickets..."
                          className="pl-10 w-64"
                        />
                      </div>
                      <Select value={filterStatus} onValueChange={setFilterStatus}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="open">Open</SelectItem>
                          <SelectItem value="in-progress">In Progress</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                          <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                {/* Tickets List */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="p-6">
                      <AsyncDataContainer
                        isLoading={isLoading}
                        isEmpty={filteredTickets.length === 0}
                        error={error ? toAppError(error) : null}
                        skeletonType="list"
                        skeletonCount={3}
                        emptyState={{
                          icon: MessageSquare,
                          title: "No tickets found",
                          description: searchQuery || filterStatus !== "all" ? "Try adjusting your filters" : "No support tickets available",
                          variant: "default" as const,
                        }}
                      >
                        <div className="space-y-4">
                          {filteredTickets.map((ticket) => {
                        const CategoryIcon = getCategoryIcon(ticket.category);
                        const priorityColor = getPriorityColor(ticket.priority);
                        const statusColor = getStatusColor(ticket.status);
                        
                        return (
                          <Card key={ticket.id} className="border border-border/60 shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader className="pb-4">
                              <div className="flex items-start justify-between">
                                <div className="flex items-start gap-3">
                                  <div className={`w-10 h-10 bg-${priorityColor}-100 rounded-lg flex items-center justify-center mt-1`}>
                                    <CategoryIcon className={`w-5 h-5 text-${priorityColor}-600`} />
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                      <CardTitle className="text-lg">{ticket.title}</CardTitle>
                                      {ticket.escalationLevel > 0 && (
                                        <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">
                                          <ArrowUp className="w-3 h-3 mr-1" />
                                          Escalated
                                        </Badge>
                                      )}
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-3">{ticket.description}</p>
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                      <span>by {ticket.createdBy}</span>
                                      <span>{ticket.createdAt}</span>
                                      {ticket.deviceId && (
                                        <span className="text-blue-600">Device: {ticket.deviceId}</span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                  <Badge className={`bg-${priorityColor}-100 text-${priorityColor}-800`}>
                                    {ticket.priority} priority
                                  </Badge>
                                  <Badge className={`bg-${statusColor}-100 text-${statusColor}-800`}>
                                    {ticket.status}
                                  </Badge>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                  <div className="flex items-center gap-1">
                                    <MessageCircle className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm text-muted-foreground">{ticket.responses} responses</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <ThumbsUp className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm text-muted-foreground">{ticket.upvotes} helpful</span>
                                  </div>
                                  <div className="flex flex-wrap gap-1">
                                    {ticket.tags.slice(0, 3).map((tag, index) => (
                                      <Badge key={index} variant="outline" className="text-xs">
                                        {tag}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  {ticket.assignedTo && (
                                    <div className="text-sm text-muted-foreground mr-2">
                                      Assigned to {ticket.assignedTo}
                                    </div>
                                  )}
                                  <Button variant="outline" size="sm">
                                    <Eye className="w-4 h-4 mr-1" />
                                    View
                                  </Button>
                                  {(currentRole === "warehouse-manager" || currentRole === "super-admin") && (
                                    <Button size="sm" className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                                      <MessageCircle className="w-4 h-4 mr-1" />
                                      Respond
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                          );
                        })}
                        </div>
                      </AsyncDataContainer>
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="knowledge" className="h-full m-0">
              <div className="h-full flex flex-col">
                {/* Knowledge Controls */}
                <div className="flex-shrink-0 border-b bg-card p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search knowledge base..."
                        className="pl-10 w-64"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Filter
                      </Button>
                      {(currentRole === "warehouse-manager" || currentRole === "super-admin") && (
                        <Button size="sm" className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                          <Plus className="w-4 h-4 mr-2" />
                          Add Article
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Knowledge Articles */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="p-6">
                      <AsyncDataContainer
                        isLoading={isLoading}
                        isEmpty={filteredArticles.length === 0}
                        error={error ? toAppError(error) : null}
                        skeletonType="grid"
                        skeletonCount={6}
                        emptyState={{
                          icon: BookOpen,
                          title: "No articles found",
                          description: searchQuery ? "Try a different search term" : "No knowledge articles available",
                          variant: "default" as const,
                        }}
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                          {filteredArticles.map((article) => {
                        const difficultyColor = getDifficultyColor(article.difficulty);
                        
                        return (
                          <Card key={article.id} className="border border-border/60 shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader className="pb-2">
                              <div className="flex items-start justify-between">
                                <div className="flex items-center gap-2">
                                  <BookOpen className="w-5 h-5 text-blue-600" />
                                  {article.verified && (
                                    <Shield className="w-4 h-4 text-green-600" />
                                  )}
                                </div>
                                <Badge className={`bg-${difficultyColor}-100 text-${difficultyColor}-800 text-xs`}>
                                  {article.difficulty}
                                </Badge>
                              </div>
                              <CardTitle className="text-base leading-tight">{article.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <p className="text-sm text-muted-foreground line-clamp-3">{article.content}</p>
                              
                              <div className="flex items-center justify-between text-sm text-muted-foreground">
                                <span>by {article.author}</span>
                                <span>{article.estimatedTime}min read</span>
                              </div>
                              
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <Eye className="w-3 h-3" />
                                    <span>{article.views}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Heart className="w-3 h-3" />
                                    <span>{article.helpful}</span>
                                  </div>
                                </div>
                                <Button size="sm" variant="outline">
                                  <Eye className="w-4 h-4 mr-1" />
                                  Read
                                </Button>
                              </div>
                              
                              <div className="flex flex-wrap gap-1">
                                {article.tags.slice(0, 3).map((tag, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                                {article.tags.length > 3 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{article.tags.length - 3}
                                  </Badge>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                          );
                        })}
                        </div>
                      </AsyncDataContainer>
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="team" className="h-full m-0">
              <div className="h-full flex flex-col">
                {/* Team Controls */}
                <div className="flex-shrink-0 border-b bg-card p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="Search team members..."
                        className="pl-10 w-64"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Video className="w-4 h-4 mr-2" />
                        Start Meeting
                      </Button>
                      <Button variant="outline" size="sm">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Team Chat
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Team Members */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="p-6">
                      <AsyncDataContainer
                        isLoading={isLoading}
                        isEmpty={teamMembers.length === 0}
                        error={error ? toAppError(error) : null}
                        skeletonType="grid"
                        skeletonCount={6}
                        emptyState={{
                          icon: Users,
                          title: "No team members",
                          description: "No team members available",
                          variant: "default" as const,
                        }}
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                          {teamMembers.map((member) => {
                        const availabilityColor = getAvailabilityColor(member.availability);
                        
                        return (
                          <Card key={member.id} className="border border-border/60 shadow-sm">
                            <CardHeader className="pb-2">
                              <div className="flex items-center gap-3">
                                <div className="relative">
                                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                                    <User className="w-6 h-6 text-muted-foreground" />
                                  </div>
                                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 bg-${availabilityColor}-500 rounded-full border-2 border-white`}></div>
                                </div>
                                <div>
                                  <CardTitle className="text-base">{member.name}</CardTitle>
                                  <div className="text-sm text-muted-foreground">{member.role}</div>
                                  <div className="text-xs text-muted-foreground">{member.location}</div>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <div className="text-muted-foreground">Rating</div>
                                  <div className="flex items-center gap-1">
                                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                    <span className="font-medium">{member.rating}</span>
                                  </div>
                                </div>
                                <div>
                                  <div className="text-muted-foreground">Response</div>
                                  <div className="font-medium">{member.responseTime}min</div>
                                </div>
                              </div>
                              
                              <div>
                                <div className="text-sm text-muted-foreground mb-2">Specialties</div>
                                <div className="flex flex-wrap gap-1">
                                  {member.specialties.map((specialty, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {specialty}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              
                              <div className="flex items-center justify-between text-sm text-muted-foreground">
                                <span>{member.helpfulCount} helpful responses</span>
                                <span>{member.lastActive}</span>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" className="flex-1">
                                  <MessageCircle className="w-4 h-4 mr-1" />
                                  Message
                                </Button>
                                <Button size="sm" className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                                  <HelpCircle className="w-4 h-4 mr-1" />
                                  Ask Help
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                          );
                        })}
                        </div>
                      </AsyncDataContainer>
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  {/* Support Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-6 text-center">
                        <div className="text-2xl font-bold text-blue-600 mb-2">24</div>
                        <div className="text-sm text-muted-foreground">Active Tickets</div>
                      </CardContent>
                    </Card>
                    
                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-6 text-center">
                        <div className="text-2xl font-bold text-green-600 mb-2">18m</div>
                        <div className="text-sm text-muted-foreground">Avg Response Time</div>
                      </CardContent>
                    </Card>
                    
                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-6 text-center">
                        <div className="text-2xl font-bold text-purple-600 mb-2">94%</div>
                        <div className="text-sm text-muted-foreground">Resolution Rate</div>
                      </CardContent>
                    </Card>
                    
                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-6 text-center">
                        <div className="text-2xl font-bold text-orange-600 mb-2">4.6</div>
                        <div className="text-sm text-muted-foreground">Satisfaction Score</div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Team Performance */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Team Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {teamMembers.map((member) => (
                          <div key={member.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                                <User className="w-4 h-4 text-muted-foreground" />
                              </div>
                              <div>
                                <div className="font-medium text-foreground">{member.name}</div>
                                <div className="text-sm text-muted-foreground">{member.role}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-6 text-sm">
                              <div className="text-center">
                                <div className="font-medium">{member.helpfulCount}</div>
                                <div className="text-muted-foreground">Helpful</div>
                              </div>
                              <div className="text-center">
                                <div className="font-medium">{member.responseTime}m</div>
                                <div className="text-muted-foreground">Response</div>
                              </div>
                              <div className="text-center">
                                <div className="font-medium flex items-center gap-1">
                                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                  {member.rating}
                                </div>
                                <div className="text-muted-foreground">Rating</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Knowledge Base Stats */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Knowledge Base Usage
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-foreground mb-1">
                            {knowledgeArticles.length}
                          </div>
                          <div className="text-sm text-muted-foreground">Total Articles</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-foreground mb-1">
                            {knowledgeArticles.reduce((sum, article) => sum + article.views, 0)}
                          </div>
                          <div className="text-sm text-muted-foreground">Total Views</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-foreground mb-1">
                            {Math.round(knowledgeArticles.reduce((sum, article) => sum + article.helpful, 0) / knowledgeArticles.length)}
                          </div>
                          <div className="text-sm text-muted-foreground">Avg Helpful Score</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Create Ticket Modal */}
      {showCreateTicket && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card rounded-lg shadow-xl w-full max-w-md m-4">
            <div className="p-6">
              <h3 className="text-lg font-medium text-foreground mb-4">Request Team Support</h3>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={newTicket.title}
                    onChange={(e) => setNewTicket(prev => ({...prev, title: e.target.value}))}
                    placeholder="Brief description of your issue"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={newTicket.category} onValueChange={(value) => setNewTicket(prev => ({...prev, category: value}))}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hardware">Hardware Issue</SelectItem>
                      <SelectItem value="software">Software Problem</SelectItem>
                      <SelectItem value="training">Training/How-to</SelectItem>
                      <SelectItem value="process">Process Question</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={newTicket.priority} onValueChange={(value) => setNewTicket(prev => ({...prev, priority: value}))}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newTicket.description}
                    onChange={(e) => setNewTicket(prev => ({...prev, description: e.target.value}))}
                    placeholder="Detailed description of the issue..."
                    className="mt-1"
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="deviceId">Related Device (Optional)</Label>
                  <Input
                    id="deviceId"
                    value={newTicket.deviceId}
                    onChange={(e) => setNewTicket(prev => ({...prev, deviceId: e.target.value}))}
                    placeholder="Device ID or name"
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setShowCreateTicket(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                  onClick={submitTicket}
                  disabled={!newTicket.title || !newTicket.description || !newTicket.category}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex-shrink-0 border-t bg-card p-4">
        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button 
            className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            onClick={onClose}
          >
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
