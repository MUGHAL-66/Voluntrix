import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Trophy, 
  Clock, 
  Users, 
  Heart, 
  Star, 
  Award, 
  Target,
  TrendingUp,
  Calendar,
  Share2,
  Download,
  BookOpen,
  Leaf,
  Zap,
  Gift,
  CheckCircle
} from 'lucide-react';

interface ImpactTrackerPageProps {
  onNavigate: (page: string) => void;
}

export function ImpactTrackerPage({ onNavigate }: ImpactTrackerPageProps) {
  const stats = {
    totalHours: 47.5,
    tasksCompleted: 12,
    organizationsHelped: 8,
    averageRating: 4.9,
    streak: 6,
    rank: 'Gold Volunteer'
  };

  const badges = [
    {
      id: 'first-task',
      name: 'First Steps',
      description: 'Completed your first volunteer task',
      icon: Star,
      earned: true,
      earnedDate: '2023-12-20',
      rarity: 'common'
    },
    {
      id: 'education-expert',
      name: 'Education Champion',
      description: 'Completed 5 education-related tasks',
      icon: BookOpen,
      earned: true,
      earnedDate: '2023-12-28',
      rarity: 'uncommon'
    },
    {
      id: 'time-master',
      name: 'Time Master',
      description: 'Logged 40+ volunteer hours',
      icon: Clock,
      earned: true,
      earnedDate: '2024-01-05',
      rarity: 'rare'
    },
    {
      id: 'eco-warrior',
      name: 'Eco Warrior',
      description: 'Complete 3 environmental tasks',
      icon: Leaf,
      earned: false,
      progress: 2,
      total: 3,
      rarity: 'uncommon'
    },
    {
      id: 'community-builder',
      name: 'Community Builder',
      description: 'Help 10 different organizations',
      icon: Users,
      earned: false,
      progress: 8,
      total: 10,
      rarity: 'epic'
    },
    {
      id: 'speed-demon',
      name: 'Lightning Fast',
      description: 'Complete 5 tasks in one week',
      icon: Zap,
      earned: false,
      progress: 0,
      total: 5,
      rarity: 'legendary'
    }
  ];

  const causes = [
    {
      name: 'Education',
      hours: 20,
      tasks: 5,
      color: 'bg-blue-500',
      icon: BookOpen
    },
    {
      name: 'Community',
      hours: 15.5,
      tasks: 4,
      color: 'bg-purple-500',
      icon: Users
    },
    {
      name: 'Health',
      hours: 8,
      tasks: 2,
      color: 'bg-red-500',
      icon: Heart
    },
    {
      name: 'Environment',
      hours: 4,
      tasks: 1,
      color: 'bg-green-600',
      icon: Leaf
    }
  ];

  const milestones = [
    {
      title: '50 Hours Milestone',
      description: 'Complete 50 hours of volunteering',
      currentValue: 47.5,
      targetValue: 50,
      reward: 'Special recognition badge',
      progress: 95
    },
    {
      title: 'Perfect Rating Streak',
      description: 'Maintain 5-star rating for 10 tasks',
      currentValue: 6,
      targetValue: 10,
      reward: 'Featured volunteer status',
      progress: 60
    },
    {
      title: 'Monthly Champion',
      description: 'Complete 15 tasks this month',
      currentValue: 4,
      targetValue: 15,
      reward: 'Priority task access',
      progress: 27
    }
  ];

  const recentActivity = [
    {
      type: 'badge_earned',
      title: 'Earned "Time Master" badge',
      description: 'For logging 40+ volunteer hours',
      date: '2024-01-05',
      icon: Award
    },
    {
      type: 'task_completed',
      title: 'Completed health awareness task',
      description: 'Wellness for All - 2.5 hours',
      date: '2024-01-04',
      icon: CheckCircle
    },
    {
      type: 'rating_received',
      title: 'Received 5-star rating',
      description: 'From ReadForward Foundation',
      date: '2024-01-03',
      icon: Star
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-300 bg-gray-50';
      case 'uncommon': return 'border-green-300 bg-green-50';
      case 'rare': return 'border-blue-300 bg-blue-50';
      case 'epic': return 'border-purple-300 bg-purple-50';
      case 'legendary': return 'border-yellow-300 bg-yellow-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  const getRarityTextColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-600';
      case 'uncommon': return 'text-green-600';
      case 'rare': return 'text-blue-600';
      case 'epic': return 'text-purple-600';
      case 'legendary': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Impact Tracker</h1>
            <p className="text-muted-foreground">
              Track your volunteer journey and celebrate your achievements.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Share2 className="h-4 w-4 mr-2" />
              Share Impact
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download Report
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
          <Card className="lg:col-span-2">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <p className="text-3xl font-bold">{stats.totalHours}</p>
                  <p className="text-muted-foreground">Hours Volunteered</p>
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
                  <p className="text-2xl font-bold">{stats.tasksCompleted}</p>
                  <p className="text-sm text-muted-foreground">Tasks</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.organizationsHelped}</p>
                  <p className="text-sm text-muted-foreground">Orgs Helped</p>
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
                <div className="bg-green-100 p-3 rounded-full mr-4">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.streak}</p>
                  <p className="text-sm text-muted-foreground">Day Streak</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Volunteer Rank */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 p-4 rounded-full">
                  <Trophy className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{stats.rank}</h3>
                  <p className="text-muted-foreground">You're in the top 15% of volunteers!</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                Next: Platinum (15 more hours)
              </Badge>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Causes Breakdown */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Impact by Cause</CardTitle>
              <CardDescription>
                See how your volunteer efforts are distributed across different causes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {causes.map((cause, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`${cause.color} p-2 rounded-lg`}>
                        <cause.icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{cause.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {cause.tasks} tasks completed
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{cause.hours}h</p>
                      <p className="text-sm text-muted-foreground">
                        {Math.round((cause.hours / stats.totalHours) * 100)}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <div className="bg-primary/10 p-2 rounded-full flex-shrink-0">
                    <activity.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{activity.title}</p>
                    <p className="text-xs text-muted-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.date}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Milestones */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Current Milestones</CardTitle>
            <CardDescription>
              Track your progress toward achieving new goals
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {milestones.map((milestone, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{milestone.title}</h4>
                    <Gift className="h-5 w-5 text-secondary" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {milestone.description}
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{milestone.currentValue} / {milestone.targetValue}</span>
                      <span>{milestone.progress}%</span>
                    </div>
                    <Progress value={milestone.progress} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      🎁 Reward: {milestone.reward}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Badges Collection */}
        <Card>
          <CardHeader>
            <CardTitle>Achievement Badges</CardTitle>
            <CardDescription>
              Collect badges as you reach new milestones in your volunteer journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {badges.map((badge) => (
                <div 
                  key={badge.id} 
                  className={`p-4 border-2 rounded-lg transition-all ${
                    badge.earned 
                      ? `${getRarityColor(badge.rarity)} border-solid` 
                      : 'border-dashed border-gray-200 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`p-3 rounded-full ${
                      badge.earned 
                        ? 'bg-primary text-white' 
                        : 'bg-gray-200 text-gray-400'
                    }`}>
                      <badge.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-semibold ${
                        badge.earned ? getRarityTextColor(badge.rarity) : 'text-gray-400'
                      }`}>
                        {badge.name}
                      </h4>
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${
                          badge.earned ? getRarityTextColor(badge.rarity) : 'text-gray-400'
                        }`}
                      >
                        {badge.rarity}
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {badge.description}
                  </p>
                  
                  {badge.earned ? (
                    <div className="flex items-center text-xs text-green-600">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Earned on {badge.earnedDate}
                    </div>
                  ) : badge.progress !== undefined ? (
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Progress</span>
                        <span>{badge.progress} / {badge.total}</span>
                      </div>
                      <Progress 
                        value={(badge.progress / badge.total) * 100} 
                        className="h-1"
                      />
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400">Not started</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}