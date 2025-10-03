import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Clock, 
  Star,
  ArrowLeft,
  Download,
  Calendar,
  BarChart3,
  Award,
  Heart,
  CheckCircle,
  MessageCircle,
  Eye,
  Filter,
  Trophy,
  Zap,
  Globe
} from 'lucide-react';

interface VolunteerReportsPageProps {
  onNavigate: (page: string) => void;
}

export function VolunteerReportsPage({ onNavigate }: VolunteerReportsPageProps) {
  const [timeRange, setTimeRange] = useState('30d');
  const [programFilter, setProgramFilter] = useState('all');

  // Organization's volunteer program analytics
  const programStats = {
    totalVolunteers: 89,
    activeVolunteers: 23,
    totalTasks: 145,
    completedTasks: 138,
    totalHours: 856,
    averageRating: 4.9,
    completionRate: 95.2,
    responseTime: 1.8,
    volunteerRetention: 87.3,
    newVolunteersThisMonth: 12
  };

  // Volunteer performance data
  const topVolunteers = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: '/api/placeholder/40/40',
      tasksCompleted: 15,
      hoursContributed: 47.5,
      rating: 4.9,
      responseTime: '2 hours',
      joinDate: '2023-11-15',
      specialties: ['Design', 'Writing'],
      lastActive: '2 hours ago',
      reliability: 98
    },
    {
      id: '2',
      name: 'Alex Chen',
      avatar: '/api/placeholder/40/40',
      tasksCompleted: 12,
      hoursContributed: 38.2,
      rating: 4.8,
      responseTime: '4 hours',
      joinDate: '2023-10-20',
      specialties: ['Research', 'Data Analysis'],
      lastActive: '1 day ago',
      reliability: 94
    },
    {
      id: '3',
      name: 'Maria Garcia',
      avatar: '/api/placeholder/40/40',
      tasksCompleted: 11,
      hoursContributed: 33.5,
      rating: 5.0,
      responseTime: '1 hour',
      joinDate: '2023-12-01',
      specialties: ['Translation', 'Writing'],
      lastActive: '3 hours ago',
      reliability: 100
    },
    {
      id: '4',
      name: 'David Kim',
      avatar: '/api/placeholder/40/40',
      tasksCompleted: 10,
      hoursContributed: 31.8,
      rating: 4.7,
      responseTime: '6 hours',
      joinDate: '2023-09-10',
      specialties: ['Photography', 'Video'],
      lastActive: '5 hours ago',
      reliability: 89
    },
    {
      id: '5',
      name: 'Emily Rodriguez',
      avatar: '/api/placeholder/40/40',
      tasksCompleted: 9,
      hoursContributed: 28.3,
      rating: 4.8,
      responseTime: '3 hours',
      joinDate: '2023-11-08',
      specialties: ['Social Media', 'Marketing'],
      lastActive: '1 hour ago',
      reliability: 92
    }
  ];

  // Task category performance
  const taskCategories = [
    {
      category: 'Educational Content',
      totalTasks: 52,
      completedTasks: 50,
      avgRating: 4.9,
      avgCompletionTime: 2.3,
      volunteers: 34,
      completionRate: 96.2
    },
    {
      category: 'Research Projects',
      totalTasks: 28,
      completedTasks: 27,
      avgRating: 4.8,
      avgCompletionTime: 3.1,
      volunteers: 18,
      completionRate: 96.4
    },
    {
      category: 'Content Creation',
      totalTasks: 35,
      completedTasks: 33,
      avgRating: 4.7,
      avgCompletionTime: 1.8,
      volunteers: 22,
      completionRate: 94.3
    },
    {
      category: 'Community Outreach',
      totalTasks: 30,
      completedTasks: 28,
      avgRating: 4.9,
      avgCompletionTime: 2.0,
      volunteers: 15,
      completionRate: 93.3
    }
  ];

  // Monthly trends
  const monthlyTrends = [
    { month: 'Sep', volunteers: 15, tasks: 28, hours: 156 },
    { month: 'Oct', volunteers: 18, tasks: 32, hours: 198 },
    { month: 'Nov', volunteers: 21, tasks: 39, hours: 234 },
    { month: 'Dec', volunteers: 23, tasks: 46, hours: 268 },
    { month: 'Jan', volunteers: 23, tasks: 45, hours: 275 }
  ];

  // Volunteer feedback highlights
  const feedbackHighlights = [
    {
      volunteer: 'Sarah Johnson',
      rating: 5,
      comment: 'Exceptional work on the literacy poster design. Professional quality and delivered ahead of schedule.',
      taskTitle: 'Educational Poster Design',
      date: '2024-01-05'
    },
    {
      volunteer: 'Alex Chen',
      rating: 5,
      comment: 'Thorough research with great insights. The data analysis was exactly what we needed.',
      taskTitle: 'Community Impact Research',
      date: '2024-01-03'
    },
    {
      volunteer: 'Maria Garcia',
      rating: 5,
      comment: 'Perfect translation work. Culturally sensitive and linguistically accurate.',
      taskTitle: 'Website Content Translation',
      date: '2024-01-02'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-blue-500/5 rounded-3xl"></div>
          <div className="relative bg-white/80 backdrop-blur-sm border border-white/20 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <Button 
                  variant="ghost" 
                  onClick={() => onNavigate('organizer-dashboard')}
                  className="p-2"
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                    Volunteer Program Analytics
                  </h1>
                  <p className="text-lg text-muted-foreground mt-2">
                    Insights into your volunteer community performance and impact
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-40 bg-white/70">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 90 days</SelectItem>
                    <SelectItem value="1y">Last year</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-gradient-to-r from-emerald-600 to-blue-600">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-emerald-100 text-sm">Active Volunteers</p>
                      <p className="text-3xl font-bold">{programStats.activeVolunteers}</p>
                      <p className="text-emerald-100 text-sm">of {programStats.totalVolunteers} total</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Users className="h-8 w-8" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm">Completion Rate</p>
                      <p className="text-3xl font-bold">{programStats.completionRate}%</p>
                      <p className="text-blue-100 text-sm">{programStats.completedTasks}/{programStats.totalTasks} tasks</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Target className="h-8 w-8" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100 text-sm">Total Hours</p>
                      <p className="text-3xl font-bold">{programStats.totalHours}</p>
                      <p className="text-purple-100 text-sm">volunteer hours</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Clock className="h-8 w-8" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-amber-100 text-sm">Avg Rating</p>
                      <p className="text-3xl font-bold">{programStats.averageRating}</p>
                      <p className="text-amber-100 text-sm">organization rating</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Star className="h-8 w-8" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100 text-sm">Response Time</p>
                      <p className="text-3xl font-bold">{programStats.responseTime}h</p>
                      <p className="text-green-100 text-sm">average response</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Zap className="h-8 w-8" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Analytics Tabs */}
        <Tabs defaultValue="volunteers" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="volunteers">
              <Users className="h-4 w-4 mr-2" />
              Top Volunteers
            </TabsTrigger>
            <TabsTrigger value="performance">
              <BarChart3 className="h-4 w-4 mr-2" />
              Performance
            </TabsTrigger>
            <TabsTrigger value="categories">
              <Target className="h-4 w-4 mr-2" />
              Task Categories
            </TabsTrigger>
            <TabsTrigger value="feedback">
              <Heart className="h-4 w-4 mr-2" />
              Feedback
            </TabsTrigger>
          </TabsList>

          <TabsContent value="volunteers" className="space-y-8">
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-t-lg">
                <CardTitle className="flex items-center">
                  <Trophy className="h-5 w-5 mr-2 text-emerald-600" />
                  Top Performing Volunteers
                </CardTitle>
                <CardDescription>Your most valuable volunteer contributors</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  {topVolunteers.map((volunteer, index) => (
                    <div key={volunteer.id} className="p-6 rounded-xl bg-gradient-to-r from-white to-emerald-50/30 border border-emerald-100 hover:shadow-lg transition-all">
                      <div className="flex items-start space-x-4">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl font-bold text-emerald-600">#{index + 1}</span>
                          <Avatar className="h-16 w-16 ring-2 ring-emerald-100">
                            <AvatarImage src={volunteer.avatar} />
                            <AvatarFallback>{volunteer.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-xl font-semibold">{volunteer.name}</h4>
                            <div className="flex items-center space-x-2">
                              <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                                {volunteer.reliability}% reliable
                              </Badge>
                              <div className="flex items-center">
                                <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                                <span className="font-medium">{volunteer.rating}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div className="bg-white p-3 rounded-lg border border-emerald-100">
                              <p className="text-sm text-muted-foreground">Tasks Completed</p>
                              <p className="text-lg font-bold text-emerald-600">{volunteer.tasksCompleted}</p>
                            </div>
                            <div className="bg-white p-3 rounded-lg border border-blue-100">
                              <p className="text-sm text-muted-foreground">Hours Contributed</p>
                              <p className="text-lg font-bold text-blue-600">{volunteer.hoursContributed}</p>
                            </div>
                            <div className="bg-white p-3 rounded-lg border border-purple-100">
                              <p className="text-sm text-muted-foreground">Response Time</p>
                              <p className="text-lg font-bold text-purple-600">{volunteer.responseTime}</p>
                            </div>
                            <div className="bg-white p-3 rounded-lg border border-amber-100">
                              <p className="text-sm text-muted-foreground">Last Active</p>
                              <p className="text-lg font-bold text-amber-600">{volunteer.lastActive}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-muted-foreground">Specialties:</span>
                              {volunteer.specialties.map((specialty, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {specialty}
                                </Badge>
                              ))}
                            </div>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-2" />
                                View Profile
                              </Button>
                              <Button variant="outline" size="sm">
                                <MessageCircle className="h-4 w-4 mr-2" />
                                Message
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Monthly Trends */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
                    Monthly Performance Trends
                  </CardTitle>
                  <CardDescription>Volunteer activity over the past 5 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {monthlyTrends.map((month, index) => (
                      <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-white to-blue-50">
                        <span className="font-medium">{month.month} 2024</span>
                        <div className="flex items-center space-x-6 text-sm">
                          <div className="text-center">
                            <p className="font-bold text-emerald-600">{month.volunteers}</p>
                            <p className="text-muted-foreground">volunteers</p>
                          </div>
                          <div className="text-center">
                            <p className="font-bold text-blue-600">{month.tasks}</p>
                            <p className="text-muted-foreground">tasks</p>
                          </div>
                          <div className="text-center">
                            <p className="font-bold text-purple-600">{month.hours}</p>
                            <p className="text-muted-foreground">hours</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Key Performance Indicators */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2 text-amber-600" />
                    Key Performance Indicators
                  </CardTitle>
                  <CardDescription>Your organization's volunteer program health</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Volunteer Retention</span>
                        <span className="text-lg font-bold text-green-600">{programStats.volunteerRetention}%</span>
                      </div>
                      <div className="w-full bg-green-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Task Completion Rate</span>
                        <span className="text-lg font-bold text-blue-600">{programStats.completionRate}%</span>
                      </div>
                      <div className="w-full bg-blue-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Average Response Time</span>
                        <span className="text-lg font-bold text-purple-600">{programStats.responseTime} hours</span>
                      </div>
                      <div className="w-full bg-purple-200 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg">
                      <p className="font-medium mb-2">New Volunteers This Month</p>
                      <p className="text-2xl font-bold text-amber-600">{programStats.newVolunteersThisMonth}</p>
                      <p className="text-sm text-muted-foreground">+15% from last month</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="categories" className="space-y-8">
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2 text-blue-600" />
                  Task Category Performance
                </CardTitle>
                <CardDescription>Performance metrics across different task categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {taskCategories.map((category, index) => (
                    <div key={index} className="p-6 rounded-xl bg-gradient-to-r from-white to-slate-50 border border-slate-100 hover:shadow-md transition-all">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold">{category.category}</h4>
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          {category.completionRate}% completion
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        <div className="text-center p-3 bg-white rounded-lg border">
                          <p className="text-sm text-muted-foreground">Total Tasks</p>
                          <p className="text-xl font-bold text-blue-600">{category.totalTasks}</p>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg border">
                          <p className="text-sm text-muted-foreground">Completed</p>
                          <p className="text-xl font-bold text-green-600">{category.completedTasks}</p>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg border">
                          <p className="text-sm text-muted-foreground">Avg Rating</p>
                          <p className="text-xl font-bold text-amber-600">{category.avgRating}</p>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg border">
                          <p className="text-sm text-muted-foreground">Avg Time</p>
                          <p className="text-xl font-bold text-purple-600">{category.avgCompletionTime}d</p>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg border">
                          <p className="text-sm text-muted-foreground">Volunteers</p>
                          <p className="text-xl font-bold text-emerald-600">{category.volunteers}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="feedback" className="space-y-8">
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="h-5 w-5 mr-2 text-red-500" />
                  Recent Volunteer Feedback
                </CardTitle>
                <CardDescription>Highlights from volunteer task completions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {feedbackHighlights.map((feedback, index) => (
                    <div key={index} className="p-6 rounded-xl bg-gradient-to-r from-white to-green-50/30 border border-green-100">
                      <div className="flex items-start space-x-4">
                        <Avatar className="h-12 w-12 ring-2 ring-green-100">
                          <AvatarImage src={`/api/placeholder/48/48`} />
                          <AvatarFallback>{feedback.volunteer.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">{feedback.volunteer}</h4>
                            <div className="flex items-center space-x-2">
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < feedback.rating
                                        ? 'text-yellow-400 fill-current'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-muted-foreground">{feedback.date}</span>
                            </div>
                          </div>
                          <p className="text-sm font-medium text-blue-600 mb-2">{feedback.taskTitle}</p>
                          <p className="text-gray-700 italic">"{feedback.comment}"</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}