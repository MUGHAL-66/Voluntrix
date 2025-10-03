import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Plus, 
  Users, 
  Clock, 
  CheckCircle, 
  TrendingUp,
  Eye,
  MessageCircle,
  Edit,
  Star,
  Calendar,
  Target
} from 'lucide-react';

interface OrganizerDashboardProps {
  onNavigate: (page: string) => void;
}

export function OrganizerDashboard({ onNavigate }: OrganizerDashboardProps) {
  const [showNewTaskForm, setShowNewTaskForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    category: '',
    timeCommitment: '',
    skills: '',
    description: '',
    deadline: '',
    urgency: 'medium'
  });

  const stats = {
    activeVolunteers: 23,
    totalTasks: 8,
    completedTasks: 5,
    averageRating: 4.8,
    totalHours: 126,
    applicants: 45
  };

  const recentTasks = [
    {
      id: '1',
      title: 'Educational poster design for literacy program',
      category: 'Design',
      status: 'active',
      applicants: 12,
      deadline: '2024-01-15',
      priority: 'high',
      volunteer: {
        name: 'Sarah Johnson',
        avatar: '/api/placeholder/32/32',
        rating: 4.9
      }
    },
    {
      id: '2',
      title: 'Social media content for awareness campaign',
      category: 'Marketing',
      status: 'review',
      applicants: 8,
      deadline: '2024-01-12',
      priority: 'medium'
    },
    {
      id: '3',
      title: 'Website content translation',
      category: 'Translation',
      status: 'completed',
      applicants: 5,
      deadline: '2024-01-08',
      priority: 'low',
      volunteer: {
        name: 'Maria Garcia',
        avatar: '/api/placeholder/32/32',
        rating: 5.0
      }
    }
  ];

  const pendingApplications = [
    {
      id: '1',
      volunteer: {
        name: 'Alex Chen',
        avatar: '/api/placeholder/40/40',
        rating: 4.7,
        skills: ['Research', 'Writing'],
        completedTasks: 15
      },
      task: 'Research project on community outreach',
      appliedDate: '2024-01-05',
      message: 'I have extensive experience in community research and would love to help with this project.'
    },
    {
      id: '2',
      volunteer: {
        name: 'Jamie Smith',
        avatar: '/api/placeholder/40/40',
        rating: 4.9,
        skills: ['Design', 'Photography'],
        completedTasks: 22
      },
      task: 'Event photography for fundraiser',
      appliedDate: '2024-01-04',
      message: 'Professional photographer with experience in nonprofit events. Available on the requested dates.'
    }
  ];

  const handleCreateTask = () => {
    // In real app, this would submit to backend
    setShowNewTaskForm(false);
    setNewTask({
      title: '',
      category: '',
      timeCommitment: '',
      skills: '',
      description: '',
      deadline: '',
      urgency: 'medium'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'review': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'completed': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Organization Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back, ReadForward Foundation! Manage your volunteer opportunities.
            </p>
          </div>
          <Button onClick={() => setShowNewTaskForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Post New Task
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.activeVolunteers}</p>
                  <p className="text-sm text-muted-foreground">Active Volunteers</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-secondary/10 p-3 rounded-full mr-4">
                  <Target className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.totalTasks}</p>
                  <p className="text-sm text-muted-foreground">Total Tasks</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-full mr-4">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.completedTasks}</p>
                  <p className="text-sm text-muted-foreground">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-yellow-100 p-3 rounded-full mr-4">
                  <Star className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.averageRating}</p>
                  <p className="text-sm text-muted-foreground">Avg Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.totalHours}</p>
                  <p className="text-sm text-muted-foreground">Total Hours</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-purple-100 p-3 rounded-full mr-4">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.applicants}</p>
                  <p className="text-sm text-muted-foreground">Applicants</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* New Task Form */}
            {showNewTaskForm && (
              <Card>
                <CardHeader>
                  <CardTitle>Post New Volunteer Task</CardTitle>
                  <CardDescription>
                    Create a new opportunity for volunteers to help your organization
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Task Title</Label>
                    <Input
                      id="title"
                      value={newTask.title}
                      onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                      placeholder="Brief, clear title for your task"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select 
                        value={newTask.category} 
                        onValueChange={(value) => setNewTask({...newTask, category: value})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="education">Education</SelectItem>
                          <SelectItem value="health">Health</SelectItem>
                          <SelectItem value="environment">Environment</SelectItem>
                          <SelectItem value="community">Community</SelectItem>
                          <SelectItem value="design">Design</SelectItem>
                          <SelectItem value="writing">Writing</SelectItem>
                          <SelectItem value="research">Research</SelectItem>
                          <SelectItem value="marketing">Marketing</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timeCommitment">Time Commitment</Label>
                      <Select 
                        value={newTask.timeCommitment} 
                        onValueChange={(value) => setNewTask({...newTask, timeCommitment: value})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select time needed" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1 hour">1 hour</SelectItem>
                          <SelectItem value="2 hours">2 hours</SelectItem>
                          <SelectItem value="3 hours">3 hours</SelectItem>
                          <SelectItem value="4 hours">4 hours</SelectItem>
                          <SelectItem value="5+ hours">5+ hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="deadline">Deadline</Label>
                      <Input
                        id="deadline"
                        type="date"
                        value={newTask.deadline}
                        onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="urgency">Priority</Label>
                      <Select 
                        value={newTask.urgency} 
                        onValueChange={(value) => setNewTask({...newTask, urgency: value})}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="skills">Required Skills</Label>
                    <Input
                      id="skills"
                      value={newTask.skills}
                      onChange={(e) => setNewTask({...newTask, skills: e.target.value})}
                      placeholder="e.g. Design, Adobe Illustrator, Creative writing"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Task Description</Label>
                    <Textarea
                      id="description"
                      rows={4}
                      value={newTask.description}
                      onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                      placeholder="Provide detailed information about the task, requirements, and expected deliverables..."
                    />
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={handleCreateTask}>
                      Create Task
                    </Button>
                    <Button variant="outline" onClick={() => setShowNewTaskForm(false)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Recent Tasks */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Tasks</CardTitle>
                  <Button 
                    variant="outline" 
                    onClick={() => onNavigate('task-management')}
                  >
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTasks.map((task) => (
                    <div key={task.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold mb-1">{task.title}</h4>
                          <p className="text-sm text-muted-foreground">{task.category}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Badge 
                            variant="outline" 
                            className={getStatusColor(task.status)}
                          >
                            {task.status}
                          </Badge>
                          <Badge 
                            variant="outline" 
                            className={getPriorityColor(task.priority)}
                          >
                            {task.priority}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {task.applicants} applicants
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            Due {task.deadline}
                          </div>
                        </div>
                      </div>

                      {task.volunteer && (
                        <div className="flex items-center justify-between bg-green-50 p-3 rounded-lg mb-3">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={task.volunteer.avatar} />
                              <AvatarFallback>{task.volunteer.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">{task.volunteer.name}</p>
                              <div className="flex items-center">
                                <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                                <span className="text-xs">{task.volunteer.rating}</span>
                              </div>
                            </div>
                          </div>
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            Assigned
                          </Badge>
                        </div>
                      )}

                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Message
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pending Applications */}
            <Card>
              <CardHeader>
                <CardTitle>Pending Applications</CardTitle>
                <CardDescription>
                  Review and respond to volunteer applications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {pendingApplications.map((application) => (
                  <div key={application.id} className="p-4 border rounded-lg">
                    <div className="flex items-start space-x-3 mb-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={application.volunteer.avatar} />
                        <AvatarFallback>{application.volunteer.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-medium">{application.volunteer.name}</h4>
                        <div className="flex items-center mb-1">
                          <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                          <span className="text-xs">{application.volunteer.rating}</span>
                          <span className="text-xs text-muted-foreground ml-2">
                            {application.volunteer.completedTasks} tasks
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {application.volunteer.skills.map((skill, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <p className="text-sm font-medium mb-1">{application.task}</p>
                    <p className="text-xs text-muted-foreground mb-3">
                      Applied {application.appliedDate}
                    </p>
                    <p className="text-sm text-muted-foreground mb-3 italic">
                      "{application.message}"
                    </p>

                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1">
                        Accept
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        Interview
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('volunteer-reports')}
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('messages')}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Messages
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Volunteer Directory
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}