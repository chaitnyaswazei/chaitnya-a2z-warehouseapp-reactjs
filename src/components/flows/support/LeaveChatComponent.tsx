import { useState, useEffect, useRef } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { ScrollArea } from "../../ui/scroll-area";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { Send, MessageSquare } from "lucide-react";

interface LeaveMessage {
  id: string;
  leaveId: string;
  sender: 'employee' | 'manager' | 'admin';
  senderName: string;
  text: string;
  timestamp: number; // Unix timestamp
}

interface LeaveChatComponentProps {
  leaveId: string;
  employeeName: string;
  onClose?: () => void;
}

// localStorage helper functions
const STORAGE_PREFIX = 'leave-chat-';

const saveMessages = (leaveId: string, messages: LeaveMessage[]) => {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${leaveId}`, JSON.stringify(messages));
  } catch (error) {
    console.error('Failed to save messages to localStorage:', error);
    toast.error('Failed to save message');
  }
};

const loadMessages = (leaveId: string): LeaveMessage[] => {
  try {
    const stored = localStorage.getItem(`${STORAGE_PREFIX}${leaveId}`);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load messages from localStorage:', error);
    return [];
  }
};

export function LeaveChatComponent({ leaveId, employeeName, onClose }: LeaveChatComponentProps) {
  const [messages, setMessages] = useState<LeaveMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load messages from localStorage on mount
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const stored = loadMessages(leaveId);
    setMessages(stored);
  }, [leaveId]);

  // Save messages when they change
  useEffect(() => {
    if (messages.length > 0) {
      saveMessages(leaveId, messages);
    }
  }, [messages, leaveId]);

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

    const message: LeaveMessage = {
      id: crypto.randomUUID(),
      leaveId,
      sender: 'admin', // Assume current user is admin/manager
      senderName: 'Admin',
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

  const getMessageAlignment = (sender: LeaveMessage['sender']) => {
    // Employee messages on left, Admin/Manager messages on right
    return sender === 'employee' ? 'items-start' : 'items-end';
  };

  const getMessageBackground = (sender: LeaveMessage['sender']) => {
    return sender === 'employee'
      ? 'bg-muted'
      : 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white';
  };

  return (
    <div className="border rounded-lg p-4 bg-muted/20 space-y-4">
      <div className="flex items-center justify-between border-b pb-2">
        <div>
          <h4 className="font-semibold text-sm">Chat with {employeeName}</h4>
          <p className="text-xs text-muted-foreground">Leave request conversation</p>
        </div>
        {onClose && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-6 w-6 p-0"
          >
            ×
          </Button>
        )}
      </div>

      {/* Message List */}
      <ScrollArea className="h-64 pr-4">
        <AsyncDataContainer
          isLoading={isLoading}
          isEmpty={messages.length === 0}
          error={error ? toAppError(error) : null}
          skeletonType="list"
          skeletonCount={3}
          emptyState={{
            icon: MessageSquare,
            title: "No messages yet",
            description: "Start the conversation!",
            variant: "default" as const,
          }}
        >
          <div className="space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${getMessageAlignment(msg.sender)}`}
              >
                <div className={`max-w-[80%] rounded-lg p-3 ${getMessageBackground(msg.sender)}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`font-medium text-xs ${
                      msg.sender === 'employee' ? 'text-foreground' : 'text-white/90'
                    }`}>
                      {msg.senderName}
                    </span>
                    <span className={`text-xs capitalize ${
                      msg.sender === 'employee' ? 'text-muted-foreground' : 'text-white/70'
                    }`}>
                      ({msg.sender})
                    </span>
                  </div>
                  <p className={`text-sm ${
                    msg.sender === 'employee' ? 'text-foreground' : 'text-white'
                  }`}>
                    {msg.text}
                  </p>
                  <div className={`text-xs mt-2 ${
                    msg.sender === 'employee' ? 'text-muted-foreground' : 'text-white/60'
                  }`}>
                    {formatDistanceToNow(msg.timestamp, { addSuffix: true })}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </AsyncDataContainer>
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
          className="bg-gradient-primary hover:opacity-90 px-4"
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
  );
}
