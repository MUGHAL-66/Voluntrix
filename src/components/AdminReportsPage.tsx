import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Clock, 
  Globe,
  ArrowLeft,
  Download,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Award,
  Building2,
  Star,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Heart
} from 'lucide-react';

interface AdminReportsPageProps {
  onNavigate: (page: string) => void;
}

export function AdminReportsPage({ onNavigate }: AdminReportsPageProps) {
  const [timeRange, setTimeRange] = useState('30d');
  const [reportType, setReportType] = useState('overview');

  // Analytics Data
  const analytics = {
    overview: {
      totalUsers: 15247,
      newUsersThisMonth: 1834,
      userGrowthRate: 12.4,
      totalTasks: 10190,
      completedTasks: 8934,
      taskCompletionRate: 87.7,
      totalHours: 45782,
      averageTaskTime: 3.2,
      platformRevenue: 0, // Free platform
      satisfactionScore: 4.7
    },
    userMetrics: {
      volunteers: 12834,
      organizations: 2413,
      dailyActiveUsers: 3247,
      weeklyActiveUsers: 8934,
      monthlyActiveUsers: 12456,
      retentionRate30d: 76.3,
      retentionRate90d: 58.7
    },
    taskMetrics: {
      tasksPosted: 10190,
      tasksCompleted: 8934,
      tasksInProgress: 1256,
      averageApplications: 8.4,
      averageCompletionTime: 2.8,
      taskCategories: [
        { name: 'Education', count: 2847, percentage: 28 },
        { name: 'Community', count: 2338, percentage: 23 },
        { name: 'Environment', count: 1834, percentage: 18 },
        { name: 'Health', count: 1528, percentage: 15 },
        { name: 'Technology', count: 917, percentage: 9 },
        { name: 'Arts & Culture', count: 726, percentage: 7 }
      ]
    },
    geographicData: [
      { region: 'North America', users: 6847, tasks: 4234, percentage: 45 },
      { region: 'Europe', users: 4523, tasks: 2876, percentage: 30 },
      { region: 'Asia', users: 2456, tasks: 1654, percentage: 16 },
      { region: 'South America', users: 987, tasks: 623, percentage: 6 },
      { region: 'Africa', users: 434, tasks: 287, percentage: 3 }
    ]
  };

  const topOrganizations = [
    {
      rank: 1,
      name: 'ReadForward Foundation',
      totalTasks: 145,
      completedTasks: 138,
      volunteers: 89,
      rating: 4.9,
      category: 'Education',
      growth: '+23%'
    },
    {
      rank: 2,
      name: 'Green Earth Initiative',
      totalTasks: 123,
      completedTasks: 115,
      volunteers: 67,
      rating: 4.8,
      category: 'Environment',
      growth: '+18%'
    },
    {
      rank: 3,
      name: 'Community Health Network',
      totalTasks: 98,
      completedTasks: 94,
      volunteers: 56,
      rating: 4.7,
      category: 'Health',
      growth: '+15%'
    },
    {
      rank: 4,
      name: 'Tech for Good',
      totalTasks: 87,
      completedTasks: 82,
      volunteers: 45,
      rating: 4.8,
      category: 'Technology',
      growth: '+31%'
    },
    {
      rank: 5,
      name: 'Arts Access Alliance',
      totalTasks: 76,
      completedTasks: 71,
      volunteers: 38,
      rating: 4.6,
      category: 'Arts & Culture',
      growth: '+12%'
    }
  ];

  const platformTrends = [
    {
      metric: 'User Registration',
      thisMonth: 1834,
      lastMonth: 1456,
      change: '+26%',
      trend: 'up'
    },
    {
      metric: 'Task Completion Rate',
      thisMonth: 87.7,
      lastMonth: 84.2,
      change: '+4.2%',
      trend: 'up'
    },
    {
      metric: 'Average Rating',
      thisMonth: 4.7,
      lastMonth: 4.6,
      change: '+2.2%',
      trend: 'up'
    },
    {
      metric: 'Response Time',
      thisMonth: 2.3,
      lastMonth: 2.8,
      change: '-17.9%',
      trend: 'down'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-3xl"></div>
          <div className="relative bg-white/80 backdrop-blur-sm border border-white/20 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <Button 
                  variant="ghost" 
                  onClick={() => onNavigate('admin-dashboard')}
                  className="p-2"
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Platform Analytics
                  </h1>
                  <p className="text-lg text-muted-foreground mt-2">
                    Comprehensive insights and performance metrics for Voluntrix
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
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-emerald-100 text-sm">Total Users</p>
                      <p className="text-3xl font-bold">{analytics.overview.totalUsers.toLocaleString()}</p>
                      <p className="text-emerald-100 text-sm mt-1">+{analytics.overview.userGrowthRate}% growth</p>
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
                      <p className="text-blue-100 text-sm">Task Success Rate</p>
                      <p className="text-3xl font-bold">{analytics.overview.taskCompletionRate}%</p>
                      <p className="text-blue-100 text-sm mt-1">of tasks completed</p>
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
                      <p className="text-purple-100 text-sm">Total Impact Hours</p>
                      <p className="text-3xl font-bold">{analytics.overview.totalHours.toLocaleString()}</p>
                      <p className="text-purple-100 text-sm mt-1">community hours</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Heart className="h-8 w-8" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-amber-100 text-sm">Platform Rating</p>
                      <p className="text-3xl font-bold">{analytics.overview.satisfactionScore}</p>
                      <p className="text-amber-100 text-sm mt-1">user satisfaction</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Star className="h-8 w-8" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Analytics Tabs */}
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="overview">
              <BarChart3 className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="users">
              <Users className="h-4 w-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger value="tasks">
              <Target className="h-4 w-4 mr-2" />
              Tasks
            </TabsTrigger>
            <TabsTrigger value="geographic">
              <Globe className="h-4 w-4 mr-2" />
              Geographic
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Platform Trends */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
                    Platform Trends
                  </CardTitle>
                  <CardDescription>Month-over-month performance metrics</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    {platformTrends.map((trend, index) => (
                      <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-white to-slate-50">
                        <div>
                          <h4 className="font-semibold">{trend.metric}</h4>
                          <p className="text-2xl font-bold text-blue-600">
                            {typeof trend.thisMonth === 'number' && trend.thisMonth > 100 
                              ? trend.thisMonth.toLocaleString() 
                              : trend.thisMonth}
                            {trend.metric.includes('Rate') || trend.metric.includes('Rating') ? '' : ''}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge 
                            variant="secondary" 
                            className={trend.trend === 'up' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                          >
                            {trend.change}
                          </Badge>
                          <p className="text-sm text-muted-foreground mt-1">vs last month</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Organizations */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2 text-emerald-600" />
                    Top Performing Organizations
                  </CardTitle>
                  <CardDescription>Organizations ranked by impact and performance</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {topOrganizations.slice(0, 5).map((org) => (
                      <div key={org.rank} className="flex items-center space-x-4 p-4 rounded-xl bg-gradient-to-r from-white to-emerald-50/30 hover:shadow-md transition-all">
                        <div className="text-2xl font-bold text-emerald-600 w-8">
                          #{org.rank}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{org.name}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>{org.completedTasks}/{org.totalTasks} tasks</span>
                            <span>•</span>
                            <div className="flex items-center">
                              <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                              {org.rating}
                            </div>
                            <span>•</span>
                            <span>{org.volunteers} volunteers</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary" className="mb-1">
                            {org.category}
                          </Badge>
                          <p className="text-sm font-medium text-green-600">{org.growth}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* User Stats */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle>User Distribution</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Volunteers</span>
                      <span className="font-bold">{analytics.userMetrics.volunteers.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '84%' }}></div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span>Organizations</span>
                      <span className="font-bold">{analytics.userMetrics.organizations.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-secondary h-2 rounded-full" style={{ width: '16%' }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Activity Metrics */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle>User Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Daily Active</p>
                      <p className="text-2xl font-bold text-blue-600">{analytics.userMetrics.dailyActiveUsers.toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Weekly Active</p>
                      <p className="text-2xl font-bold text-green-600">{analytics.userMetrics.weeklyActiveUsers.toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Monthly Active</p>
                      <p className="text-2xl font-bold text-purple-600">{analytics.userMetrics.monthlyActiveUsers.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Retention Rates */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle>User Retention</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span>30-day retention</span>
                        <span className="font-bold">{analytics.userMetrics.retentionRate30d}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '76%' }}></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span>90-day retention</span>
                        <span className="font-bold">{analytics.userMetrics.retentionRate90d}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '59%' }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tasks" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Task Categories */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChart className="h-5 w-5 mr-2" />
                    Task Categories
                  </CardTitle>
                  <CardDescription>Distribution of tasks by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analytics.taskMetrics.taskCategories.map((category, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-4 h-4 rounded-full"
                            style={{ 
                              backgroundColor: [
                                '#4CAF50', '#2196F3', '#FF9800', '#F44336', '#9C27B0', '#607D8B'
                              ][index] 
                            }}
                          ></div>
                          <span>{category.name}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-bold">{category.count}</span>
                          <span className="text-sm text-muted-foreground ml-2">({category.percentage}%)</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Task Performance */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    Task Performance
                  </CardTitle>
                  <CardDescription>Key task metrics and performance indicators</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 rounded-lg text-center">
                        <p className="text-sm text-muted-foreground">Completion Rate</p>
                        <p className="text-2xl font-bold text-green-600">{analytics.overview.taskCompletionRate}%</p>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg text-center">
                        <p className="text-sm text-muted-foreground">Avg Applications</p>
                        <p className="text-2xl font-bold text-blue-600">{analytics.taskMetrics.averageApplications}</p>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-purple-50 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground">Avg Completion Time</p>
                      <p className="text-2xl font-bold text-purple-600">{analytics.taskMetrics.averageCompletionTime} days</p>
                    </div>
                    
                    <div className="p-4 bg-amber-50 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground">Total Tasks Posted</p>
                      <p className="text-2xl font-bold text-amber-600">{analytics.taskMetrics.tasksPosted.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="geographic" className="space-y-8">
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Geographic Distribution
                </CardTitle>
                <CardDescription>Platform usage by geographic region</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {analytics.geographicData.map((region, index) => (
                    <div key={index} className="p-6 rounded-xl bg-gradient-to-r from-white to-blue-50 border border-blue-100">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold">{region.region}</h4>
                        <Badge variant="secondary">{region.percentage}% of total</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Users</p>
                          <p className="text-2xl font-bold text-blue-600">{region.users.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Tasks</p>
                          <p className="text-2xl font-bold text-green-600">{region.tasks.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500" 
                            style={{ width: `${region.percentage}%` }}
                          ></div>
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