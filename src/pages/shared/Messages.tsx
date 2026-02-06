import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  Send,
  Paperclip,
  Search,
  Check,
  CheckCheck,
  Plus,
  Image as ImageIcon,
  File,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  read: boolean;
  attachments?: { name: string; type: string }[];
}

interface Conversation {
  id: string;
  name: string;
  type: 'client' | 'talent' | 'project';
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
}

const mockConversations: Conversation[] = [
  {
    id: '1',
    name: 'Sarah M. (TechCorp)',
    type: 'client',
    lastMessage: 'Great work on the API integration!',
    timestamp: '2m ago',
    unread: 2,
    online: true,
  },
  {
    id: '2',
    name: 'E-Commerce Platform',
    type: 'project',
    lastMessage: 'New task assigned: Mobile responsiveness',
    timestamp: '1h ago',
    unread: 0,
    online: false,
  },
  {
    id: '3',
    name: 'John D. (StartUp Labs)',
    type: 'client',
    lastMessage: 'Can we schedule a demo for Friday?',
    timestamp: '3h ago',
    unread: 1,
    online: false,
  },
  {
    id: '4',
    name: 'Analytics Dashboard',
    type: 'project',
    lastMessage: 'Design review completed',
    timestamp: '1d ago',
    unread: 0,
    online: false,
  },
];

const mockMessages: Message[] = [
  {
    id: '1',
    senderId: 'sarah',
    senderName: 'Sarah M.',
    content: 'Hi Alex! How is the payment gateway integration coming along?',
    timestamp: '10:30 AM',
    read: true,
  },
  {
    id: '2',
    senderId: 'me',
    senderName: 'You',
    content: "It's going well! I've completed the basic integration and I'm now working on error handling.",
    timestamp: '10:35 AM',
    read: true,
  },
  {
    id: '3',
    senderId: 'sarah',
    senderName: 'Sarah M.',
    content: 'Excellent! Do you have an ETA for the complete implementation?',
    timestamp: '10:37 AM',
    read: true,
  },
  {
    id: '4',
    senderId: 'me',
    senderName: 'You',
    content: `I should have everything ready by end of day tomorrow. I'll also prepare a quick demo.`,
    timestamp: '10:40 AM',
    read: true,
    attachments: [{ name: 'integration-progress.pdf', type: 'pdf' }],
  },
  {
    id: '5',
    senderId: 'sarah',
    senderName: 'Sarah M.',
    content: 'Great work on the API integration!',
    timestamp: '2m ago',
    read: false,
  },
  {
    id: '6',
    senderId: 'sarah',
    senderName: 'Sarah M.',
    content: 'Looking forward to the demo! Let me know if you need anything.',
    timestamp: '1m ago',
    read: false,
  },
];

interface MessagesProps {
  userRole?: 'talent' | 'client';
}

