import { useState, useEffect, useRef } from "react";
import {
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  Send,
  Download,
  FileText,
  Clock,
  User,
  Tag,
  Calendar
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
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
  category?: string;
  lastUpdated?: string;
  description?: string;
}

interface TicketMessage {
  id: string;
  ticketId: string;
  sender: 'user' | 'support' | 'system';
  senderName: string;
  text: string;
  timestamp: number;
}

interface ActivityLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  details?: string;
}

interface Attachment {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadedBy: string;
  uploadedAt: string;
}

interface TicketDetailPageProps {
  ticket: Ticket;
  onBack: () => void;
}

const STORAGE_PREFIX = 'ticket-chat-';

const saveMessages = (ticketId: string, messages: TicketMessage[]) => {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${ticketId}`, JSON.stringify(messages));
  } catch (error) {
    console.error('Failed to save messages to localStorage:', error);
    toast.error('Failed to save message');
  }
};

const loadMessages = (ticketId: string): TicketMessage[] => {
  try {
    const stored = localStorage.getItem(`${STORAGE_PREFIX}${ticketId}`);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load messages from localStorage:', error);
    return [];
  }
};

export function TicketDetailPage({ ticket, onBack }: TicketDetailPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [messages, setMessages] = useState<TicketMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isTicketInfoExpanded, setIsTicketInfoExpanded] = useState(false);
  const [isActivityExpanded, setIsActivityExpanded] = useState(false);
  const [isAttachmentsExpanded, setIsAttachmentsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load messages from localStorage on mount
  useEffect(() => {
    const stored = loadMessages(ticket.id);
    setMessages(stored);
  }, [ticket.id]);

  // Save messages when they change
  useEffect(() => {
    if (messages.length > 0) {
      saveMessages(ticket.id, messages);
    }
  }, [messages, ticket.id]);

  // Auto-scroll to newest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendMessage = () => {
    const trimmedMessage = newMessage.trim();

    if (!trimmedMessage) {
      toast.error('Message cannot be empty');
      return;
    }

    if (trimmedMessage.length > 500) {
      toast.error('Message is too long (max 500 characters)');
      return;
    }

    const message: TicketMessage = {
      id: crypto.randomUUID(),
      ticketId: ticket.id,
      sender: 'user',
      senderName: 'You',
      text: trimmedMessage,
      timestamp: Date.now()
    };

    setMessages([...messages, message]);
    setNewMessage("");
    toast.success("Message sent");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getMessageAlignment = (sender: TicketMessage['sender']) => {
    return sender === 'user' ? 'items-end' : 'items-start';
  };

  const getMessageBackground = (sender: TicketMessage['sender']) => {
    if (sender === 'user') {
      return 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white';
    } else if (sender === 'support') {
      return 'bg-muted';
    } else {
      return 'bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return <Badge variant="outline" className="text-blue-600 border-blue-600">Open</Badge>;
      case "inprogress":
        return <Badge variant="outline" className="text-orange-600 border-orange-600">In Progress</Badge>;
      case "resolved":
        return <Badge variant="outline" className="text-green-600 border-green-600">Resolved</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="outline" className="text-red-600 border-red-600">High</Badge>;
      case "medium":
        return <Badge variant="outline" className="text-yellow-600 border-yellow-600">Medium</Badge>;
      case "low":
        return <Badge variant="outline" className="text-gray-600 border-gray-600">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  // Mock data
  const mockActivityLogs: ActivityLog[] = [
    {
      id: "1",
      action: "Ticket created",
      user: "System",
      timestamp: ticket.dateCreated,
      details: `Ticket ${ticket.ticket} was created`
    },
    {
      id: "2",
      action: "Status changed",
      user: "Support Team",
      timestamp: "01/28/2025 10:30 AM",
      details: "Status changed from Open to In Progress"
    },
    {
      id: "3",
      action: "Assigned",
      user: "Admin",
      timestamp: "01/28/2025 11:00 AM",
      details: `Assigned to ${ticket.assignedTo}`
    }
  ];

  const mockAttachments: Attachment[] = [
    {
      id: "1",
      name: "screenshot-error.png",
      size: "245 KB",
      type: "image/png",
      uploadedBy: "You",
      uploadedAt: ticket.dateCreated
    },
    {
      id: "2",
      name: "error-log.txt",
      size: "12 KB",
      type: "text/plain",
      uploadedBy: "You",
      uploadedAt: ticket.dateCreated
    }
  ];

  const handleDownload = (attachment: Attachment) => {
    toast.success(`Downloading ${attachment.name}...`);
    // TODO: Implement actual download functionality
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
      {/* Title Section */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3 sm:gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
            {ticket.ticket} - {ticket.subject}
          </h1>
          <p className="text-sm text-muted-foreground font-medium leading-tight">
            View and manage support ticket details
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Get Help
          </Button>
        </div>
      </div>

      {/* Issue Details Section */}
      <Card className="gap-2">
        <h2 className="text-lg font-semibold">Issue Details</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {ticket.description || "The merchant application form is not submitting properly. When clicking the submit button, the page reloads but no data is being saved to the system. This has been happening since yesterday and is affecting multiple users trying to register their businesses."}
        </p>
      </Card>

      {/* Conversation History Section */}
      <Card>
        <h2 className="text-lg font-semibold">Conversation History</h2>

        <div className="border rounded-lg p-4 bg-muted/20 space-y-4">
          {/* Message List */}
          <ScrollArea className="h-96 pr-4">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center text-muted-foreground">
                  <p className="text-sm">No messages yet.</p>
                  <p className="text-xs mt-1">Start the conversation!</p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${getMessageAlignment(msg.sender)}`}
                  >
                    <div className={`max-w-[80%] rounded-lg p-3 ${getMessageBackground(msg.sender)}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`font-medium text-xs ${
                          msg.sender === 'user' ? 'text-white' : 'text-foreground'
                        }`}>
                          {msg.senderName}
                        </span>
                        <span className={`text-xs capitalize ${
                          msg.sender === 'user' ? 'text-white/70' : 'text-muted-foreground'
                        }`}>
                          ({msg.sender})
                        </span>
                      </div>
                      <p className={`text-sm ${
                        msg.sender === 'user' ? 'text-white' : 'text-foreground'
                      }`}>
                        {msg.text}
                      </p>
                      <div className={`text-xs mt-2 ${
                        msg.sender === 'user' ? 'text-white/60' : 'text-muted-foreground'
                      }`}>
                        {formatDistanceToNow(msg.timestamp, { addSuffix: true })}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </ScrollArea>

          {/* Message Input */}
          <div className="flex gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              maxLength={500}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              disabled={!newMessage.trim()}
            >
              <Send className="w-4 h-4 mr-2" />
              Send
            </Button>
          </div>

          {/* Character count */}
          <div className="text-xs text-muted-foreground text-right">
            {newMessage.length}/500 characters
          </div>
        </div>
      </Card>

      {/* Ticket Information Section - Collapsible */}
      <Card className="overflow-hidden p-0 gap-0">
        <button
          onClick={() => setIsTicketInfoExpanded(!isTicketInfoExpanded)}
          className="w-full flex items-center justify-between hover:bg-muted/50 transition-colors p-6"
        >
          <h2 className="text-lg font-semibold">Ticket Information</h2>
          {isTicketInfoExpanded ? (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          )}
        </button>

        {isTicketInfoExpanded && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 border-t">
            <div className="flex items-start gap-3">
              <Tag className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Subject</p>
                <p className="text-sm text-foreground mt-1">{ticket.subject}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Category</p>
                <p className="text-sm text-foreground mt-1">{ticket.category || "Technical Issue"}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Created</p>
                <p className="text-sm text-foreground mt-1">{ticket.dateCreated}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
                <p className="text-sm text-foreground mt-1">{ticket.lastUpdated || ticket.dateCreated}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Assigned To</p>
                <p className="text-sm text-foreground mt-1">{ticket.assignedTo}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Merchant</p>
                <p className="text-sm text-foreground mt-1">{ticket.merchant}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Tag className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Status</p>
                <div className="mt-1">{getStatusBadge(ticket.status)}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Tag className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Priority</p>
                <div className="mt-1">{getPriorityBadge(ticket.priority)}</div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Activity Timeline Section - Collapsible */}
      <Card className="overflow-hidden p-0 gap-0">
        <button
          onClick={() => setIsActivityExpanded(!isActivityExpanded)}
          className="w-full flex items-center justify-between hover:bg-muted/50 transition-colors p-6"
        >
          <h2 className="text-lg font-semibold">Activity Timeline</h2>
          {isActivityExpanded ? (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          )}
        </button>

        {isActivityExpanded && (
          <div className="p-6 space-y-6 border-t">
            {mockActivityLogs.map((log, index) => (
              <div key={log.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  {index < mockActivityLogs.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-1"></div>
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{log.action}</p>
                      <p className="text-xs text-muted-foreground mt-1">{log.details}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <span>{log.user}</span>
                    <span>•</span>
                    <span>{log.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Attachments Section - Collapsible */}
      <Card className="overflow-hidden p-0 gap-0">
        <button
          onClick={() => setIsAttachmentsExpanded(!isAttachmentsExpanded)}
          className="w-full flex items-center justify-between hover:bg-muted/50 transition-colors p-6"
        >
          <h2 className="text-lg font-semibold">Attachments ({mockAttachments.length})</h2>
          {isAttachmentsExpanded ? (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          )}
        </button>

        {isAttachmentsExpanded && (
          <div className="p-6 space-y-6 border-t">
            {mockAttachments.map((attachment) => (
              <div
                key={attachment.id}
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{attachment.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {attachment.size} • Uploaded by {attachment.uploadedBy} on {attachment.uploadedAt}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDownload(attachment)}
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
    </AsyncDataContainer>
  );
}
