import { useState, useEffect } from "react";
import {
  Phone,
  MessageSquare,
  Bell,
  User,
  Clock,
  CheckCircle,
  AlertTriangle,
  Send,
  PhoneCall,
  Volume2,
  VolumeX
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Avatar, AvatarFallback } from "../../ui/avatar";
import { UserRole } from "../../../App";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface PicklistData {
  id: string;
  orderId: string;
  status: string;
  priority: string;
  assignedTo?: string;
  [key: string]: string | number | boolean | undefined;
}

interface PicklistContactPickerFlowProps {
  onClose: () => void;
  currentRole: UserRole;
  selectedPicklist: PicklistData;
  pickerName: string;
  contactType: 'call' | 'message' | 'alert';
}

export function PicklistContactPickerFlow({ 
  onClose, 
  currentRole, 
  selectedPicklist, 
  pickerName,
  contactType 
}: PicklistContactPickerFlowProps) {
  const [activeTab, setActiveTab] = useState(contactType);
  const [messageText, setMessageText] = useState("");
  const [alertType, setAlertType] = useState("general");
  const [urgency, setUrgency] = useState("normal");
  const [isContacting, setIsContacting] = useState(false);
  const [contactStatus, setContactStatus] = useState<'idle' | 'calling' | 'connected' | 'completed'>('idle');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleContact = () => {
    setIsContacting(true);
    if (activeTab === 'call') {
      setContactStatus('calling');
      // Simulate call process
      setTimeout(() => setContactStatus('connected'), 2000);
      setTimeout(() => {
        setContactStatus('completed');
        setIsContacting(false);
      }, 8000);
    } else {
      // Simulate message/alert sending
      setTimeout(() => {
        setIsContacting(false);
        onClose();
      }, 1500);
    }
  };

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'call': return <Phone className="w-4 h-4" />;
      case 'message': return <MessageSquare className="w-4 h-4" />;
      case 'alert': return <Bell className="w-4 h-4" />;
      default: return <Phone className="w-4 h-4" />;
    }
  };

  const renderCallInterface = () => (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <Avatar className="w-20 h-20 mx-auto">
          <AvatarFallback className="bg-gradient-to-br from-blue-400 to-blue-600 text-white text-xl">
            {pickerName.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="text-lg font-semibold text-foreground">{pickerName}</h3>
          <p className="text-sm text-muted-foreground">Senior Picker • Zone {selectedPicklist?.zone || 'A'}</p>
          <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 mt-2">
            {contactStatus === 'idle' ? 'Available' : 
             contactStatus === 'calling' ? 'Calling...' :
             contactStatus === 'connected' ? 'Connected' : 'Call Completed'}
          </Badge>
        </div>
      </div>

      {contactStatus === 'idle' && (
        <Card>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Picker Status</span>
                <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">Active - Zone A</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Current Task</span>
                <span className="text-sm font-medium">{selectedPicklist?.id || 'PL-001'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Progress</span>
                <span className="text-sm font-medium">12/15 items (80%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Last Location</span>
                <span className="text-sm font-medium">A3-B2-04</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {contactStatus === 'calling' && (
        <div className="text-center space-y-4 py-8">
          <div className="animate-pulse">
            <PhoneCall className="w-16 h-16 mx-auto text-blue-600" />
          </div>
          <p className="text-lg font-medium text-foreground">Calling {pickerName}...</p>
          <p className="text-sm text-muted-foreground">Please wait while we connect you</p>
        </div>
      )}

      {contactStatus === 'connected' && (
        <div className="text-center space-y-4 py-8">
          <div className="flex items-center justify-center gap-4">
            <Volume2 className="w-6 h-6 text-green-600" />
            <div className="text-2xl font-bold text-green-600">02:34</div>
            <Button variant="outline" size="sm">
              <VolumeX className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-lg font-medium text-foreground">Connected to {pickerName}</p>
          <Button 
            variant="destructive" 
            onClick={() => {
              setContactStatus('completed');
              setIsContacting(false);
            }}
          >
            End Call
          </Button>
        </div>
      )}

      {contactStatus === 'completed' && (
        <div className="text-center space-y-4 py-8">
          <CheckCircle className="w-16 h-16 mx-auto text-green-600" />
          <p className="text-lg font-medium text-foreground">Call Completed</p>
          <p className="text-sm text-muted-foreground">Duration: 02:34</p>
        </div>
      )}
    </div>
  );

  const renderMessageInterface = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Avatar className="w-12 h-12">
          <AvatarFallback className="bg-gradient-to-br from-blue-400 to-blue-600 text-white">
            {pickerName.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold text-foreground">{pickerName}</h3>
          <p className="text-sm text-muted-foreground">Senior Picker • Zone {selectedPicklist?.zone || 'A'}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Quick Messages</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {[
            "Please pause current task and call me",
            "Priority item needed urgently",
            "Check item quality in current location",
            "Return to staging area when complete"
          ].map((message, index) => (
            <Button
              key={index}
              variant="outline"
              className="w-full justify-start text-left h-auto py-3"
              onClick={() => setMessageText(message)}
            >
              {message}
            </Button>
          ))}
        </CardContent>
      </Card>

      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Custom Message</label>
        <Textarea
          placeholder="Type your message to the picker..."
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          rows={4}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium text-muted-foreground">Priority</label>
          <Select value={urgency} onValueChange={setUrgency}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low Priority</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="high">High Priority</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Type</label>
          <Select value="instruction" onValueChange={() => {}}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="instruction">Instruction</SelectItem>
              <SelectItem value="question">Question</SelectItem>
              <SelectItem value="update">Update</SelectItem>
              <SelectItem value="alert">Alert</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  const renderAlertInterface = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Avatar className="w-12 h-12">
          <AvatarFallback className="bg-gradient-to-br from-blue-400 to-blue-600 text-white">
            {pickerName.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold text-foreground">{pickerName}</h3>
          <p className="text-sm text-muted-foreground">Senior Picker • Zone {selectedPicklist?.zone || 'A'}</p>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Alert Type</label>
        <Select value={alertType} onValueChange={setAlertType}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="general">General Alert</SelectItem>
            <SelectItem value="safety">Safety Alert</SelectItem>
            <SelectItem value="priority">Priority Change</SelectItem>
            <SelectItem value="location">Location Alert</SelectItem>
            <SelectItem value="equipment">Equipment Issue</SelectItem>
            <SelectItem value="break">Break Reminder</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Quick Alerts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {[
            { type: "priority", icon: AlertTriangle, text: "High priority item needs immediate attention", color: "text-orange-600" },
            { type: "safety", icon: AlertTriangle, text: "Safety reminder: Check equipment before proceeding", color: "text-red-600" },
            { type: "break", icon: Clock, text: "Break time reminder - 15 minutes remaining", color: "text-blue-600" },
            { type: "location", icon: User, text: "Manager assistance needed at your location", color: "text-purple-600" }
          ].map((alert, index) => (
            <Button
              key={index}
              variant="outline"
              className="w-full justify-start text-left h-auto py-3"
              onClick={() => {
                setAlertType(alert.type);
                setMessageText(alert.text);
              }}
            >
              <alert.icon className={`w-4 h-4 mr-2 ${alert.color}`} />
              {alert.text}
            </Button>
          ))}
        </CardContent>
      </Card>

      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Custom Alert Message</label>
        <Textarea
          placeholder="Type your alert message..."
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          rows={3}
        />
      </div>
    </div>
  );

  return (
    <AsyncDataContainer isLoading={isLoading} error={null}>
      <div className="flex flex-col h-full bg-card">
        {/* Header */}
        <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            {getTabIcon(activeTab)}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Contact Picker
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {activeTab === 'call' ? 'Make voice call' : 
               activeTab === 'message' ? 'Send message' : 'Send alert'} to {pickerName}
            </p>
          </div>
        </div>

        {/* Contact Method Tabs */}
        <div className="flex gap-2 mt-4">
          {(['call', 'message', 'alert'] as const).map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab(tab)}
              className={activeTab === tab ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white" : ""}
            >
              {getTabIcon(tab)}
              <span className="ml-2 capitalize">{tab}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {activeTab === 'call' && renderCallInterface()}
        {activeTab === 'message' && renderMessageInterface()}
        {activeTab === 'alert' && renderAlertInterface()}
      </div>

      {/* Footer */}
      {contactStatus === 'idle' && (
        <div className="flex-shrink-0 border-t px-6 py-4">
          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleContact}
              disabled={isContacting || (activeTab !== 'call' && !messageText.trim())}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
            >
              {isContacting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {activeTab === 'call' ? 'Calling...' : 'Sending...'}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  {getTabIcon(activeTab)}
                  {activeTab === 'call' ? 'Call Now' : 
                   activeTab === 'message' ? 'Send Message' : 'Send Alert'}
                </div>
              )}
            </Button>
          </div>
        </div>
      )}
      </div>
    </AsyncDataContainer>
  );
}
