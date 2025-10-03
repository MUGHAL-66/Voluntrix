import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Heart, Mail, Github, Chrome, User, Building2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LoginSignupPageProps {
  onNavigate: (page: string, userType?: 'volunteer' | 'organizer' | 'admin') => void;
}

export function LoginSignupPage({ onNavigate }: LoginSignupPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState<'volunteer' | 'organizer'>('volunteer');

  const handleLogin = (type: 'volunteer' | 'organizer' | 'admin' = 'volunteer') => {
    // Mock login - in real app this would validate credentials
    if (type === 'admin') {
      onNavigate('admin-dashboard', 'admin');
    } else if (type === 'organizer') {
      onNavigate('organizer-dashboard', 'organizer');
    } else {
      onNavigate('dashboard', 'volunteer');
    }
  };

  const handleSignup = () => {
    // Mock signup - in real app this would create account
    if (userType === 'organizer') {
      onNavigate('organizer-dashboard', 'organizer');
    } else {
      onNavigate('dashboard', 'volunteer');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Image and info */}
        <div className="hidden lg:block">
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1600408987023-15d4ec3a9499?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBoZWxwaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzU5NDAyNTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="People helping hands"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent rounded-2xl" />
            <div className="absolute bottom-8 left-8 text-white">
              <h2 className="text-2xl font-bold mb-2">Join our community of changemakers</h2>
              <p className="text-white/90">Connect with meaningful volunteer opportunities that fit your schedule.</p>
            </div>
          </div>
        </div>

        {/* Right side - Auth forms */}
        <div className="w-full max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-primary rounded-lg p-3">
                <Heart className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-bold">Welcome to Voluntrix</h1>
            <p className="text-muted-foreground mt-2">
              {isLogin ? 'Sign in to your account' : 'Create your account to get started'}
            </p>
          </div>

          <Card>
            <CardHeader>
              <Tabs value={isLogin ? 'login' : 'signup'} onValueChange={(value) => setIsLogin(value === 'login')}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Sign In</TabsTrigger>
                  <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent>
              {isLogin ? (
                // Login Form
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="your@email.com"
                      defaultValue="demo@voluntrix.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input 
                      id="password" 
                      type="password" 
                      defaultValue="password"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="remember" />
                    <Label htmlFor="remember" className="text-sm">Remember me</Label>
                  </div>
                  
                  <Button 
                    className="w-full" 
                    onClick={() => handleLogin('volunteer')}
                  >
                    Sign In as Volunteer
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={() => handleLogin('organizer')}
                  >
                    Sign In as Organizer
                  </Button>

                  <Button 
                    variant="ghost" 
                    className="w-full text-xs" 
                    onClick={() => handleLogin('admin')}
                  >
                    Admin Login
                  </Button>

                  <Separator />

                  <div className="space-y-2">
                    <Button variant="outline" className="w-full">
                      <Chrome className="mr-2 h-4 w-4" />
                      Continue with Google
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Github className="mr-2 h-4 w-4" />
                      Continue with GitHub
                    </Button>
                  </div>

                  <div className="text-center">
                    <button className="text-sm text-primary hover:underline">
                      Forgot your password?
                    </button>
                  </div>
                </div>
              ) : (
                // Signup Form
                <div className="space-y-4">
                  <Tabs value={userType} onValueChange={(value) => setUserType(value as 'volunteer' | 'organizer')}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="volunteer">
                        <User className="mr-2 h-4 w-4" />
                        Volunteer
                      </TabsTrigger>
                      <TabsTrigger value="organizer">
                        <Building2 className="mr-2 h-4 w-4" />
                        Organization
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="volunteer" className="space-y-4 mt-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input id="firstName" placeholder="John" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input id="lastName" placeholder="Doe" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="your@email.com" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="skills">Skills & Interests</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your skills" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="writing">Writing & Communication</SelectItem>
                            <SelectItem value="design">Design & Creative</SelectItem>
                            <SelectItem value="tech">Technology & Programming</SelectItem>
                            <SelectItem value="education">Education & Teaching</SelectItem>
                            <SelectItem value="marketing">Marketing & Social Media</SelectItem>
                            <SelectItem value="research">Research & Analysis</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="availability">Availability</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="How much time can you volunteer?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1hour">1-2 hours per week</SelectItem>
                            <SelectItem value="3hour">3-5 hours per week</SelectItem>
                            <SelectItem value="6hour">6+ hours per week</SelectItem>
                            <SelectItem value="flexible">Flexible schedule</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </TabsContent>

                    <TabsContent value="organizer" className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="orgName">Organization Name</Label>
                        <Input id="orgName" placeholder="Your Organization" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="orgEmail">Organization Email</Label>
                        <Input id="orgEmail" type="email" placeholder="org@email.com" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contactName">Contact Person</Label>
                        <Input id="contactName" placeholder="Your Name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="orgType">Organization Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select organization type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="nonprofit">Non-profit Organization</SelectItem>
                            <SelectItem value="charity">Charity</SelectItem>
                            <SelectItem value="school">Educational Institution</SelectItem>
                            <SelectItem value="community">Community Group</SelectItem>
                            <SelectItem value="government">Government Agency</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Organization Description</Label>
                        <Textarea 
                          id="description" 
                          placeholder="Tell us about your organization and mission..."
                          rows={3}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" />
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="flex items-center space-x-2">
                    <Checkbox id="terms" />
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the <button className="text-primary hover:underline">Terms of Service</button> and{' '}
                      <button className="text-primary hover:underline">Privacy Policy</button>
                    </Label>
                  </div>

                  <Button className="w-full" onClick={handleSignup}>
                    Create Account
                  </Button>

                  <Separator />

                  <div className="space-y-2">
                    <Button variant="outline" className="w-full">
                      <Chrome className="mr-2 h-4 w-4" />
                      Sign up with Google
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="text-center mt-6 text-sm text-muted-foreground">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}