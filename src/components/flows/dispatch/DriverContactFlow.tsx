import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  Phone, 
  MessageSquare, 
  Mail,
  User,
  MapPin,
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
  Headphones,
  Navigation,
  Gauge,
  Fuel,
  Battery,
  Route,
  Activity,
  Timer,
  RadioIcon as Radio,
  Wifi,
  WifiOff,
  PlayCircle,
  PauseCircle,
  StopCircle
} from "lucide-react";
import { UserRole } from "../../../App";

interface DriverContactFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  vehicleId?: string;
  driverData?: {
    id: string;
    name: string;
    phone: string;
    email: string;
    vehicle: string;
    status: string;
    location: string;
    route?: string;
    emergencyContact?: string;
    shift: string;
    rating: number;
    completedDeliveries: number;
    onTimeRate: number;
  };
}

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  type: 'text' | 'location' | 'image' | 'system';
  status: 'sent' | 'delivered' | 'read';
  priority?: 'low' | 'medium' | 'high';
}

interface CallRecord {
  id: string;
  type: 'incoming' | 'outgoing' | 'missed';
  duration: number;
  timestamp: string;
  status: 'completed' | 'missed' | 'busy' | 'failed';
  recording?: string;
  notes?: string;
  quality?: 'excellent' | 'good' | 'fair' | 'poor';
}

const mockMessages: Message[] = [
  {
    id: "msg-1",
    senderId: "driver",
    senderName: "Mike Johnson",
    content: "Just completed pickup at warehouse. Heading to first delivery location.",
    timestamp: "2024-01-15T08:35:00Z",
    type: "text",
    status: "read"
  },
  {
    id: "msg-2",
    senderId: "system",
    senderName: "System",
    content: "Driver location updated: Downtown Area",
    timestamp: "2024-01-15T09:15:00Z",
    type: "system",
    status: "read"
  },
  {
    id: "msg-3",
    senderId: "dispatcher",
    senderName: "You",
    content: "Thanks for the update. Please confirm ETA for first delivery.",
    timestamp: "2024-01-15T09:20:00Z",
    type: "text",
    status: "read"
  },
  {
    id: "msg-4",
    senderId: "driver",
    senderName: "Mike Johnson",
    content: "ETA 10:45 AM for 123 Main St. Traffic is moderate.",
    timestamp: "2024-01-15T09:25:00Z",
    type: "text",
    status: "read"
  }
];

const mockCallRecords: CallRecord[] = [
  {
    id: "call-1",
    type: "outgoing",
    duration: 145,
    timestamp: "2024-01-15T08:00:00Z",
    status: "completed",
    notes: "Discussed route changes and delivery priorities",
    quality: "excellent"
  },
  {
    id: "call-2",
    type: "incoming",
    duration: 32,
    timestamp: "2024-01-15T10:30:00Z",
    status: "completed",
    notes: "Driver reported traffic delay",
    quality: "good"
  },
  {
    id: "call-3",
    type: "outgoing",
    duration: 0,
    timestamp: "2024-01-15T11:15:00Z",
    status: "missed"
  }
];

