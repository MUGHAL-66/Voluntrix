import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Star, 
  Award, 
  Settings, 
  Bell,
  Shield,
  Eye,
  Camera,
  Edit
} from 'lucide-react';

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Passionate about education and community development. I love using my design skills to help organizations create impactful materials.',
    skills: ['Design', 'Writing', 'Research', 'Social Media'],
    interests: ['Education', 'Community', 'Environment'],
    availability: '5-10 hours per week',
    linkedin: 'linkedin.com/in/sarahjohnson',
    portfolio: 'sarahdesigns.com'
  });

  const [notifications, setNotifications] = useState({
    taskUpdates: true,
    newOpportunities: true,
    messages: true,
    achievements: true,
    newsletter: false
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showEmail: false,
    showPhone: false,
    showVolunteerHours: true
  });

  const stats = {
    totalHours: 47.5,
    tasksCompleted: 12,
    rating: 4.9,
    badges: 8
  };

  const recentBadges = [
    { name: 'Time Master', icon: Award, color: 'bg-blue-500' },
    { name: 'Education Champion', icon: Star, color: 'bg-purple-500' },
    { name: 'Community Helper', icon: User, color: 'bg-green-500' }
  ];

  const skillOptions = [
    'Design', 'Writing', 'Research', 'Social Media', 'Translation', 
    'Photography', 'Video Editing', 'Web Development', 'Data Analysis',
    'Project Management', 'Teaching', 'Marketing', 'Fundraising'
  ];

  const interestOptions = [
    'Education', 'Health', 'Environment', 'Community', 'Arts & Culture',
    'Animal Welfare', 'Seniors', 'Youth', 'Disaster Relief', 'Technology'
  ];

  const handleSave = () => {
    setIsEditing(false);
    // In real app, this would save to backend
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Profile</h1>
          <Button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          >
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </Button>
        </div>

        {/* Profile Overview */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-start space-x-6">
              <div className="relative">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="/api/placeholder/96/96" alt="Profile" />
                  <AvatarFallback className="text-2xl">
                    {profileData.firstName.charAt(0)}{profileData.lastName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <Button 
                    size="sm" 
                    className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                )}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-bold">
                    {profileData.firstName} {profileData.lastName}
                  </h2>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    Gold Volunteer
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{stats.totalHours}</p>
                    <p className="text-sm text-muted-foreground">Hours</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{stats.tasksCompleted}</p>
                    <p className="text-sm text-muted-foreground">Tasks</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center">
                      <Star className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                      <p className="text-2xl font-bold text-primary">{stats.rating}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Rating</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{stats.badges}</p>
                    <p className="text-sm text-muted-foreground">Badges</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {recentBadges.map((badge, index) => (
                    <div key={index} className="flex items-center space-x-2 bg-white border rounded-full px-3 py-1">
                      <div className={`${badge.color} p-1 rounded-full`}>
                        <badge.icon className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-sm font-medium">{badge.name}</span>
                    </div>
                  ))}
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => onNavigate('impact')}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View All
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Tabs */}
        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="skills">Skills & Interests</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>
                  Update your basic profile information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={profileData.firstName}
                      onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={profileData.lastName}
                      onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={profileData.location}
                      onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    rows={4}
                    value={profileData.bio}
                    onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                    disabled={!isEditing}
                    placeholder="Tell other volunteers and organizations about yourself..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="linkedin">LinkedIn URL</Label>
                    <Input
                      id="linkedin"
                      value={profileData.linkedin}
                      onChange={(e) => setProfileData({...profileData, linkedin: e.target.value})}
                      disabled={!isEditing}
                      placeholder="linkedin.com/in/yourprofile"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="portfolio">Portfolio URL</Label>
                    <Input
                      id="portfolio"
                      value={profileData.portfolio}
                      onChange={(e) => setProfileData({...profileData, portfolio: e.target.value})}
                      disabled={!isEditing}
                      placeholder="yourportfolio.com"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Skills & Interests</CardTitle>
                <CardDescription>
                  Help us match you with the right volunteer opportunities
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Label>Your Skills</Label>
                  <div className="flex flex-wrap gap-2">
                    {skillOptions.map((skill) => (
                      <Badge
                        key={skill}
                        variant={profileData.skills.includes(skill) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => {
                          if (!isEditing) return;
                          const newSkills = profileData.skills.includes(skill)
                            ? profileData.skills.filter(s => s !== skill)
                            : [...profileData.skills, skill];
                          setProfileData({...profileData, skills: newSkills});
                        }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Areas of Interest</Label>
                  <div className="flex flex-wrap gap-2">
                    {interestOptions.map((interest) => (
                      <Badge
                        key={interest}
                        variant={profileData.interests.includes(interest) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => {
                          if (!isEditing) return;
                          const newInterests = profileData.interests.includes(interest)
                            ? profileData.interests.filter(i => i !== interest)
                            : [...profileData.interests, interest];
                          setProfileData({...profileData, interests: newInterests});
                        }}
                      >
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="availability">Availability</Label>
                  <Select 
                    value={profileData.availability} 
                    onValueChange={(value) => setProfileData({...profileData, availability: value})}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-2 hours per week">1-2 hours per week</SelectItem>
                      <SelectItem value="3-5 hours per week">3-5 hours per week</SelectItem>
                      <SelectItem value="5-10 hours per week">5-10 hours per week</SelectItem>
                      <SelectItem value="10+ hours per week">10+ hours per week</SelectItem>
                      <SelectItem value="flexible">Flexible schedule</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Choose what notifications you'd like to receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">
                        {key === 'taskUpdates' && 'Task Updates'}
                        {key === 'newOpportunities' && 'New Opportunities'}
                        {key === 'messages' && 'Messages'}
                        {key === 'achievements' && 'Achievements & Badges'}
                        {key === 'newsletter' && 'Newsletter'}
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        {key === 'taskUpdates' && 'Notifications about your active tasks'}
                        {key === 'newOpportunities' && 'New volunteer opportunities matching your skills'}
                        {key === 'messages' && 'Messages from organizations'}
                        {key === 'achievements' && 'When you earn new badges or milestones'}
                        {key === 'newsletter' && 'Monthly impact reports and platform updates'}
                      </p>
                    </div>
                    <Switch
                      checked={value}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, [key]: checked})
                      }
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="privacy" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Privacy Settings</CardTitle>
                <CardDescription>
                  Control what information is visible to others
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="profileVisibility">Profile Visibility</Label>
                  <Select 
                    value={privacy.profileVisibility} 
                    onValueChange={(value) => setPrivacy({...privacy, profileVisibility: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public - visible to all users</SelectItem>
                      <SelectItem value="organizations">Organizations only</SelectItem>
                      <SelectItem value="private">Private - only visible to you</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <Label>Contact Information Visibility</Label>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Show Email Address</Label>
                      <p className="text-sm text-muted-foreground">
                        Let organizations see your email in your profile
                      </p>
                    </div>
                    <Switch
                      checked={privacy.showEmail}
                      onCheckedChange={(checked) => 
                        setPrivacy({...privacy, showEmail: checked})
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Show Phone Number</Label>
                      <p className="text-sm text-muted-foreground">
                        Let organizations see your phone number in your profile
                      </p>
                    </div>
                    <Switch
                      checked={privacy.showPhone}
                      onCheckedChange={(checked) => 
                        setPrivacy({...privacy, showPhone: checked})
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Show Volunteer Hours</Label>
                      <p className="text-sm text-muted-foreground">
                        Display your total volunteer hours on your profile
                      </p>
                    </div>
                    <Switch
                      checked={privacy.showVolunteerHours}
                      onCheckedChange={(checked) => 
                        setPrivacy({...privacy, showVolunteerHours: checked})
                      }
                    />
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <h4 className="font-medium mb-4">Account Actions</h4>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <Shield className="h-4 w-4 mr-2" />
                      Download My Data
                    </Button>
                    <Button variant="destructive" className="w-full justify-start">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}