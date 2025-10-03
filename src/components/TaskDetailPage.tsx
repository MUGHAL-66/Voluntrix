import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Textarea } from './ui/textarea';
import { 
  ArrowLeft, 
  Clock, 
  MapPin, 
  Users, 
  Star, 
  Heart,
  BookOpen,
  CheckCircle,
  MessageCircle,
  Share2,
  Bookmark
} from 'lucide-react';

interface TaskDetailPageProps {
  taskId: string;
  onNavigate: (page: string) => void;
}

export function TaskDetailPage({ taskId, onNavigate }: TaskDetailPageProps) {
  const [isApplied, setIsApplied] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState('');

  // Mock task data - in real app this would be fetched based on taskId
  const task = {
    id: taskId,
    title: 'Help design educational posters for literacy program',
    organization: {
      name: 'ReadForward Foundation',
      avatar: '/api/placeholder/64/64',
      rating: 4.9,
      totalReviews: 127,
      verified: true
    },
    category: 'education',
    timeCommitment: '2 hours',
    skills: ['Design', 'Creative', 'Adobe Illustrator'],
    description: 'Create engaging visual materials to promote reading in underserved communities. We need someone to design 3-4 educational posters that will be displayed in community centers and schools to encourage reading among children and families.',
    fullDescription: `We are looking for a talented designer to help create impactful educational materials for our literacy program. This project involves designing 3-4 colorful, engaging posters that will promote reading and literacy in underserved communities.

**What you'll do:**
• Design 3-4 educational posters (A3 size)
• Create engaging visuals that appeal to children and families
• Incorporate our provided text content and branding guidelines
• Deliver final designs in print-ready format (PDF/AI)

**Requirements:**
• Proficiency in design software (Adobe Illustrator/Photoshop preferred)
• Experience with print design
• Understanding of designs for diverse communities
• Portfolio showing similar work

**Impact:**
Your designs will be displayed in 15+ community centers and schools, reaching over 500 families in our literacy program. This is a great opportunity to use your creative skills for social good!`,
    urgency: 'high',
    applicants: 8,
    location: 'Remote',
    rating: 4.9,
    deadline: '2024-01-15',
    postedDate: '2024-01-05',
    requirements: [
      'Adobe Illustrator or similar design software',
      'Portfolio showing poster/print design work',
      'Available to complete within 1 week',
      'Strong attention to detail'
    ],
    benefits: [
      'Portfolio piece for social impact work',
      'Letter of recommendation available',
      'Direct feedback from community',
      'Opportunity for ongoing collaboration'
    ]
  };

  const similarTasks = [
    {
      id: '2',
      title: 'Create infographics for health awareness campaign',
      organization: 'Health First Initiative',
      timeCommitment: '3 hours',
      rating: 4.8
    },
    {
      id: '3',
      title: 'Design social media graphics for fundraiser',
      organization: 'Community Support Fund',
      timeCommitment: '1.5 hours',
      rating: 4.7
    }
  ];

  const handleApply = () => {
    setIsApplied(true);
    // In real app, this would submit application
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Navigation */}
        <Button 
          variant="ghost" 
          className="mb-6"
          onClick={() => onNavigate('dashboard')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Tasks
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Task Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-500 p-3 rounded-lg">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{task.title}</CardTitle>
                      <div className="flex items-center mt-2 space-x-4">
                        <div className="flex items-center">
                          <Avatar className="h-6 w-6 mr-2">
                            <AvatarImage src={task.organization.avatar} />
                            <AvatarFallback>{task.organization.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{task.organization.name}</span>
                          {task.organization.verified && (
                            <CheckCircle className="h-4 w-4 text-primary ml-1" />
                          )}
                        </div>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                          <span>{task.organization.rating}</span>
                          <span className="text-muted-foreground ml-1">
                            ({task.organization.totalReviews} reviews)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Badge className="bg-red-100 text-red-800 border-red-200">
                    {task.urgency} priority
                  </Badge>
                </div>
              </CardHeader>
            </Card>

            {/* Task Details */}
            <Card>
              <CardHeader>
                <CardTitle>Task Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  {task.description}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-muted-foreground mr-2" />
                    <div>
                      <p className="font-medium">{task.timeCommitment}</p>
                      <p className="text-sm text-muted-foreground">Time needed</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 text-muted-foreground mr-2" />
                    <div>
                      <p className="font-medium">{task.location}</p>
                      <p className="text-sm text-muted-foreground">Location</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-muted-foreground mr-2" />
                    <div>
                      <p className="font-medium">{task.applicants} applied</p>
                      <p className="text-sm text-muted-foreground">Volunteers</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-muted-foreground mr-2" />
                    <div>
                      <p className="font-medium">Jan 15</p>
                      <p className="text-sm text-muted-foreground">Deadline</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-3">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {task.skills.map((skill, index) => (
                      <Badge key={index} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Full Description */}
            <Card>
              <CardHeader>
                <CardTitle>Detailed Description</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  {task.fullDescription.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="mb-4 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Requirements & Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {task.requirements.map((req, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>What You'll Gain</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {task.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <Star className="h-4 w-4 text-secondary mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Application Card */}
            <Card>
              <CardHeader>
                <CardTitle>Apply for this Task</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!isApplied ? (
                  <>
                    <Textarea
                      placeholder="Tell the organizer why you're interested and what relevant experience you have..."
                      value={applicationMessage}
                      onChange={(e) => setApplicationMessage(e.target.value)}
                      rows={4}
                    />
                    <Button 
                      className="w-full" 
                      onClick={handleApply}
                      disabled={!applicationMessage.trim()}
                    >
                      Apply Now
                    </Button>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Bookmark className="h-4 w-4 mr-2" />
                        Save
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-4">
                    <CheckCircle className="h-12 w-12 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">Application Submitted!</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      The organizer will review your application and get back to you soon.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => onNavigate('messages')}
                      className="w-full"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Go to Messages
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Organization Info */}
            <Card>
              <CardHeader>
                <CardTitle>About the Organization</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={task.organization.avatar} />
                    <AvatarFallback>{task.organization.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{task.organization.name}</h3>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                      <span className="text-sm">
                        {task.organization.rating} ({task.organization.totalReviews} reviews)
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  ReadForward Foundation is dedicated to improving literacy rates in underserved 
                  communities through innovative educational programs and community engagement.
                </p>
                <Button variant="outline" className="w-full">
                  View Profile
                </Button>
              </CardContent>
            </Card>

            {/* Similar Tasks */}
            <Card>
              <CardHeader>
                <CardTitle>Similar Tasks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {similarTasks.map((similarTask) => (
                  <div 
                    key={similarTask.id} 
                    className="p-3 border rounded-lg hover:bg-accent/50 cursor-pointer transition-colors"
                    onClick={() => onNavigate('task-detail', similarTask.id)}
                  >
                    <h4 className="font-medium text-sm mb-1">{similarTask.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{similarTask.organization}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span>{similarTask.timeCommitment}</span>
                      <div className="flex items-center">
                        <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                        <span>{similarTask.rating}</span>
                      </div>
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