export function DriverContactFlow({ onBack, onClose, currentRole, vehicleId, driverData }: DriverContactFlowProps) {
  const [activeTab, setActiveTab] = useState("communication");
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [callRecords] = useState<CallRecord[]>(mockCallRecords);
  const [showCallDialog, setShowCallDialog] = useState(false);
  const [activeCall, setActiveCall] = useState<boolean>(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(false);
  const [callType, setCallType] = useState<'voice' | 'video'>('voice');
  const [isRecording, setIsRecording] = useState(false);
  const [callQuality, setCallQuality] = useState<'excellent' | 'good' | 'fair' | 'poor'>('good');
  const [isLoading, setIsLoading] = useState(true);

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
    if (!messageText.trim() || !driverData) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: "dispatcher",
      senderName: "You",
      content: messageText,
      timestamp: new Date().toISOString(),
      type: "text",
      status: "sent"
    };

    setMessages(prev => [...prev, newMessage]);
    setMessageText("");

    // Simulate delivery confirmation
    setTimeout(() => {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === newMessage.id 
            ? { ...msg, status: 'delivered' as const }
            : msg
        )
      );
    }, 1000);
  };

  const handleStartCall = (type: 'voice' | 'video' = 'voice') => {
    setCallType(type);
    setIsVideoEnabled(type === 'video');
    setActiveCall(true);
    setCallDuration(0);
    setShowCallDialog(true);
  };

  const handleEndCall = () => {
    setActiveCall(false);
    setCallDuration(0);
    setShowCallDialog(false);
    setIsVideoEnabled(false);
    setIsMuted(false);
    setIsRecording(false);
  };

  const formatCallDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'break': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'offline': return 'bg-muted text-foreground';
      case 'emergency': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      default: return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
    }
  };

  const getCallQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'text-green-600';
      case 'good': return 'text-blue-600';
      case 'fair': return 'text-yellow-600';
      case 'poor': return 'text-red-600';
      default: return 'text-muted-foreground';
    }
  };

  const renderMessages = () => (
    <div className="space-y-4">
      {messages.map((message) => {
        const isCurrentUser = message.senderId === "dispatcher";
        const isSystem = message.type === "system";

        if (isSystem) {
          return (
            <div key={message.id} className="flex justify-center">
              <div className="bg-muted text-muted-foreground text-xs px-3 py-2 rounded-full max-w-xs text-center">
                <Info className="w-3 h-3 inline mr-1" />
                {message.content}
              </div>
            </div>
          );
        }

        return (
          <div key={message.id} className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
              isCurrentUser 
                ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white' 
                : 'bg-muted text-foreground'
            }`}>
              {!isCurrentUser && (
                <div className="flex items-center gap-2 mb-1">
                  <User className="w-3 h-3 opacity-70" />
                  <span className="text-xs font-medium opacity-70">{message.senderName}</span>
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

  const renderCallHistory = () => (
    <AsyncDataContainer
      isLoading={isLoading}
    >
      <div className="space-y-3">
        {callRecords.map((call) => (
        <Card key={call.id}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  call.type === 'incoming' ? 'bg-transparent dark:bg-green-950/30' :
                  call.type === 'outgoing' ? 'bg-transparent dark:bg-blue-950/30' :
                  'bg-transparent dark:bg-red-950/30'
                }`}>
                  <Phone className={`w-5 h-5 ${
                    call.type === 'incoming' ? 'text-green-600 rotate-180' :
                    call.type === 'outgoing' ? 'text-blue-600' :
                    'text-red-600'
                  }`} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-foreground">
                      {call.type === 'incoming' ? 'Incoming Call' : 
                       call.type === 'outgoing' ? 'Outgoing Call' : 'Missed Call'}
                    </h4>
                    {call.quality && (
                      <Badge variant="outline" className={getCallQualityColor(call.quality)}>
                        {call.quality}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(call.timestamp).toLocaleString()}</span>
                    {call.duration > 0 && (
                      <>
                        <span>•</span>
                        <span>{formatCallDuration(call.duration)}</span>
                      </>
                    )}
                  </div>
                  {call.notes && (
                    <p className="text-xs text-muted-foreground mt-2">{call.notes}</p>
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
                {call.recording && (
                  <Button variant="outline" size="sm">
                    <PlayCircle className="w-3 h-3" />
                  </Button>
                )}
                <Button variant="outline" size="sm" onClick={() => handleStartCall('voice')}>
                  <Phone className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
        ))}
      </div>
    </AsyncDataContainer>
  );

  const renderDriverProfile = () => (
    <div className="space-y-4">
      {driverData && (
        <>
          {/* Driver Information */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Driver Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-center mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                  <User className="w-10 h-10 text-blue-600" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Name</label>
                  <p className="text-foreground">{driverData.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Phone</label>
                  <p className="text-foreground">{driverData.phone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <p className="text-foreground">{driverData.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Vehicle</label>
                  <p className="text-foreground">{driverData.vehicle}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Current Status</label>
                  <Badge className={getStatusColor(driverData.status)}>
                    {driverData.status.toUpperCase()}
                  </Badge>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Shift</label>
                  <p className="text-foreground">{driverData.shift}</p>
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-muted-foreground">Current Location</label>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <p className="text-foreground">{driverData.location}</p>
                  </div>
                </div>
                {driverData.route && (
                  <div className="col-span-2">
                    <label className="text-sm font-medium text-muted-foreground">Assigned Route</label>
                    <div className="flex items-center gap-1 mt-1">
                      <Route className="w-4 h-4 text-muted-foreground" />
                      <p className="text-foreground">{driverData.route}</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-green-600" />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{driverData.rating.toFixed(1)}</div>
                  <div className="text-sm text-muted-foreground">Rating</div>
                  <div className="flex justify-center mt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star 
                        key={star} 
                        className={`w-3 h-3 ${
                          star <= driverData.rating 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-muted-foreground'
                        }`} 
                      />
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{driverData.completedDeliveries}</div>
                  <div className="text-sm text-muted-foreground">Deliveries</div>
                  <div className="text-xs text-muted-foreground mt-1">This Week</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{driverData.onTimeRate}%</div>
                  <div className="text-sm text-muted-foreground">On-Time Rate</div>
                  <div className="text-xs text-muted-foreground mt-1">Last 30 Days</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          {driverData.emergencyContact && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  Emergency Contact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground">{driverData.emergencyContact}</p>
                <Button variant="outline" className="w-full mt-3">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Emergency Contact
                </Button>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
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
              <h2 className="font-semibold text-foreground">Driver Contact</h2>
              <p className="text-sm text-muted-foreground">
                Communication hub for {driverData?.name || 'driver'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleStartCall('voice')}
            >
              <Phone className="w-4 h-4 mr-1" />
              Call
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleStartCall('video')}
            >
              <Video className="w-4 h-4 mr-1" />
              Video
            </Button>
          </div>
        </div>
        
        {driverData && (
          <div className="flex items-center gap-4 mt-3">
            <Badge className={getStatusColor(driverData.status)}>
              {driverData.status.toUpperCase()}
            </Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Truck className="w-3 h-3" />
              <span>{driverData.vehicle}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span>{driverData.location}</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 pt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="communication">Messages</TabsTrigger>
              <TabsTrigger value="calls">Call History</TabsTrigger>
              <TabsTrigger value="profile">Driver Profile</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="communication" className="h-full mt-0">
              <div className="h-full flex flex-col">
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
                      <Camera className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <MapPin className="w-4 h-4" />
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

            <TabsContent value="calls" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderCallHistory()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="profile" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderDriverProfile()}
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
              {callType === 'video' ? 'Video Call' : 'Voice Call'}
            </DialogTitle>
            <DialogDescription className="text-center">
              {driverData?.name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-6">
            {/* Call Status */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{driverData?.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{driverData?.phone}</p>
              <div className="text-lg font-mono text-blue-600">
                {formatCallDuration(callDuration)}
              </div>
              
              {/* Call Quality Indicator */}
              <div className="flex items-center justify-center gap-1 mt-2">
                <div className={`w-2 h-2 rounded-full ${getCallQualityColor(callQuality).replace('text-', 'bg-')}`} />
                <span className={`text-xs ${getCallQualityColor(callQuality)}`}>
                  {callQuality} quality
                </span>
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
              
              <Button
                variant={isRecording ? "default" : "outline"}
                size="sm"
                onClick={() => setIsRecording(!isRecording)}
                className="rounded-full w-12 h-12"
              >
                {isRecording ? <StopCircle className="w-5 h-5" /> : <PlayCircle className="w-5 h-5" />}
              </Button>
              
              {callType === 'video' && (
                <Button
                  variant={isVideoEnabled ? "outline" : "default"}
                  size="sm"
                  onClick={() => setIsVideoEnabled(!isVideoEnabled)}
                  className="rounded-full w-12 h-12"
                >
                  {isVideoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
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
