import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { Alert, AlertDescription } from "../../ui/alert";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Phone, 
  MessageSquare, 
  Mail,
  User,
  Package,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Send,
  PhoneCall,
  MessageCircle,
  Bell,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Video,
  VideoOff,
  Users,
  Calendar,
  History,
  Star,
  ThumbsUp,
  ThumbsDown,
  Flag,
  Settings,
  Info,
  Zap,
  MapPin,
  Truck,
  Copy,
  Download,
  Search,
  Filter,
  MoreHorizontal,
  Paperclip,
  Image,
  FileText,
  Camera,
  Headphones
} from "lucide-react";
import { UserRole } from "../../../App";

interface ContactShipmentFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  shipmentId?: string;
  shipmentData?: {
    id: string;
    orderId: string;
    destination: string;
    driver: string;
    vehicle: string;
    status: string;
    departedAt: string | null;
    estimatedArrival: string;
    packages: number;
    priority: string;
    progress: number;
  };
}

interface Contact {
  id: string;
  name: string;
  role: 'driver' | 'merchant' | 'support';
  phone: string;
  email: string;
  avatar?: string;
  status: 'online' | 'offline' | 'busy';
  lastSeen?: string;
  location?: string;
}

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'location' | 'system';
  status: 'sent' | 'delivered' | 'read';
  attachments?: string[];
  priority?: 'low' | 'medium' | 'high';
}

interface CallLog {
  id: string;
  contactId: string;
  contactName: string;
  type: 'incoming' | 'outgoing' | 'missed';
  duration: number;
  timestamp: string;
  status: 'completed' | 'missed' | 'busy' | 'failed';
  recording?: string;
  notes?: string;
}

const mockContacts: Contact[] = [
  {
    id: "driver-1",
    name: "Mike Johnson",
    role: "driver",
    phone: "+1 (555) 123-4567",
    email: "mike.johnson@company.com",
    status: "online",
    location: "En route to delivery",
    lastSeen: "2024-01-15T11:45:00Z"
  },
  {
    id: "merchant-1",
    name: "John Smith",
    role: "merchant",
    phone: "+1 (555) 987-6543",
    email: "john.smith@example.com",
    status: "offline",
    lastSeen: "2024-01-15T10:30:00Z"
  },
  {
    id: "support-1",
    name: "Support Team",
    role: "support",
    phone: "+1 (555) 000-0000",
    email: "support@company.com",
    status: "online"
  }
];

const mockMessages: Message[] = [
  {
    id: "msg-1",
    senderId: "driver-1",
    senderName: "Mike Johnson",
    senderRole: "Driver",
    content: "Just departed from the warehouse. ETA is on schedule.",
    timestamp: "2024-01-15T08:35:00Z",
    type: "text",
    status: "read"
  },
  {
    id: "msg-2",
    senderId: "system",
    senderName: "System",
    senderRole: "System",
    content: "Vehicle VAN-101 has reached checkpoint Brooklyn Distribution Center",
    timestamp: "2024-01-15T10:30:00Z",
    type: "system",
    status: "read"
  },
  {
    id: "msg-3",
    senderId: "driver-1",
    senderName: "Mike Johnson",
    senderRole: "Driver",
    content: "Traffic is heavier than expected. Might be 15 minutes late.",
    timestamp: "2024-01-15T11:15:00Z",
    type: "text",
    status: "read",
    priority: "high"
  },
  {
    id: "msg-4",
    senderId: "merchant-1",
    senderName: "John Smith",
    senderRole: "Merchant",
    content: "Thanks for the update. I'll be available until 1 PM.",
    timestamp: "2024-01-15T11:20:00Z",
    type: "text",
    status: "read"
  }
];

const mockCallLogs: CallLog[] = [
  {
    id: "call-1",
    contactId: "driver-1",
    contactName: "Mike Johnson",
    type: "outgoing",
    duration: 125,
    timestamp: "2024-01-15T09:15:00Z",
    status: "completed",
    notes: "Confirmed departure time and route"
  },
  {
    id: "call-2",
    contactId: "merchant-1",
    contactName: "John Smith",
    type: "incoming",
    duration: 45,
    timestamp: "2024-01-15T10:45:00Z",
    status: "completed",
    notes: "Merchant inquiry about delivery time"
  },
  {
    id: "call-3",
    contactId: "driver-1",
    contactName: "Mike Johnson",
    type: "outgoing",
    duration: 0,
    timestamp: "2024-01-15T11:30:00Z",
    status: "missed"
  }
];

