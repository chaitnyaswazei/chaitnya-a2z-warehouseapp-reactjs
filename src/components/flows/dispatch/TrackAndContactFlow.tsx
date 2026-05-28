import { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  User, 
  Truck, 
  Package, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Info,
  X,
  Send,
  Copy,
  Download,
  RefreshCw,
  Star,
  Navigation,
  Calendar,
  FileText,
  Camera,
  Paperclip,
  Search,
  Filter,
  Eye,
  Edit,
  Settings,
  Activity,
  Route,
  Shield,
  Zap
} from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "../../ui/avatar";
import { UserRole } from "../../../App";

interface ShipmentData {
  id: string;
  orderNumber: string;
  merchant: string;
  destination: string;
  status: string;
  priority: string;
  driver: string;
  driverPhone: string;
  driverEmail: string;
  vehicle: string;
  packages: number;
  estimatedDelivery: string;
  distance: string;
  route: string;
  trackingNumber: string;
  merchantName: string;
  merchantPhone: string;
  merchantEmail: string;
  dispatchTime: string;
  notes: string;
}

interface MessageTemplate {
  id: string;
  title: string;
  description: string;
  template: string;
}

interface TrackAndContactFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  shipmentData?: ShipmentData;
}

export function TrackAndContactFlow({ onBack, onClose, currentRole, shipmentData }: TrackAndContactFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [activeTab, setActiveTab] = useState("tracking");
  const [contactMethod, setContactMethod] = useState("");
  const [messageText, setMessageText] = useState("");
  const [contactReason, setContactReason] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Default shipment data if none provided
  const shipment = shipmentData || {
    id: "SHIP-2024-001",
    orderNumber: "ORD-789456",
    merchant: "TechCorp Solutions",
    destination: "123 Business Ave, San Francisco, CA 94105",
    status: "in-transit",
    priority: "high",
    driver: "Mike Rodriguez",
    driverPhone: "+1 (555) 123-4567",
    driverEmail: "mike.rodriguez@a2zpos.com",
    vehicle: "VAN-004",
    packages: 3,
    estimatedDelivery: "Today 3:30 PM",
    distance: "12.5 km",
    route: "Route A",
    trackingNumber: "TRK789456123",
    merchantName: "Sarah Johnson",
    merchantPhone: "+1 (555) 987-6543",
    merchantEmail: "sarah.johnson@techcorp.com",
    dispatchTime: "10:30 AM",
    notes: "Handle with care - contains sensitive equipment"
  };

  const trackingHistory = [
    {
      id: 1,
      status: "Package Created",
      timestamp: "2024-01-15 08:00:00",
      location: "A2Z POS Warehouse",
      description: "Package prepared and labeled for delivery",
      icon: Package,
      completed: true
    },
    {
      id: 2,
      status: "Loaded for Delivery",
      timestamp: "2024-01-15 10:30:00",
      location: "A2Z POS Distribution Center",
      description: "Package loaded onto delivery vehicle VAN-004",
      icon: Truck,
      completed: true
    },
    {
      id: 3,
      status: "Out for Delivery",
      timestamp: "2024-01-15 11:15:00",
      location: "En route to destination",
      description: "Package is currently being delivered by Mike Rodriguez",
      icon: Route,
      completed: true
    },
    {
      id: 4,
      status: "Delivery Attempted",
      timestamp: "2024-01-15 14:30:00",
      location: "123 Business Ave, San Francisco",
      description: "First delivery attempt - merchant not available",
      icon: AlertTriangle,
      completed: true
    },
    {
      id: 5,
      status: "Delivery Scheduled",
      timestamp: "Expected: 2024-01-15 15:30:00",
      location: "123 Business Ave, San Francisco",
      description: "Second delivery attempt scheduled for 3:30 PM",
      icon: Calendar,
      completed: false
    }
  ];

  const communicationHistory = [
    {
      id: 1,
      type: "call",
      direction: "outbound",
      contact: "Mike Rodriguez (Driver)",
      timestamp: "14:35:00",
      duration: "2m 15s",
      notes: "Discussed delivery rescheduling due to merchant unavailability",
      status: "completed"
    },
    {
      id: 2,
      type: "sms",
      direction: "outbound",
      contact: "Sarah Johnson (Merchant)",
      timestamp: "14:40:00",
      message: "Hi Sarah, we attempted delivery but you weren't available. We've rescheduled for 3:30 PM today. Please confirm if this works for you.",
      status: "delivered"
    },
    {
      id: 3,
      type: "sms",
      direction: "inbound",
      contact: "Sarah Johnson (Merchant)",
      timestamp: "14:45:00",
      message: "Thank you! 3:30 PM works perfectly. I'll be available.",
      status: "received"
    },
    {
      id: 4,
      type: "email",
      direction: "outbound",
      contact: "Sarah Johnson (Merchant)",
      timestamp: "14:50:00",
      subject: "Delivery Update - Order #ORD-789456",
      status: "sent"
    }
  ];

  const contactOptions = [
    {
      id: "driver",
      title: "Contact Driver",
      description: "Speak directly with Mike Rodriguez",
      icon: User,
      phone: shipment.driverPhone,
      email: shipment.driverEmail,
      available: true,
      lastSeen: "2 minutes ago"
    },
    {
      id: "merchant",
      title: "Contact Merchant",
      description: "Reach out to Sarah Johnson",
      icon: User,
      phone: shipment.merchantPhone,
      email: shipment.merchantEmail,
      available: true,
      lastSeen: "5 minutes ago"
    },
    {
      id: "dispatch",
      title: "Contact Dispatch",
      description: "Speak with dispatch coordinator",
      icon: Activity,
      phone: "+1 (555) 200-0001",
      email: "dispatch@a2zpos.com",
      available: true,
      lastSeen: "Active"
    },
    {
      id: "support",
      title: "Technical Support",
      description: "Get help from technical team",
      icon: Shield,
      phone: "+1 (555) 200-0002",
      email: "support@a2zpos.com",
      available: true,
      lastSeen: "Active"
    }
  ];

  const issueTemplates = [
    {
      id: "delay",
      title: "Delivery Delay",
      description: "Report or inquire about delivery delays",
      template: "Hi, I'm contacting you regarding shipment {shipmentId}. There appears to be a delay in the delivery. Could you please provide an update on the estimated delivery time?"
    },
    {
      id: "damage",
      title: "Package Damage",
      description: "Report damaged or tampered packages",
      template: "I need to report potential damage to shipment {shipmentId}. Please inspect the package and provide a damage assessment report."
    },
    {
      id: "location",
      title: "Location Update",
      description: "Request current location information",
      template: "Could you please provide the current location and status update for shipment {shipmentId}? The merchant is asking for an ETA."
    },
    {
      id: "merchant-issue",
      title: "Merchant Issue",
      description: "Report merchant-related delivery issues",
      template: "There's a merchant-related issue with shipment {shipmentId}. The merchant has requested special delivery instructions or has concerns about the delivery."
    },
    {
      id: "rescheduling",
      title: "Delivery Rescheduling",
      description: "Request delivery time changes",
      template: "I need to reschedule the delivery for shipment {shipmentId}. The merchant has requested a different delivery time due to availability constraints."
    }
  ];

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  const handleSendMessage = () => {
    if (!messageText.trim() || !contactMethod) return;
    
    // Simulate sending message
    setTimeout(() => {
      setMessageText("");
      setContactMethod("");
      setContactReason("");
      setCurrentStep(3);
    }, 1000);
  };

  const handleUseTemplate = (template: MessageTemplate) => {
    const filledTemplate = template.template.replace('{shipmentId}', shipment.id);
    setMessageText(filledTemplate);
    setContactReason(template.id);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in-transit": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "delivered": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "delayed": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "scheduled": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getCommunicationIcon = (type: string) => {
    switch (type) {
      case "call": return Phone;
      case "sms": return MessageSquare;
      case "email": return Mail;
      default: return MessageSquare;
    }
  };

  const getCommunicationColor = (direction: string) => {
    return direction === "inbound" ? "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800" : "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800";
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      {/* Shipment Overview */}
      <Card className="border border-border/60">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{shipment.id}</h3>
                <p className="text-sm text-muted-foreground">{shipment.orderNumber} • {shipment.merchant}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleRefresh}
                disabled={refreshing}
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Badge className={getStatusColor(shipment.status)}>
                {shipment.status.replace('-', ' ')}
              </Badge>
              <Badge className={getPriorityColor(shipment.priority)}>
                {shipment.priority.toUpperCase()}
              </Badge>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Merchant</span>
              <p className="font-medium">{shipment.merchantName}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Driver</span>
              <p className="font-medium">{shipment.driver}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Vehicle</span>
              <p className="font-medium">{shipment.vehicle}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Packages</span>
              <p className="font-medium">{shipment.packages} items</p>
            </div>
            <div>
              <span className="text-muted-foreground">ETA</span>
              <p className="font-medium">{shipment.estimatedDelivery}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Distance</span>
              <p className="font-medium">{shipment.distance}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tracking" className="flex items-center gap-2">
            <MapPin className="w-3 h-3" />
            Live Tracking
          </TabsTrigger>
          <TabsTrigger value="contact" className="flex items-center gap-2">
            <Phone className="w-3 h-3" />
            Contact Options
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <MessageSquare className="w-3 h-3" />
            Communication
          </TabsTrigger>
        </TabsList>

        <div className="mt-6">
          <TabsContent value="tracking" className="mt-0">
            <div className="space-y-6">
              {/* Real-time Location */}
              <Card className="border border-border/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Navigation className="w-4 h-4" />
                    Real-time Location
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center text-muted-foreground">
                      <MapPin className="w-12 h-12 mx-auto mb-2" />
                      <p>Interactive map would be displayed here</p>
                      <p className="text-sm">Current location: En route to destination</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                      <div className="font-semibold text-lg text-blue-600">12.5 km</div>
                      <div className="text-muted-foreground">Distance Remaining</div>
                    </div>
                    <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                      <div className="font-semibold text-lg text-green-600">15 min</div>
                      <div className="text-muted-foreground">Estimated Time</div>
                    </div>
                    <div className="text-center p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                      <div className="font-semibold text-lg text-purple-600">45 mph</div>
                      <div className="text-muted-foreground">Current Speed</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tracking Timeline */}
              <Card className="border border-border/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Delivery Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {trackingHistory.map((event, index) => {
                      const Icon = event.icon;
                      return (
                        <div key={event.id} className="flex items-start gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            event.completed ? "bg-transparent dark:bg-green-950/30" : "bg-muted"
                          }`}>
                            <Icon className={`w-4 h-4 ${
                              event.completed ? "text-green-600" : "text-muted-foreground"
                            }`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className={`font-medium ${
                                event.completed ? "text-foreground" : "text-muted-foreground"
                              }`}>
                                {event.status}
                              </h4>
                              <span className="text-sm text-muted-foreground">{event.timestamp}</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                            <p className="text-xs text-muted-foreground mt-1">📍 {event.location}</p>
                          </div>
                          {index < trackingHistory.length - 1 && (
                            <div className={`w-px h-8 ml-4 ${
                              event.completed ? "bg-green-200" : "bg-gray-200"
                            }`} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="contact" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contactOptions.map((contact) => {
                const Icon = contact.icon;
                return (
                  <Card 
                    key={contact.id} 
                    className="border border-border/60 cursor-pointer hover:border-indigo-300 transition-all"
                    onClick={() => {
                      setContactMethod(contact.id);
                      setCurrentStep(2);
                    }}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground">{contact.title}</h3>
                            <p className="text-sm text-muted-foreground">{contact.description}</p>
                          </div>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={contact.available ? "text-green-700 bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800" : "text-red-700 bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800"}
                        >
                          {contact.available ? "Available" : "Unavailable"}
                        </Badge>
                      </div>
                      <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Phone className="w-3 h-3" />
                          <span>{contact.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-3 h-3" />
                          <span>{contact.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Activity className="w-3 h-3" />
                          <span>Last seen: {contact.lastSeen}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-0">
            <Card className="border border-border/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Communication History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {communicationHistory.map((comm) => {
                    const Icon = getCommunicationIcon(comm.type);
                    return (
                      <div 
                        key={comm.id} 
                        className={`p-3 rounded-lg border ${getCommunicationColor(comm.direction)}`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Icon className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">{comm.contact}</span>
                                <Badge variant="outline" className="text-xs">
                                  {comm.type.toUpperCase()}
                                </Badge>
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs ${
                                    comm.direction === "inbound" ? "text-green-700 bg-transparent dark:bg-green-950/20" : "text-blue-700 bg-transparent dark:bg-blue-950/20"
                                  }`}
                                >
                                  {comm.direction === "inbound" ? "Received" : "Sent"}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground mt-1">{comm.timestamp}</p>
                            </div>
                          </div>
                        </div>
                        {comm.message && (
                          <p className="text-sm text-muted-foreground mt-2 pl-7">"{comm.message}"</p>
                        )}
                        {comm.subject && (
                          <p className="text-sm text-muted-foreground mt-2 pl-7">Subject: {comm.subject}</p>
                        )}
                        {comm.notes && (
                          <p className="text-xs text-muted-foreground mt-2 pl-7">Notes: {comm.notes}</p>
                        )}
                        {comm.duration && (
                          <p className="text-xs text-muted-foreground mt-1 pl-7">Duration: {comm.duration}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );

  const renderStep2 = () => {
    const selectedContact = contactOptions.find(c => c.id === contactMethod);
    if (!selectedContact) return null;

    return (
      <div className="space-y-6">
        {/* Contact Information */}
        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-full flex items-center justify-center">
                <selectedContact.icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{selectedContact.title}</h3>
                <p className="text-sm text-muted-foreground">{selectedContact.description}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    {selectedContact.phone}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    {selectedContact.email}
                  </span>
                </div>
              </div>
              <Badge className="text-green-700 bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
                Available
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Communication Method */}
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Choose Communication Method</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Button 
                variant="outline" 
                className="h-auto p-4 flex flex-col items-center gap-2"
                onClick={() => {
                  // Simulate phone call
                  window.open(`tel:${selectedContact.phone}`);
                }}
              >
                <Phone className="w-6 h-6" />
                <div className="text-center">
                  <div className="font-medium">Call</div>
                  <div className="text-xs text-muted-foreground">Instant connection</div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="h-auto p-4 flex flex-col items-center gap-2"
                onClick={() => {
                  // Focus on message input
                  document.getElementById('message-input')?.focus();
                }}
              >
                <MessageSquare className="w-6 h-6" />
                <div className="text-center">
                  <div className="font-medium">SMS</div>
                  <div className="text-xs text-muted-foreground">Quick message</div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="h-auto p-4 flex flex-col items-center gap-2"
                onClick={() => {
                  // Open email client
                  window.open(`mailto:${selectedContact.email}`);
                }}
              >
                <Mail className="w-6 h-6" />
                <div className="text-center">
                  <div className="font-medium">Email</div>
                  <div className="text-xs text-muted-foreground">Detailed message</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Message Templates */}
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Quick Message Templates</CardTitle>
            <CardDescription>Choose a template to get started quickly</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {issueTemplates.map((template) => (
                <Button
                  key={template.id}
                  variant="outline"
                  className="h-auto p-3 text-left justify-start"
                  onClick={() => handleUseTemplate(template)}
                >
                  <div>
                    <div className="font-medium text-sm">{template.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">{template.description}</div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Message Composition */}
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Compose Message</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="reason">Contact Reason</Label>
              <Select value={contactReason} onValueChange={setContactReason}>
                <SelectTrigger>
                  <SelectValue placeholder="Select reason for contact" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="delay">Delivery Delay</SelectItem>
                  <SelectItem value="damage">Package Damage</SelectItem>
                  <SelectItem value="location">Location Update</SelectItem>
                  <SelectItem value="merchant-issue">Merchant Issue</SelectItem>
                  <SelectItem value="rescheduling">Delivery Rescheduling</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="message-input">Message</Label>
              <Textarea
                id="message-input"
                placeholder="Type your message here..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                rows={4}
              />
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Paperclip className="w-4 h-4 mr-2" />
                Attach File
              </Button>
              <Button variant="outline" size="sm">
                <Camera className="w-4 h-4 mr-2" />
                Add Photo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderStep3 = () => (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Message Sent Successfully!</h2>
          <p className="text-sm text-muted-foreground">Your message has been delivered and logged</p>
        </div>
      </div>

      {/* Message Summary */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="text-base">Message Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Sent To</span>
              <p className="font-medium">{contactOptions.find(c => c.id === contactMethod)?.title}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Method</span>
              <p className="font-medium">SMS Message</p>
            </div>
            <div>
              <span className="text-muted-foreground">Reason</span>
              <p className="font-medium">{contactReason || 'General inquiry'}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Timestamp</span>
              <p className="font-medium">{new Date().toLocaleTimeString()}</p>
            </div>
          </div>
          
          {messageText && (
            <div className="mt-4 p-3 bg-muted rounded-lg">
              <p className="text-sm font-medium text-muted-foreground mb-1">Message Content:</p>
              <p className="text-sm text-foreground">"{messageText}"</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Next Actions */}
      <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20/50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-2">What's Next?</h4>
              <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
                <li>• You'll receive a notification when they respond</li>
                <li>• The conversation will be logged in communication history</li>
                <li>• Continue tracking the shipment for real-time updates</li>
                <li>• Set up automatic notifications for delivery status changes</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Button 
          variant="outline" 
          className="h-auto p-4 flex flex-col items-center gap-2"
          onClick={() => {
            setCurrentStep(1);
            setActiveTab("tracking");
          }}
        >
          <MapPin className="w-6 h-6" />
          <div className="text-center">
            <div className="font-medium">Continue Tracking</div>
            <div className="text-xs text-muted-foreground">Monitor delivery progress</div>
          </div>
        </Button>
        
        <Button 
          variant="outline" 
          className="h-auto p-4 flex flex-col items-center gap-2"
          onClick={() => {
            setCurrentStep(2);
            setContactMethod("");
            setMessageText("");
            setContactReason("");
          }}
        >
          <MessageSquare className="w-6 h-6" />
          <div className="text-center">
            <div className="font-medium">Send Another Message</div>
            <div className="text-xs text-muted-foreground">Contact someone else</div>
          </div>
        </Button>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">

          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            {currentStep === 1 ? <MapPin className="w-4 h-4 text-white" /> :
             currentStep === 2 ? <Phone className="w-4 h-4 text-white" /> :
             <CheckCircle className="w-4 h-4 text-white" />}
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">
              {currentStep === 1 ? "Track & Contact" :
               currentStep === 2 ? "Contact Options" :
               "Message Sent"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {currentStep === 1 ? `Tracking ${shipment.id}` :
               currentStep === 2 ? "Choose how to communicate" :
               "Communication successful"}
            </p>
          </div>
        </div>

      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto p-6">
          <AsyncDataContainer isLoading={isLoading}>
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          </AsyncDataContainer>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`w-2 h-2 rounded-full ${
                    step === currentStep
                      ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF]"
                      : step < currentStep
                      ? "bg-transparent dark:bg-green-950/200"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {currentStep === 1 ? "Track & Monitor" :
               currentStep === 2 ? "Contact & Communicate" :
               "Complete"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {currentStep > 1 && currentStep < 3 && (
              <Button
                variant="outline"
                onClick={() => setCurrentStep(currentStep - 1)}
              >
                Previous
              </Button>
            )}
            {currentStep === 2 && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={handleSendMessage}
                disabled={!messageText.trim() || !contactMethod}
              >
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            )}
            {currentStep === 3 && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={onClose}
              >
                Done
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
