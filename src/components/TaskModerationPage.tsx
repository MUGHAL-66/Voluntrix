import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Flag, 
  MessageCircle,
  Clock,
  Shield,
  User,
  Building2,
  ArrowLeft,
  Search,
  Filter,
  Ban,
  AlertCircle,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';

interface TaskModerationPageProps {
  onNavigate: (page: string) => void;
}

export function TaskModerationPage({ onNavigate }: TaskModerationPageProps) {
  const [selectedFilter, setSelectedFilter] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const moderationItems = {
    pending: [
      {
        id: '1',
        type: 'task',
        title: 'Make money fast - Easy online work!',
        organization: 'QuickCash Solutions',
        submittedBy: 'john_organizer',
        submittedDate: '2024-01-07',
        priority: 'high',
        flagReason: 'Suspicious content - potential scam',
        flaggedBy: 'automated_system',
        content: 'Earn $500 per day working from home! No experience needed. Just click on ads and get paid instantly. Sign up now with your credit card information.',
        status: 'flagged'
      },
      {
        id: '2',
        type: 'organization',
        title: 'Crypto Investment Education',
        organization: 'Blockchain Future Ltd',
        submittedBy: 'crypto_ed_org',
        submittedDate: '2024-01-07',
        priority: 'high',
        flagReason: 'Potentially misleading financial advice',
        flaggedBy: 'community_reports',
        content: 'Educational organization focused on teaching cryptocurrency investment strategies. Our volunteers help create content about guaranteed returns on crypto investments.',
        status: 'under_review'
      },
      {
        id: '3',
        type: 'user',
        title: 'User behavior review: sarah_volunteer',
        organization: null,
        submittedBy: 'sarah_volunteer',
        submittedDate: '2024-01-06',
        priority: 'medium',
        flagReason: 'Multiple incomplete tasks without communication',
        flaggedBy: 'organizer_reports',
        content: 'User has accepted 5 tasks in the past month but completed none. No communication with organizers.',
        status: 'pending'
      },
      {
        id: '4',
        type: 'task',
        title: 'Political campaign volunteer recruitment',
        organization: 'Citizens for Change',
        submittedBy: 'campaign_org',
        submittedDate: '2024-01-06',
        priority: 'medium',
        flagReason: 'Political content against platform guidelines',
        flaggedBy: 'user_reports',
        content: 'Help us campaign for candidate X in the upcoming election. Distribute flyers and make phone calls to voters.',
        status: 'flagged'
      }
    ],
    approved: [
      {
        id: '5',
        type: 'task',
        title: 'Educational poster design for literacy program',
        organization: 'ReadForward Foundation',
        reviewedBy: 'admin_jane',
        reviewedDate: '2024-01-07',
        moderationNote: 'Legitimate educational content, verified organization',
        status: 'approved'
      },
      {
        id: '6',
        type: 'organization',
        title: 'Green Earth Initiative',
        organization: 'Green Earth Initiative',
        reviewedBy: 'admin_mike',
        reviewedDate: '2024-01-06',
        moderationNote: 'Verified environmental non-profit with proper documentation',
        status: 'approved'
      }
    ],
    rejected: [
      {
        id: '7',
        type: 'task',
        title: 'Get rich quick scheme promotion',
        organization: 'Money Masters LLC',
        reviewedBy: 'admin_sarah',
        reviewedDate: '2024-01-05',
        moderationNote: 'Clearly fraudulent content, organization banned',
        rejectionReason: 'Fraudulent/scam content',
        status: 'rejected'
      }
    ]
  };

  const stats = {
    pending: moderationItems.pending.length,
    approved: moderationItems.approved.length,
    rejected: moderationItems.rejected.length,
    totalThisWeek: 47,
    averageTime: '2.3 hours'
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'task': return <AlertTriangle className="h-5 w-5" />;
      case 'organization': return <Building2 className="h-5 w-5" />;
      case 'user': return <User className="h-5 w-5" />;
      default: return <Flag className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'task': return 'bg-blue-100 text-blue-800';
      case 'organization': return 'bg-purple-100 text-purple-800';
      case 'user': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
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

  const handleApprove = (itemId: string) => {
    // In real app, this would update the backend
    console.log('Approved item:', itemId);
  };

  const handleReject = (itemId: string) => {
    // In real app, this would update the backend
    console.log('Rejected item:', itemId);
  };

  const ModerationCard = ({ item }: { item: any }) => (
    <Card className="hover:shadow-lg transition-all border-l-4 border-l-orange-400">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-full ${getTypeColor(item.type)}`}>
              {getTypeIcon(item.type)}
            </div>
            <div>
              <CardTitle className="text-lg">{item.title}</CardTitle>
              {item.organization && (
                <CardDescription className="mt-1">{item.organization}</CardDescription>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className={getPriorityColor(item.priority)}>
              {item.priority} priority
            </Badge>
            <Badge variant="secondary" className={getTypeColor(item.type)}>
              {item.type}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Flag Information */}
          {item.flagReason && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <Flag className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <p className="font-medium text-red-800">{item.flagReason}</p>
                  <p className="text-sm text-red-600 mt-1">Flagged by: {item.flaggedBy}</p>
                </div>
              </div>
            </div>
          )}

          {/* Content Preview */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium mb-2">Content:</h4>
            <p className="text-sm text-gray-700">{item.content}</p>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div>
              <span className="font-medium">Submitted by:</span> {item.submittedBy}
            </div>
            <div>
              <span className="font-medium">Date:</span> {item.submittedDate}
            </div>
          </div>

          {/* Actions for pending items */}
          {item.status === 'flagged' || item.status === 'pending' || item.status === 'under_review' ? (
            <div className="flex space-x-3 pt-4 border-t">
              <Button 
                size="sm" 
                className="bg-green-600 hover:bg-green-700"
                onClick={() => handleApprove(item.id)}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Approve
              </Button>
              <Button 
                size="sm" 
                variant="destructive"
                onClick={() => handleReject(item.id)}
              >
                <XCircle className="h-4 w-4 mr-2" />
                Reject
              </Button>
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                Details
              </Button>
              <Button variant="outline" size="sm">
                <MessageCircle className="h-4 w-4 mr-2" />
                Contact
              </Button>
            </div>
          ) : (
            /* Reviewed items info */
            <div className="pt-4 border-t">
              <div className="text-sm text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>Reviewed by: {item.reviewedBy}</span>
                  <span>{item.reviewedDate}</span>
                </div>
                {item.moderationNote && (
                  <p className="mt-2 font-medium">Note: {item.moderationNote}</p>
                )}
                {item.rejectionReason && (
                  <p className="mt-2 font-medium text-red-600">Reason: {item.rejectionReason}</p>
                )}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-orange-500/5 rounded-3xl"></div>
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
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                    Content Moderation
                  </h1>
                  <p className="text-lg text-muted-foreground mt-2">
                    Review and moderate platform content for quality and safety
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Average Review Time</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.averageTime}</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white border-0">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-red-100 text-sm">Pending Review</p>
                      <p className="text-2xl font-bold">{stats.pending}</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-red-200" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100 text-sm">Approved</p>
                      <p className="text-2xl font-bold">{stats.approved}</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-200" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-gray-500 to-gray-600 text-white border-0">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-100 text-sm">Rejected</p>
                      <p className="text-2xl font-bold">{stats.rejected}</p>
                    </div>
                    <XCircle className="h-8 w-8 text-gray-200" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm">This Week</p>
                      <p className="text-2xl font-bold">{stats.totalThisWeek}</p>
                    </div>
                    <Clock className="h-8 w-8 text-blue-200" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search content, organizations, or users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/80 backdrop-blur-sm"
            />
          </div>
          <Select value={selectedFilter} onValueChange={setSelectedFilter}>
            <SelectTrigger className="w-full sm:w-48 bg-white/80 backdrop-blur-sm">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Items</SelectItem>
              <SelectItem value="task">Tasks Only</SelectItem>
              <SelectItem value="organization">Organizations Only</SelectItem>
              <SelectItem value="user">Users Only</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="pending" className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4" />
              <span>Pending ({stats.pending})</span>
            </TabsTrigger>
            <TabsTrigger value="approved" className="flex items-center space-x-2">
              <ThumbsUp className="h-4 w-4" />
              <span>Approved ({stats.approved})</span>
            </TabsTrigger>
            <TabsTrigger value="rejected" className="flex items-center space-x-2">
              <ThumbsDown className="h-4 w-4" />
              <span>Rejected ({stats.rejected})</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-6">
            <div className="space-y-6">
              {moderationItems.pending.map((item) => (
                <ModerationCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="approved" className="space-y-6">
            <div className="space-y-6">
              {moderationItems.approved.map((item) => (
                <ModerationCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="rejected" className="space-y-6">
            <div className="space-y-6">
              {moderationItems.rejected.map((item) => (
                <ModerationCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Quick Actions Panel */}
        <Card className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center text-blue-700">
              <Shield className="h-5 w-5 mr-2" />
              Moderation Guidelines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-red-700 mb-2">Immediate Rejection</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Fraudulent or scam content</li>
                  <li>• Inappropriate or offensive material</li>
                  <li>• Political campaign activities</li>
                  <li>• Financial investment schemes</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-yellow-700 mb-2">Requires Review</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Unclear task descriptions</li>
                  <li>• Unverified organizations</li>
                  <li>• Unusual volunteer requirements</li>
                  <li>• Multiple user reports</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-green-700 mb-2">Auto-Approval Criteria</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Verified organizations</li>
                  <li>• Clear, legitimate tasks</li>
                  <li>• Proper documentation</li>
                  <li>• Community benefit focus</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}