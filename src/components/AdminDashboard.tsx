import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Users, 
  Building2, 
  Target, 
  TrendingUp, 
  AlertTriangle,
  Shield,
  Eye,
  Ban,
  CheckCircle,
  Clock,
  MessageCircle,
  Star,
  Award,
  Calendar,
  Search,
  Filter,
  Download,
  Settings,
  Globe,
  Zap,
  Heart,
  BookOpen
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [userFilter, setUserFilter] = useState('all');

  // Platform Overview Stats
  const platformStats = {
    totalUsers: 15247,
    totalVolunteers: 12834,
    totalOrganizers: 2413,
    activeTasks: 1256,
    completedTasks: 8934,
    totalHours: 45782,
    successRate: 94.2,
    avgRating: 4.7
  };

  // Recent Activity
  const recentActivity = [
    {
      id: '1',
      type: 'user_registration',
      message: 'New volunteer registered: Sarah Chen',
      timestamp: '2 minutes ago',
      status: 'success',
      icon: Users
    },
    {
      id: '2',
      type: 'task_completed',
      message: 'Task completed: Educational poster design',
      timestamp: '15 minutes ago',
      status: 'success',
      icon: CheckCircle
    },
    {
      id: '3',
      type: 'report_flagged',
      message: 'Task flagged for review: Suspicious content',
      timestamp: '32 minutes ago',
      status: 'warning',
      icon: AlertTriangle
    },
    {
      id: '4',
      type: 'organization_verified',
      message: 'Organization verified: Green Future Initiative',
      timestamp: '1 hour ago',
      status: 'success',
      icon: Shield
    }
  ];

  // Pending Reviews
  const pendingReviews = [
    {
      id: '1',
      type: 'organization',
      title: 'Clean Ocean Project',
      description: 'Environmental organization seeking verification',
      submittedDate: '2024-01-07',
      priority: 'high',
      status: 'pending'
    },
    {
      id: '2',
      type: 'task',
      title: 'Cryptocurrency promotion task',
      description: 'Task flagged for potential violations',
      submittedDate: '2024-01-07',
      priority: 'high',
      status: 'flagged'
    },
    {
      id: '3',
      type: 'user',
      title: 'Account appeal from user: john_doe',
      description: 'User appealing account suspension',
      submittedDate: '2024-01-06',
      priority: 'medium',
      status: 'appeal'
    }
  ];

  // Top Performing Organizations
  const topOrganizations = [
    {
      id: '1',
      name: 'ReadForward Foundation',
      avatar: '/api/placeholder/40/40',
      totalTasks: 145,
      completedTasks: 138,
      avgRating: 4.9,
      totalVolunteers: 89,
      category: 'Education'
    },
    {
      id: '2',
      name: 'Green Earth Initiative',
      avatar: '/api/placeholder/40/40',
      totalTasks: 123,
      completedTasks: 115,
      avgRating: 4.8,
      totalVolunteers: 67,
      category: 'Environment'
    },
    {
      id: '3',
      name: 'Community Health Network',
      avatar: '/api/placeholder/40/40',
      totalTasks: 98,
      completedTasks: 94,
      avgRating: 4.7,
      totalVolunteers: 56,
      category: 'Health'
    }
  ];

  // System Health Metrics
  const systemHealth = {
    serverUptime: '99.9%',
    responseTime: '120ms',
    activeConnections: 3247,
    errorRate: '0.1%',
    lastBackup: '2 hours ago'
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'error': return 'text-red-600';
      default: return 'text-blue-600';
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Luxurious Header */}
        <div className="relative mb-12">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-3xl"></div>
          <div className="relative bg-white/80 backdrop-blur-sm border border-white/20 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-3">
                  Admin Dashboard
                </h1>
                <p className="text-lg text-muted-foreground">
                  Platform overview and administrative controls for Voluntrix
                </p>
              </div>
              <div className="flex space-x-3">
                <Button 
                  variant="outline" 
                  className="bg-white/50 backdrop-blur-sm border-white/30 hover:bg-white/70"
                  onClick={() => onNavigate('task-moderation')}
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Moderation
                </Button>
                <Button 
                  variant="outline"
                  className="bg-white/50 backdrop-blur-sm border-white/30 hover:bg-white/70"
                  onClick={() => onNavigate('admin-reports')}
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Analytics
                </Button>
                <Button className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm">Total Users</p>
                      <p className="text-3xl font-bold">{platformStats.totalUsers.toLocaleString()}</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Users className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-blue-100">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="text-sm">+12% this month</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100 text-sm">Active Tasks</p>
                      <p className="text-3xl font-bold">{platformStats.activeTasks.toLocaleString()}</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Target className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-green-100">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="text-sm">+8% this week</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100 text-sm">Total Hours</p>
                      <p className="text-3xl font-bold">{platformStats.totalHours.toLocaleString()}</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Clock className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-purple-100">
                    <Heart className="h-4 w-4 mr-1" />
                    <span className="text-sm">Community impact</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-amber-100 text-sm">Success Rate</p>
                      <p className="text-3xl font-bold">{platformStats.successRate}%</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Award className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-amber-100">
                    <Star className="h-4 w-4 mr-1" />
                    <span className="text-sm">Avg rating: {platformStats.avgRating}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Activity */}
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-white/20">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-t-lg">
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2 text-primary" />
                  Platform Activity
                </CardTitle>
                <CardDescription>Real-time platform events and activities</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4 p-4 rounded-xl bg-gradient-to-r from-white to-slate-50 border border-slate-100 hover:shadow-md transition-all">
                      <div className={`p-2 rounded-full ${
                        activity.status === 'success' ? 'bg-green-100' :
                        activity.status === 'warning' ? 'bg-yellow-100' :
                        'bg-blue-100'
                      }`}>
                        <activity.icon className={`h-5 w-5 ${getStatusColor(activity.status)}`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.message}</p>
                        <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Organizations */}
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-white/20">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2 text-green-600" />
                  Top Performing Organizations
                </CardTitle>
                <CardDescription>Organizations with highest impact and ratings</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {topOrganizations.map((org, index) => (
                    <div key={org.id} className="flex items-center space-x-4 p-4 rounded-xl bg-gradient-to-r from-white to-emerald-50/30 border border-emerald-100 hover:shadow-lg transition-all">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-primary">#{index + 1}</span>
                        <Avatar className="h-12 w-12 ring-2 ring-green-100">
                          <AvatarImage src={org.avatar} />
                          <AvatarFallback>{org.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{org.name}</h4>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                          <span>{org.completedTasks}/{org.totalTasks} tasks</span>
                          <span>•</span>
                          <div className="flex items-center">
                            <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                            {org.avgRating}
                          </div>
                          <span>•</span>
                          <span>{org.totalVolunteers} volunteers</span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {org.category}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Pending Reviews */}
            <Card className="bg-gradient-to-br from-orange-50 to-red-50 shadow-xl border-orange-100">
              <CardHeader>
                <CardTitle className="flex items-center text-orange-700">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Pending Reviews
                </CardTitle>
                <CardDescription>Items requiring immediate attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {pendingReviews.map((review) => (
                  <div key={review.id} className="p-4 bg-white rounded-xl border border-orange-100 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{review.title}</h4>
                      <Badge 
                        variant="outline" 
                        className={getPriorityColor(review.priority)}
                      >
                        {review.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{review.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{review.submittedDate}</span>
                      <div className="flex space-x-1">
                        <Button size="sm" variant="outline" className="h-7 text-xs">
                          Review
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                <Button 
                  variant="outline" 
                  className="w-full bg-white/50"
                  onClick={() => onNavigate('task-moderation')}
                >
                  View All Reviews
                </Button>
              </CardContent>
            </Card>

            {/* System Health */}
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 shadow-xl border-blue-100">
              <CardHeader>
                <CardTitle className="flex items-center text-blue-700">
                  <Zap className="h-5 w-5 mr-2" />
                  System Health
                </CardTitle>
                <CardDescription>Platform performance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-white rounded-lg border border-blue-100">
                    <p className="text-xs text-muted-foreground">Uptime</p>
                    <p className="text-lg font-bold text-green-600">{systemHealth.serverUptime}</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-blue-100">
                    <p className="text-xs text-muted-foreground">Response</p>
                    <p className="text-lg font-bold text-blue-600">{systemHealth.responseTime}</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-blue-100">
                    <p className="text-xs text-muted-foreground">Active Users</p>
                    <p className="text-lg font-bold text-purple-600">{systemHealth.activeConnections}</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-blue-100">
                    <p className="text-xs text-muted-foreground">Error Rate</p>
                    <p className="text-lg font-bold text-green-600">{systemHealth.errorRate}</p>
                  </div>
                </div>
                <div className="p-3 bg-white rounded-lg border border-blue-100">
                  <p className="text-xs text-muted-foreground">Last Backup</p>
                  <p className="font-medium">{systemHealth.lastBackup}</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 shadow-xl border-purple-100">
              <CardHeader>
                <CardTitle className="text-purple-700">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start bg-white/70 hover:bg-white border-purple-200"
                  onClick={() => onNavigate('task-moderation')}
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Task Moderation
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start bg-white/70 hover:bg-white border-purple-200"
                  onClick={() => onNavigate('admin-reports')}
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start bg-white/70 hover:bg-white border-purple-200"
                >
                  <Users className="h-4 w-4 mr-2" />
                  User Management
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start bg-white/70 hover:bg-white border-purple-200"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}