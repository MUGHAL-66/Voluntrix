import React, { useState, useMemo } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Search, 
  Filter, 
  Clock, 
  MapPin, 
  Heart, 
  BookOpen, 
  Leaf, 
  Users, 
  Star,
  ChevronRight,
  Calendar
} from 'lucide-react';

interface VolunteerDashboardProps {
  onNavigate: (page: string, taskId?: string) => void;
}

export function VolunteerDashboard({ onNavigate }: VolunteerDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTimeFrame, setSelectedTimeFrame] = useState('all');

  const categories = useMemo(() => [
    { id: 'all', name: 'All Causes', icon: Users, color: 'bg-gray-500' },
    { id: 'education', name: 'Education', icon: BookOpen, color: 'bg-blue-500' },
    { id: 'health', name: 'Health', icon: Heart, color: 'bg-red-500' },
    { id: 'environment', name: 'Environment', icon: Leaf, color: 'bg-green-600' },
    { id: 'community', name: 'Community', icon: Users, color: 'bg-purple-500' },
  ], []);

  const featuredTasks = useMemo(() => [
    {
      id: '1',
      title: 'Help design educational posters for literacy program',
      organization: 'ReadForward Foundation',
      category: 'education',
      timeCommitment: '2 hours',
      skills: ['Design', 'Creative'],
      description: 'Create engaging visual materials to promote reading in underserved communities.',
      urgency: 'high',
      applicants: 8,
      location: 'Remote',
      rating: 4.9
    },
    {
      id: '2',
      title: 'Write social media content for environmental campaign',
      organization: 'Green Earth Initiative',
      category: 'environment',
      timeCommitment: '1 hour',
      skills: ['Writing', 'Social Media'],
      description: 'Help create compelling posts to raise awareness about climate change.',
      urgency: 'medium',
      applicants: 12,
      location: 'Remote',
      rating: 4.8
    },
    {
      id: '3',
      title: 'Research volunteer coordination best practices',
      organization: 'Community Helpers Network',
      category: 'community',
      timeCommitment: '3 hours',
      skills: ['Research', 'Analysis'],
      description: 'Compile research on effective volunteer management strategies.',
      urgency: 'low',
      applicants: 5,
      location: 'Remote',
      rating: 4.7
    },
    {
      id: '4',
      title: 'Create health awareness infographics',
      organization: 'Wellness for All',
      category: 'health',
      timeCommitment: '2.5 hours',
      skills: ['Design', 'Health Knowledge'],
      description: 'Design informative graphics about preventive healthcare.',
      urgency: 'high',
      applicants: 15,
      location: 'Remote',
      rating: 4.9
    }
  ], []);

  const getUrgencyColor = useMemo(() => (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  }, []);

  const getCategoryIcon = useMemo(() => (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.icon : Users;
  }, [categories]);

  const getCategoryColor = useMemo(() => (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.color : 'bg-gray-500';
  }, [categories]);

  const filteredTasks = useMemo(() => {
    return featuredTasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           task.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           task.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || task.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [featuredTasks, searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, Sarah! 👋</h1>
          <p className="text-muted-foreground">
            Ready to make a difference? Here are some volunteer opportunities perfect for you.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">24</p>
                  <p className="text-sm text-muted-foreground">Hours Volunteered</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-secondary/10 p-3 rounded-full mr-4">
                  <Calendar className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-sm text-muted-foreground">Tasks Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-full mr-4">
                  <Heart className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">3</p>
                  <p className="text-sm text-muted-foreground">Active Applications</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-purple-100 p-3 rounded-full mr-4">
                  <Star className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">4.9</p>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Browse by Cause</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className="flex items-center space-x-2"
                onClick={() => setSelectedCategory(category.id)}
              >
                <category.icon className="h-4 w-4" />
                <span>{category.name}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks, organizations, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedTimeFrame} onValueChange={setSelectedTimeFrame}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Time commitment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any time</SelectItem>
              <SelectItem value="1hour">Up to 1 hour</SelectItem>
              <SelectItem value="2hours">1-3 hours</SelectItem>
              <SelectItem value="4hours">3+ hours</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </Button>
        </div>

        {/* Task Feed */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Available Tasks ({filteredTasks.length})
            </h2>
            <Button variant="outline" size="sm">
              Sort by: Newest
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredTasks.map((task) => {
              const CategoryIcon = getCategoryIcon(task.category);
              return (
                <Card key={task.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`${getCategoryColor(task.category)} p-2 rounded-lg`}>
                          <CategoryIcon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {task.title}
                          </CardTitle>
                          <CardDescription className="flex items-center mt-1">
                            <Avatar className="h-4 w-4 mr-2">
                              <AvatarImage src="/api/placeholder/32/32" />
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
                        className={getUrgencyColor(task.urgency)}
                      >
                        {task.urgency} priority
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 line-clamp-2">
                      {task.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {task.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {task.timeCommitment}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {task.location}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {task.applicants} applied
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                        <span className="text-sm">{task.rating}</span>
                      </div>
                      <Button 
                        className="bg-primary hover:bg-primary/90"
                        onClick={() => onNavigate('task-detail', task.id)}
                      >
                        View Details
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredTasks.length === 0 && (
            <div className="text-center py-12">
              <div className="bg-muted/50 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No tasks found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or browse different categories.
              </p>
              <Button onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedTimeFrame('all');
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}