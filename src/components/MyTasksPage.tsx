import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Calendar } from './ui/calendar';
import { 
  Clock, 
  MapPin, 
  CheckCircle, 
  AlertCircle, 
  Calendar as CalendarIcon,
  MessageCircle,
  Star,
  Eye,
  MoreHorizontal
} from 'lucide-react';

interface MyTasksPageProps {
  onNavigate: (page: string, taskId?: string) => void;
}

export function MyTasksPage({ onNavigate }: MyTasksPageProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  // Mock tasks data
  const tasks = {
    pending: [
      {
        id: '1',
        title: 'Help design educational posters for literacy program',
        organization: 'ReadForward Foundation',
        status: 'under_review',
        appliedDate: '2024-01-05',
        timeCommitment: '2 hours',
        category: 'education',
        urgency: 'high'
      },
      {
        id: '2',
        title: 'Write social media content for environmental campaign',
        organization: 'Green Earth Initiative',
        status: 'interview_scheduled',
        appliedDate: '2024-01-04',
        timeCommitment: '1 hour',
        category: 'environment',
        urgency: 'medium',
        interviewDate: '2024-01-08'
      }
    ],
    inProgress: [
      {
        id: '3',
        title: 'Research volunteer coordination best practices',
        organization: 'Community Helpers Network',
        status: 'active',
        startDate: '2024-01-03',
        deadline: '2024-01-10',
        timeCommitment: '3 hours',
        category: 'community',
        progress: 60
      },
      {
        id: '4',
        title: 'Create health awareness infographics',
        organization: 'Wellness for All',
        status: 'active',
        startDate: '2024-01-02',
        deadline: '2024-01-09',
        timeCommitment: '2.5 hours',
        category: 'health',
        progress: 80
      }
    ],
    completed: [
      {
        id: '5',
        title: 'Translate educational materials to Spanish',
        organization: 'Bridge Languages',
        status: 'completed',
        completedDate: '2023-12-28',
        timeCommitment: '4 hours',
        category: 'education',
        rating: 5,
        feedback: 'Excellent work! Very professional and delivered on time.',
        hoursLogged: 4
      },
      {
        id: '6',
        title: 'Social media strategy for fundraising event',
        organization: 'Hope Foundation',
        status: 'completed',
        completedDate: '2023-12-25',
        timeCommitment: '3 hours',
        category: 'community',
        rating: 4.8,
        feedback: 'Great creative ideas and execution.',
        hoursLogged: 3.5
      },
      {
        id: '7',
        title: 'Website content review and editing',
        organization: 'Local Animal Shelter',
        status: 'completed',
        completedDate: '2023-12-20',
        timeCommitment: '2 hours',
        category: 'community',
        rating: 4.9,
        feedback: 'Outstanding attention to detail!',
        hoursLogged: 2
      }
    ]
  };

  const upcomingEvents = [
    {
      date: '2024-01-08',
      title: 'Interview: Green Earth Initiative',
      time: '2:00 PM',
      type: 'interview'
    },
    {
      date: '2024-01-09',
      title: 'Deadline: Health Infographics',
      time: 'End of day',
      type: 'deadline'
    },
    {
      date: '2024-01-10',
      title: 'Deadline: Research Project',
      time: 'End of day',
      type: 'deadline'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'under_review': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'interview_scheduled': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'under_review': return <Clock className="h-4 w-4" />;
      case 'interview_scheduled': return <CalendarIcon className="h-4 w-4" />;
      case 'active': return <AlertCircle className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'education': return 'bg-blue-500';
      case 'health': return 'bg-red-500';
      case 'environment': return 'bg-green-600';
      case 'community': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Tasks</h1>
          <p className="text-muted-foreground">
            Track your volunteer applications, active projects, and completed work.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-yellow-100 p-3 rounded-full mr-4">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{tasks.pending.length}</p>
                  <p className="text-sm text-muted-foreground">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-full mr-4">
                  <AlertCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{tasks.inProgress.length}</p>
                  <p className="text-sm text-muted-foreground">In Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <CheckCircle className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{tasks.completed.length}</p>
                  <p className="text-sm text-muted-foreground">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">4.9</p>
                  <p className="text-sm text-muted-foreground">Avg Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="pending" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="pending">Pending ({tasks.pending.length})</TabsTrigger>
                <TabsTrigger value="active">In Progress ({tasks.inProgress.length})</TabsTrigger>
                <TabsTrigger value="completed">Completed ({tasks.completed.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="pending" className="space-y-4">
                {tasks.pending.map((task) => (
                  <Card key={task.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`${getCategoryColor(task.category)} p-2 rounded-lg`}>
                            <Clock className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{task.title}</CardTitle>
                            <CardDescription className="flex items-center mt-1">
                              <Avatar className="h-4 w-4 mr-2">
                                <AvatarFallback className="text-xs">
                                  {task.organization.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              {task.organization}
                            </CardDescription>
                          </div>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={getStatusColor(task.status)}
                        >
                          {getStatusIcon(task.status)}
                          <span className="ml-1">
                            {task.status === 'under_review' && 'Under Review'}
                            {task.status === 'interview_scheduled' && 'Interview Scheduled'}
                          </span>
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {task.timeCommitment}
                        </div>
                        <div className="flex items-center">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          Applied {task.appliedDate}
                        </div>
                      </div>
                      
                      {task.interviewDate && (
                        <div className="bg-blue-50 p-3 rounded-lg mb-4">
                          <p className="text-sm font-medium text-blue-800">
                            Interview scheduled for {task.interviewDate}
                          </p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => onNavigate('task-detail', task.id)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => onNavigate('messages')}
                        >
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Message
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="active" className="space-y-4">
                {tasks.inProgress.map((task) => (
                  <Card key={task.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`${getCategoryColor(task.category)} p-2 rounded-lg`}>
                            <AlertCircle className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{task.title}</CardTitle>
                            <CardDescription className="flex items-center mt-1">
                              <Avatar className="h-4 w-4 mr-2">
                                <AvatarFallback className="text-xs">
                                  {task.organization.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              {task.organization}
                            </CardDescription>
                          </div>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={getStatusColor(task.status)}
                        >
                          {getStatusIcon(task.status)}
                          <span className="ml-1">Active</span>
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {task.timeCommitment}
                          </div>
                          <div className="flex items-center">
                            <CalendarIcon className="h-4 w-4 mr-1" />
                            Due {task.deadline}
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Progress</span>
                            <span>{task.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${task.progress}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => onNavigate('task-detail', task.id)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => onNavigate('messages')}
                          >
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Message
                          </Button>
                          <Button size="sm">
                            Update Progress
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="completed" className="space-y-4">
                {tasks.completed.map((task) => (
                  <Card key={task.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`${getCategoryColor(task.category)} p-2 rounded-lg`}>
                            <CheckCircle className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{task.title}</CardTitle>
                            <CardDescription className="flex items-center mt-1">
                              <Avatar className="h-4 w-4 mr-2">
                                <AvatarFallback className="text-xs">
                                  {task.organization.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              {task.organization}
                            </CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                            <span className="text-sm font-medium">{task.rating}</span>
                          </div>
                          <Badge 
                            variant="outline" 
                            className={getStatusColor(task.status)}
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Completed
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {task.hoursLogged} hours logged
                          </div>
                          <div className="flex items-center">
                            <CalendarIcon className="h-4 w-4 mr-1" />
                            Completed {task.completedDate}
                          </div>
                        </div>

                        {task.feedback && (
                          <div className="bg-green-50 p-3 rounded-lg">
                            <p className="text-sm text-green-800 italic">
                              "{task.feedback}"
                            </p>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => onNavigate('task-detail', task.id)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                          <Button variant="outline" size="sm">
                            <Star className="h-4 w-4 mr-2" />
                            Add to Portfolio
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle>Calendar</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 border rounded-lg">
                    <div className={`p-2 rounded-full ${
                      event.type === 'interview' ? 'bg-blue-100' : 'bg-orange-100'
                    }`}>
                      <CalendarIcon className={`h-4 w-4 ${
                        event.type === 'interview' ? 'text-blue-600' : 'text-orange-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{event.title}</p>
                      <p className="text-xs text-muted-foreground">{event.date}</p>
                      <p className="text-xs text-muted-foreground">{event.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}