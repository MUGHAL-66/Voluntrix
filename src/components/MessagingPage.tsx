import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  Send, 
  Search, 
  Phone, 
  Video, 
  MoreVertical, 
  Paperclip,
  Smile,
  Check,
  CheckCheck,
  Clock
} from 'lucide-react';

interface MessagingPageProps {
  onNavigate: (page: string) => void;
}

export function MessagingPage({ onNavigate }: MessagingPageProps) {
  const [selectedChat, setSelectedChat] = useState('1');
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const conversations = [
    {
      id: '1',
      name: 'ReadForward Foundation',
      avatar: '/api/placeholder/40/40',
      lastMessage: 'Thank you for your interest in the poster design project!',
      timestamp: '2 min ago',
      unread: 2,
      online: true,
      taskTitle: 'Educational Poster Design'
    },
    {
      id: '2',
      name: 'Green Earth Initiative',
      avatar: '/api/placeholder/40/40',
      lastMessage: 'The interview is scheduled for tomorrow at 2 PM',
      timestamp: '1 hour ago',
      unread: 0,
      online: false,
      taskTitle: 'Social Media Content'
    },
    {
      id: '3',
      name: 'Community Helpers Network',
      avatar: '/api/placeholder/40/40',
      lastMessage: 'Great progress on the research! Could you send the draft by Friday?',
      timestamp: '3 hours ago',
      unread: 1,
      online: true,
      taskTitle: 'Volunteer Coordination Research'
    },
    {
      id: '4',
      name: 'Wellness for All',
      avatar: '/api/placeholder/40/40',
      lastMessage: 'The infographics look amazing! Just a few minor revisions needed.',
      timestamp: '1 day ago',
      unread: 0,
      online: false,
      taskTitle: 'Health Awareness Infographics'
    }
  ];

  const messages = {
    '1': [
      {
        id: '1',
        sender: 'organization',
        content: 'Hi Sarah! Thanks for applying to our educational poster design project.',
        timestamp: '10:30 AM',
        status: 'read'
      },
      {
        id: '2',
        sender: 'volunteer',
        content: 'Hi! I\'m very excited about this opportunity. I have experience designing educational materials and would love to help with your literacy program.',
        timestamp: '10:32 AM',
        status: 'read'
      },
      {
        id: '3',
        sender: 'organization',
        content: 'That\'s wonderful! Could you share some examples of your previous work? We\'re particularly interested in designs that appeal to children and families.',
        timestamp: '10:35 AM',
        status: 'read'
      },
      {
        id: '4',
        sender: 'volunteer',
        content: 'Absolutely! I\'ll send over my portfolio link. I\'ve created materials for schools and community centers before.',
        timestamp: '10:37 AM',
        status: 'read'
      },
      {
        id: '5',
        sender: 'volunteer',
        content: 'Here\'s my portfolio: sarahdesigns.com/education-portfolio',
        timestamp: '10:38 AM',
        status: 'read'
      },
      {
        id: '6',
        sender: 'organization',
        content: 'Thank you for your interest in the poster design project! Your portfolio looks great. We\'d love to move forward with your application.',
        timestamp: '2 min ago',
        status: 'delivered'
      }
    ],
    '2': [
      {
        id: '1',
        sender: 'organization',
        content: 'Hello Sarah, we\'ve reviewed your application for the social media content role.',
        timestamp: '9:00 AM',
        status: 'read'
      },
      {
        id: '2',
        sender: 'volunteer',
        content: 'Thank you! I\'m really passionate about environmental causes.',
        timestamp: '9:15 AM',
        status: 'read'
      },
      {
        id: '3',
        sender: 'organization',
        content: 'The interview is scheduled for tomorrow at 2 PM. We\'ll send you a calendar invite shortly.',
        timestamp: '1 hour ago',
        status: 'read'
      }
    ]
  };

  const currentConversation = conversations.find(c => c.id === selectedChat);
  const currentMessages = messages[selectedChat] || [];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In real app, this would send the message
      setNewMessage('');
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.taskTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Messages</h1>
          <p className="text-muted-foreground">
            Communicate with organizations about your volunteer opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          {/* Conversations List */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-3">
              <CardTitle>Conversations</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[480px]">
                <div className="space-y-1 p-3">
                  {filteredConversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedChat === conversation.id
                          ? 'bg-primary/10 border border-primary/20'
                          : 'hover:bg-accent'
                      }`}
                      onClick={() => setSelectedChat(conversation.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={conversation.avatar} />
                            <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          {conversation.online && (
                            <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium truncate">{conversation.name}</h4>
                            <span className="text-xs text-muted-foreground">{conversation.timestamp}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1 truncate">
                            {conversation.taskTitle}
                          </p>
                          <p className="text-sm text-muted-foreground truncate">
                            {conversation.lastMessage}
                          </p>
                        </div>
                        {conversation.unread > 0 && (
                          <Badge className="bg-primary text-white text-xs h-5 w-5 flex items-center justify-center p-0">
                            {conversation.unread}
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Chat Window */}
          <Card className="lg:col-span-2 flex flex-col">
            {currentConversation ? (
              <>
                {/* Chat Header */}
                <CardHeader className="flex-row items-center space-y-0 pb-3 border-b">
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="relative">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={currentConversation.avatar} />
                        <AvatarFallback>{currentConversation.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {currentConversation.online && (
                        <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold">{currentConversation.name}</h3>
                      <p className="text-sm text-muted-foreground">{currentConversation.taskTitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 p-0">
                  <ScrollArea className="h-[380px] p-4">
                    <div className="space-y-4">
                      {currentMessages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${
                            message.sender === 'volunteer' ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          <div
                            className={`max-w-[70%] rounded-lg p-3 ${
                              message.sender === 'volunteer'
                                ? 'bg-primary text-white'
                                : 'bg-accent'
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <div className={`flex items-center justify-end space-x-1 mt-1 ${
                              message.sender === 'volunteer' ? 'text-white/70' : 'text-muted-foreground'
                            }`}>
                              <span className="text-xs">{message.timestamp}</span>
                              {message.sender === 'volunteer' && (
                                <div className="text-xs">
                                  {message.status === 'sent' && <Clock className="h-3 w-3" />}
                                  {message.status === 'delivered' && <Check className="h-3 w-3" />}
                                  {message.status === 'read' && <CheckCheck className="h-3 w-3" />}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>

                {/* Message Input */}
                <div className="p-4 border-t">
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <div className="flex-1 relative">
                      <Input
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        className="pr-10"
                      />
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="absolute right-1 top-1/2 transform -translate-y-1/2"
                      >
                        <Smile className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button 
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <div className="bg-muted/50 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                    <Send className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No conversation selected</h3>
                  <p className="text-muted-foreground">
                    Choose a conversation from the list to start messaging.
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-2 rounded-full">
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium">Response Time</h4>
                <p className="text-sm text-muted-foreground">Average: 2 hours</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 p-2 rounded-full">
                <CheckCheck className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium">Active Chats</h4>
                <p className="text-sm text-muted-foreground">{conversations.filter(c => c.unread > 0).length} unread</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-purple-100 p-2 rounded-full">
                <Send className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium">Messages Sent</h4>
                <p className="text-sm text-muted-foreground">47 this month</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}