import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  Users, 
  Clock, 
  Calendar,
  Star,
  MessageCircle,
  CheckCircle,
  AlertCircle,
  Pause
} from 'lucide-react';

interface TaskManagementPageProps {
  onNavigate: (page: string) => void;
}

export function TaskManagementPage({ onNavigate }: TaskManagementPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const tasks = {
    active: [
      {
        id: '1',
        title: 'Educational poster design for literacy program',
        category: 'Design',
        status: 'active',
        applicants: 12,
        deadline: '2024-01-15',
        priority: 'high',
        createdDate: '2024-01-01',
        volunteer: {
          name: 'Sarah Johnson',
          avatar: '/api/placeholder/32/32',
          rating: 4.9,
          progress: 75
        }
      },
      {
        id: '2',
        title: 'Social media content for awareness campaign',
        category: 'Marketing',
        status: 'active',
        applicants: 8,
        deadline: '2024-01-12',
        priority: 'medium',
        createdDate: '2024-01-02',
        volunteer: {
          name: 'Alex Chen',
          avatar: '/api/placeholder/32/32',
          rating: 4.7,
          progress: 40
        }
      }
    ],
    review: [
      {
        id: '3',
        title: 'Website content translation to Spanish',
        category: 'Translation',
        status: 'review',
        applicants: 5,
        deadline: '2024-01-18',
        priority: 'medium',
        createdDate: '2024-01-03',
        pendingApplications: 3
      },
      {
        id: '4',
        title: 'Research project on community outreach',
        category: 'Research',
        status: 'review',
        applicants: 7,
        deadline: '2024-01-20',
        priority: 'low',
        createdDate: '2024-01-04',
        pendingApplications: 5
      }
    ],
    completed: [
      {
        id: '5',
        title: 'Event photography for fundraiser',
        category: 'Photography',
        status: 'completed',
        applicants: 6,
        deadline: '2024-01-08',
        priority: 'high',
        createdDate: '2023-12-20',
        completedDate: '2024-01-08',
        volunteer: {
          name: 'Jamie Smith',
          avatar: '/api/placeholder/32/32',
          rating: 5.0,
          feedback: 'Excellent work! Professional quality photos.'
        }
      },
      {
        id: '6',
        title: 'Grant writing assistance',
        category: 'Writing',
        status: 'completed',
        applicants: 4,
        deadline: '2024-01-05',
        priority: 'high',
        createdDate: '2023-12-15',
        completedDate: '2024-01-05',
        volunteer: {
          name: 'Maria Garcia',
          avatar: '/api/placeholder/32/32',
          rating: 4.8,
          feedback: 'Very thorough and well-researched application.'
        }
      }
    ],
    draft: [
      {
        id: '7',
        title: 'Newsletter design for quarterly update',
        category: 'Design',
        status: 'draft',
        priority: 'low',
        createdDate: '2024-01-06',
        lastModified: '2024-01-06'
      }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'review': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'completed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'draft': return 'bg-gray-100 text-gray-800 border-gray-200';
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <AlertCircle className="h-4 w-4" />;
      case 'review': return <Clock className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'draft': return <Pause className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const allTasks = [...tasks.active, ...tasks.review, ...tasks.completed, ...tasks.draft];

  const filteredTasks = allTasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || task.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const TaskCard = ({ task }: { task: any }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg mb-2">{task.title}</CardTitle>
            <div className="flex items-center space-x-2 mb-3">
              <Badge variant="secondary">{task.category}</Badge>
              <Badge 
                variant="outline" 
                className={getStatusColor(task.status)}
              >
                {getStatusIcon(task.status)}
                <span className="ml-1 capitalize">{task.status}</span>
              </Badge>
              <Badge 
                variant="outline" 
                className={getPriorityColor(task.priority)}
              >
                {task.priority} priority
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Task Info */}
          <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Created: {task.createdDate}
            </div>
            {task.deadline && (
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                Due: {task.deadline}
              </div>
            )}
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-2" />
              {task.applicants || 0} applicants
            </div>
            {task.completedDate && (
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-2" />
                Completed: {task.completedDate}
              </div>
            )}
          </div>

          {/* Volunteer Info */}
          {task.volunteer && (
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="flex items-center justify-between">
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
                {task.volunteer.progress !== undefined && (
                  <div className="text-right">
                    <p className="text-sm font-medium">{task.volunteer.progress}%</p>
                    <p className="text-xs text-muted-foreground">Progress</p>
                  </div>
                )}
              </div>
              {task.volunteer.feedback && (
                <p className="text-sm text-green-800 mt-2 italic">
                  "{task.volunteer.feedback}"
                </p>
              )}
            </div>
          )}

          {/* Pending Applications */}
          {task.pendingApplications && (
            <div className="bg-yellow-50 p-3 rounded-lg">
              <p className="text-sm font-medium text-yellow-800">
                {task.pendingApplications} applications awaiting review
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              View
            </Button>
            {task.status !== 'completed' && (
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            )}
            {task.volunteer && (
              <Button variant="outline" size="sm">
                <MessageCircle className="h-4 w-4 mr-2" />
                Message
              </Button>
            )}
            {task.status === 'draft' && (
              <Button variant="outline" size="sm">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Task Management</h1>
            <p className="text-muted-foreground">
              Manage all your volunteer opportunities and track their progress.
            </p>
          </div>
          <Button onClick={() => onNavigate('organizer-dashboard')}>
            <Plus className="h-4 w-4 mr-2" />
            Create New Task
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-full mr-4">
                  <AlertCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{tasks.active.length}</p>
                  <p className="text-sm text-muted-foreground">Active Tasks</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-yellow-100 p-3 rounded-full mr-4">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{tasks.review.length}</p>
                  <p className="text-sm text-muted-foreground">Under Review</p>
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
                <div className="bg-gray-100 p-3 rounded-full mr-4">
                  <Pause className="h-6 w-6 text-gray-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{tasks.draft.length}</p>
                  <p className="text-sm text-muted-foreground">Drafts</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="review">Under Review</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Design">Design</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Writing">Writing</SelectItem>
              <SelectItem value="Research">Research</SelectItem>
              <SelectItem value="Translation">Translation</SelectItem>
              <SelectItem value="Photography">Photography</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tasks */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All Tasks ({filteredTasks.length})</TabsTrigger>
            <TabsTrigger value="active">Active ({tasks.active.length})</TabsTrigger>
            <TabsTrigger value="review">Review ({tasks.review.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({tasks.completed.length})</TabsTrigger>
            <TabsTrigger value="draft">Drafts ({tasks.draft.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="active" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {tasks.active.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="review" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {tasks.review.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {tasks.completed.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="draft" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {tasks.draft.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-muted/50 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No tasks found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or create a new task.
            </p>
            <Button onClick={() => onNavigate('organizer-dashboard')}>
              <Plus className="h-4 w-4 mr-2" />
              Create New Task
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}