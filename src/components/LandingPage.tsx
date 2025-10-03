import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, Users, Clock, Award, BookOpen, Leaf, Calendar, ArrowRight, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const causes = React.useMemo(() => [
    { icon: BookOpen, name: 'Education', color: 'bg-blue-500', count: '247 tasks' },
    { icon: Heart, name: 'Health', color: 'bg-red-500', count: '189 tasks' },
    { icon: Leaf, name: 'Environment', color: 'bg-green-600', count: '156 tasks' },
    { icon: Users, name: 'Community', color: 'bg-purple-500', count: '312 tasks' },
  ], []);

  const steps = React.useMemo(() => [
    {
      step: '1',
      title: 'Sign Up',
      description: 'Create your profile and tell us about your skills and interests.',
      icon: Users,
    },
    {
      step: '2',
      title: 'Pick a Task',
      description: 'Browse micro-volunteering opportunities that match your schedule.',
      icon: Calendar,
    },
    {
      step: '3',
      title: 'Make an Impact',
      description: 'Complete tasks and help organizations achieve their goals.',
      icon: Heart,
    },
    {
      step: '4',
      title: 'Get Recognized',
      description: 'Earn badges, track your impact, and build your volunteer portfolio.',
      icon: Award,
    },
  ], []);

  const stats = React.useMemo(() => [
    { number: '10,000+', label: 'Active Volunteers' },
    { number: '2,500+', label: 'Organizations' },
    { number: '50,000+', label: 'Tasks Completed' },
    { number: '125,000+', label: 'Hours Volunteered' },
  ], []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 to-secondary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                🌟 Make a difference in just 1 hour
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Volunteer for causes you care about
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Join our micro-volunteering platform and contribute to meaningful projects 
                that fit your schedule. From 30 minutes to a few hours, every contribution matters.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => onNavigate('signup')}
                >
                  Sign Up to Volunteer
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => onNavigate('signup')}
                >
                  Post a Task
                </Button>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758599668125-e154250f24bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2x1bnRlZXJzJTIwaGVscGluZyUyMGNvbW11bml0eXxlbnwxfHx8fDE3NTkyOTA4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Volunteers helping in the community"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Quick Impact</p>
                    <p className="text-sm text-muted-foreground">30 min - 3 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Causes */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Support causes close to your heart
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From education and healthcare to environmental protection and community building, 
              find volunteer opportunities that match your passion.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {causes.map((cause, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className={`${cause.color} rounded-full p-4 inline-flex mb-4 group-hover:scale-110 transition-transform`}>
                    <cause.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{cause.name}</h3>
                  <p className="text-sm text-muted-foreground">{cause.count}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              How Voluntrix works
            </h2>
            <p className="text-xl text-muted-foreground">
              Get started in minutes and make a difference today
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="bg-primary/10 rounded-full p-6 inline-flex mb-6">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="absolute top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  {step.step}
                </div>
                <h3 className="font-semibold mb-4">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-12 -right-4 h-6 w-6 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                We believe that everyone has the power to make a positive impact, 
                regardless of how much time they have available. Voluntrix connects 
                passionate individuals with meaningful micro-volunteering opportunities, 
                making it easier than ever to contribute to causes you care about.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-white mr-3" />
                  <span>Flexible time commitments that fit your schedule</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-white mr-3" />
                  <span>Verified organizations and meaningful projects</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-white mr-3" />
                  <span>Track your impact and build your volunteer portfolio</span>
                </div>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzU5MzA2OTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team collaboration"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to make a difference?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of volunteers who are already making an impact in their communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90"
              onClick={() => onNavigate('signup')}
            >
              Sign Up as Volunteer
              <Heart className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => onNavigate('signup')}
            >
              Register Your Organization
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}