export function ContactShipmentFlow({ onBack, onClose, currentRole, shipmentId, shipmentData }: ContactShipmentFlowProps) {
  const [activeTab, setActiveTab] = useState("messages");
  const [selectedContact, setSelectedContact] = useState<Contact | null>(mockContacts[0]);
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [contacts] = useState<Contact[]>(mockContacts);
  const [callLogs] = useState<CallLog[]>(mockCallLogs);
  const [isLoading, setIsLoading] = useState(true);
  const [showCallDialog, setShowCallDialog] = useState(false);
  const [activeCall, setActiveCall] = useState<Contact | null>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Simulate call timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeCall) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeCall]);

  const handleSendMessage = () => {
    if (!messageText.trim() || !selectedContact) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: "current-user",
      senderName: "You",
      senderRole: "Dispatcher",
      content: messageText,
      timestamp: new Date().toISOString(),
      type: "text",
      status: "sent"
    };

    setMessages(prev => [...prev, newMessage]);
    setMessageText("");
  };

  const handleStartCall = (contact: Contact, type: 'voice' | 'video' = 'voice') => {
    setActiveCall(contact);
    setCallDuration(0);
    setIsVideoEnabled(type === 'video');
    setShowCallDialog(true);
  };

  const handleEndCall = () => {
    setActiveCall(null);
    setCallDuration(0);
    setShowCallDialog(false);
    setIsVideoEnabled(false);
    setIsMuted(false);
  };

  const formatCallDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'busy': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'offline': return 'bg-muted text-foreground';
      default: return 'bg-muted text-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return '🟢';
      case 'busy': return '🟡';
      case 'offline': return '⚫';
      default: return '⚫';
    }
  };

  const renderContactsList = () => (
    <AsyncDataContainer
      isLoading={isLoading}
    >
      {contacts.map((contact) => (
        <Card 
          key={contact.id} 
          className={`cursor-pointer transition-all duration-200 ${
            selectedContact?.id === contact.id 
              ? 'border-blue-300 bg-transparent dark:bg-blue-950/20' 
              : 'hover:border-border'
          }`}
          onClick={() => setSelectedContact(contact)}
        >
          <CardContent className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 text-xs">
                    {getStatusIcon(contact.status)}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{contact.name}</h4>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {contact.role.toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className={`text-xs ${getStatusColor(contact.status)}`}>
                      {contact.status}
                    </Badge>
                  </div>
                  {contact.location && (
                    <p className="text-xs text-muted-foreground mt-1">📍 {contact.location}</p>
                  )}
                </div>
              </div>
              <div className="flex gap-1">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStartCall(contact, 'voice');
                  }}
                >
                  <Phone className="w-3 h-3" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStartCall(contact, 'video');
                  }}
                >
                  <Video className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </AsyncDataContainer>
  );

  const renderMessages = () => (
    <div className="space-y-4">
      {messages.map((message) => {
        const isCurrentUser = message.senderId === "current-user";
        const isSystem = message.type === "system";

        if (isSystem) {
          return (
            <div key={message.id} className="flex justify-center">
              <div className="bg-muted text-muted-foreground text-xs px-3 py-2 rounded-full max-w-xs text-center">
                {message.content}
              </div>
            </div>
          );
        }

        return (
          <div key={message.id} className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
              isCurrentUser 
                ? 'bg-blue-600 text-white' 
                : 'bg-muted text-foreground'
            }`}>
              {!isCurrentUser && (
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium opacity-70">{message.senderName}</span>
                  <Badge variant="outline" className="text-xs opacity-70">
                    {message.senderRole}
                  </Badge>
                  {message.priority === 'high' && (
                    <AlertTriangle className="w-3 h-3 text-red-500" />
                  )}
                </div>
              )}
              <p className="text-sm">{message.content}</p>
              <div className={`flex items-center justify-between mt-2 text-xs ${
                isCurrentUser ? 'text-blue-100' : 'text-muted-foreground'
              }`}>
                <span>{new Date(message.timestamp).toLocaleTimeString()}</span>
                {isCurrentUser && (
                  <div className="flex items-center gap-1">
                    {message.status === 'sent' && '📤'}
                    {message.status === 'delivered' && '✓'}
                    {message.status === 'read' && '✓✓'}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderCallLogs = () => (
    <AsyncDataContainer
      isLoading={isLoading}
    >
      {callLogs.map((call) => (
        <Card key={call.id}>
          <CardContent className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  call.type === 'incoming' ? 'bg-transparent dark:bg-green-950/30' :
                  call.type === 'outgoing' ? 'bg-transparent dark:bg-blue-950/30' :
                  'bg-transparent dark:bg-red-950/30'
                }`}>
                  <Phone className={`w-4 h-4 ${
                    call.type === 'incoming' ? 'text-green-600 rotate-180' :
                    call.type === 'outgoing' ? 'text-blue-600' :
                    'text-red-600'
                  }`} />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{call.contactName}</h4>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{call.type}</span>
                    <span>•</span>
                    <span>{new Date(call.timestamp).toLocaleString()}</span>
                    {call.duration > 0 && (
                      <>
                        <span>•</span>
                        <span>{formatCallDuration(call.duration)}</span>
                      </>
                    )}
                  </div>
                  {call.notes && (
                    <p className="text-xs text-muted-foreground mt-1">{call.notes}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={
                  call.status === 'completed' ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' :
                  call.status === 'missed' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                  'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400'
                }>
                  {call.status}
                </Badge>
                <Button variant="outline" size="sm">
                  <Phone className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </AsyncDataContainer>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
            <div>
              <h2 className="font-semibold text-foreground">Contact & Communication</h2>
              <p className="text-sm text-muted-foreground">
                Communicate with driver and merchant for {shipmentData?.id || shipmentId}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Bell className="w-4 h-4 mr-1" />
              Alerts
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-1" />
              Settings
            </Button>
          </div>
        </div>
        
        {shipmentData && (
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Package className="w-3 h-3" />
              <span>{shipmentData.id}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Truck className="w-3 h-3" />
              <span>{shipmentData.vehicle}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span>{shipmentData.destination}</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 pt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="messages">Messages</TabsTrigger>
              <TabsTrigger value="contacts">Contacts</TabsTrigger>
              <TabsTrigger value="calls">Call History</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="messages" className="h-full mt-0">
              <div className="h-full flex flex-col">
                {/* Contact Selection */}
                <div className="flex-shrink-0 p-4 border-b bg-muted">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {selectedContact && (
                        <>
                          <div className="relative">
                            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                              <User className="w-4 h-4 text-muted-foreground" />
                            </div>
                            <div className="absolute -bottom-1 -right-1 text-xs">
                              {getStatusIcon(selectedContact.status)}
                            </div>
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground">{selectedContact.name}</h3>
                            <p className="text-xs text-muted-foreground">{selectedContact.role} • {selectedContact.status}</p>
                          </div>
                        </>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => selectedContact && handleStartCall(selectedContact, 'voice')}
                      >
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => selectedContact && handleStartCall(selectedContact, 'video')}
                      >
                        <Video className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="p-4">
                      {renderMessages()}
                    </div>
                  </ScrollArea>
                </div>

                {/* Message Input */}
                <div className="flex-shrink-0 p-4 border-t bg-card">
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Paperclip className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Image className="w-4 h-4" />
                    </Button>
                    <Input
                      placeholder="Type your message..."
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button 
                      onClick={handleSendMessage}
                      disabled={!messageText.trim()}
                      className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="contacts" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderContactsList()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="calls" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderCallLogs()}
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Active Call Dialog */}
      <Dialog open={showCallDialog} onOpenChange={setShowCallDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">
              {isVideoEnabled ? 'Video Call' : 'Voice Call'}
            </DialogTitle>
            <DialogDescription className="text-center">
              {activeCall?.name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-6">
            {/* Call Status */}
            <div className="text-center">
              <div className="w-20 h-20 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{activeCall?.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{activeCall?.phone}</p>
              <div className="text-lg font-mono text-blue-600">
                {formatCallDuration(callDuration)}
              </div>
            </div>

            {/* Call Controls */}
            <div className="flex justify-center gap-4">
              <Button
                variant={isMuted ? "default" : "outline"}
                size="sm"
                onClick={() => setIsMuted(!isMuted)}
                className="rounded-full w-12 h-12"
              >
                {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </Button>
              
              {isVideoEnabled && (
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full w-12 h-12"
                >
                  <VideoOff className="w-5 h-5" />
                </Button>
              )}
              
              <Button
                variant="destructive"
                size="sm"
                onClick={handleEndCall}
                className="rounded-full w-12 h-12"
              >
                <Phone className="w-5 h-5 rotate-[135deg]" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