const Messages: React.FC<MessagesProps> = ({ userRole = 'talent' }) => {
  const [selectedConversation, setSelectedConversation] = useState<Conversation>(mockConversations[0]);
  const [messageText, setMessageText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = mockConversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // Handle sending message
      setMessageText('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="text-muted-foreground">
          Communicate with {userRole === 'talent' ? 'clients and team members' : 'talents and project teams'}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Conversations</CardTitle>
            <CardDescription>
              <div className="relative mt-2">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[600px]">
              <div className="space-y-1 p-4">
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={cn(
                      'flex cursor-pointer items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted',
                      selectedConversation.id === conversation.id && 'bg-muted'
                    )}
                    onClick={() => setSelectedConversation(conversation)}
                  >
                    <div className="relative">
                      <Avatar>
                        <AvatarFallback>
                          {conversation.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      {conversation.online && (
                        <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-success"></div>
                      )}
                    </div>
                    <div className="flex-1 space-y-1 overflow-hidden">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold leading-none">{conversation.name}</p>
                        <span className="text-xs text-muted-foreground">{conversation.timestamp}</span>
                      </div>
                      <p className="truncate text-sm text-muted-foreground">
                        {conversation.lastMessage}
                      </p>
                      <Badge
                        variant="outline"
                        className={cn(
                          'text-xs',
                          conversation.type === 'client' && 'bg-blue-500/10 text-blue-700',
                          conversation.type === 'project' && 'bg-purple-500/10 text-purple-700'
                        )}
                      >
                        {conversation.type}
                      </Badge>
                    </div>
                    {conversation.unread > 0 && (
                      <Badge className="bg-primary text-primary-foreground">
                        {conversation.unread}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Messages */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>
                    {selectedConversation.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-base">{selectedConversation.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {selectedConversation.online ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                View Project
              </Button>
            </div>
          </CardHeader>
          <Separator />
          <CardContent className="p-0">
            <ScrollArea className="h-[480px] p-4">
              <div className="space-y-4">
                {mockMessages.map((message, index) => {
                  const isMe = message.senderId === 'me';
                  const showAvatar =
                    index === 0 || mockMessages[index - 1].senderId !== message.senderId;

                  return (
                    <div
                      key={message.id}
                      className={cn('flex gap-3', isMe && 'flex-row-reverse')}
                    >
                      <div className="flex-shrink-0">
                        {showAvatar ? (
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">
                              {message.senderName
                                .split(' ')
                                .map((n) => n[0])
                                .join('')}
                            </AvatarFallback>
                          </Avatar>
                        ) : (
                          <div className="h-8 w-8"></div>
                        )}
                      </div>
                      <div className={cn('flex-1 space-y-1', isMe && 'flex flex-col items-end')}>
                        {showAvatar && (
                          <p className="text-xs font-semibold">{message.senderName}</p>
                        )}
                        <div
                          className={cn(
                            'inline-block max-w-[80%] rounded-lg px-4 py-2',
                            isMe
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-foreground'
                          )}
                        >
                          <p className="text-sm">{message.content}</p>
                          {message.attachments && message.attachments.length > 0 && (
                            <div className="mt-2 space-y-1">
                              {message.attachments.map((attachment, i) => (
                                <div
                                  key={i}
                                  className={cn(
                                    'flex items-center gap-2 rounded-md p-2',
                                    isMe ? 'bg-primary-foreground/10' : 'bg-background'
                                  )}
                                >
                                  <File className="h-4 w-4" />
                                  <span className="text-xs">{attachment.name}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        <div
                          className={cn(
                            'flex items-center gap-1 text-xs text-muted-foreground',
                            isMe && 'flex-row-reverse'
                          )}
                        >
                          <span>{message.timestamp}</span>
                          {isMe && (
                            <>
                              {message.read ? (
                                <CheckCheck className="h-3 w-3 text-blue-500" />
                              ) : (
                                <Check className="h-3 w-3" />
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </CardContent>
          <Separator />
          <CardContent className="p-4">
            <div className="flex gap-2">
              <Button variant="outline" size="icon">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <ImageIcon className="h-4 w-4" />
              </Button>
              <Textarea
                placeholder="Type your message..."
                className="min-h-[60px] flex-1 resize-none"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
              />
              <Button size="icon" onClick={handleSendMessage}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Press Enter to send, Shift+Enter for new line
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Notification Center Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Center</CardTitle>
          <CardDescription>Recent activity and updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 rounded-lg border p-3">
              <Badge className="bg-blue-500">Message</Badge>
              <div className="flex-1">
                <p className="text-sm">
                  <strong>Sarah M.</strong> sent you a message in E-Commerce Platform
                </p>
                <p className="text-xs text-muted-foreground">2 minutes ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border p-3">
              <Badge className="bg-orange-500">Deadline</Badge>
              <div className="flex-1">
                <p className="text-sm">
                  Task <strong>"Complete API Integration"</strong> is due tomorrow
                </p>
                <p className="text-xs text-muted-foreground">1 hour ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border p-3">
              <Badge className="bg-green-500">Approval</Badge>
              <div className="flex-1">
                <p className="text-sm">
                  Your time-off request for <strong>March 15-22</strong> was approved
                </p>
                <p className="text-xs text-muted-foreground">3 hours ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Messages;
