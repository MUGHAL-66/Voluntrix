import React from 'react';
import { Menu, Users, Heart, BookOpen, Leaf, Trophy, MessageCircle, Calendar, User, LogOut, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface LayoutProps {
  children: React.ReactNode;
  currentPage?: string;
  userType?: 'volunteer' | 'organizer' | 'admin' | null;
  onNavigate?: (page: string, newUserType?: 'volunteer' | 'organizer' | 'admin' | null) => void;
}

export function Layout({ children, currentPage, userType, onNavigate }: LayoutProps) {
  const isLoggedIn = userType !== null;

  const handleNavigation = React.useCallback((page: string, newUserType?: 'volunteer' | 'organizer' | 'admin' | null) => {
    if (onNavigate) {
      onNavigate(page, newUserType);
    }
  }, [onNavigate]);

  const handleLogout = React.useCallback(() => {
    if (onNavigate) {
      onNavigate('landing', null);
    }
  }, [onNavigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div 
              className="flex items-center cursor-pointer" 
              onClick={() => {
                if (isLoggedIn) {
                  if (userType === 'volunteer') {
                    handleNavigation('dashboard');
                  } else if (userType === 'organizer') {
                    handleNavigation('organizer-dashboard');
                  } else if (userType === 'admin') {
                    handleNavigation('admin-dashboard');
                  }
                } else {
                  handleNavigation('landing');
                }
              }}
            >
              <div className="bg-primary rounded-lg p-2 mr-3">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">Voluntrix</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {!isLoggedIn ? (
                <>
                  <button
                    onClick={() => handleNavigation('landing')}
                    className={`text-sm ${currentPage === 'landing' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    Home
                  </button>
                  <button
                    onClick={() => handleNavigation('login')}
                    className={`text-sm ${currentPage === 'login' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    Sign In
                  </button>
                  <Button onClick={() => handleNavigation('signup')}>
                    Get Started
                  </Button>
                </>
              ) : (
                <>
                  {userType === 'volunteer' && (
                    <>
                      <button
                        onClick={() => handleNavigation('dashboard')}
                        className={`text-sm ${currentPage === 'dashboard' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Dashboard
                      </button>
                      <button
                        onClick={() => handleNavigation('my-tasks')}
                        className={`text-sm ${currentPage === 'my-tasks' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        My Tasks
                      </button>
                      <button
                        onClick={() => handleNavigation('impact')}
                        className={`text-sm ${currentPage === 'impact' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Impact
                      </button>
                    </>
                  )}
                  
                  {userType === 'organizer' && (
                    <>
                      <button
                        onClick={() => handleNavigation('organizer-dashboard')}
                        className={`text-sm ${currentPage === 'organizer-dashboard' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Dashboard
                      </button>
                      <button
                        onClick={() => handleNavigation('task-management')}
                        className={`text-sm ${currentPage === 'task-management' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Tasks
                      </button>
                      <button
                        onClick={() => handleNavigation('volunteer-reports')}
                        className={`text-sm ${currentPage === 'volunteer-reports' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Reports
                      </button>
                    </>
                  )}

                  {userType === 'admin' && (
                    <>
                      <button
                        onClick={() => handleNavigation('admin-dashboard')}
                        className={`text-sm ${currentPage === 'admin-dashboard' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Dashboard
                      </button>
                      <button
                        onClick={() => handleNavigation('task-moderation')}
                        className={`text-sm ${currentPage === 'task-moderation' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Moderation
                      </button>
                      <button
                        onClick={() => handleNavigation('admin-reports')}
                        className={`text-sm ${currentPage === 'admin-reports' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Analytics
                      </button>
                    </>
                  )}

                  {/* User Menu */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/avatar-placeholder.jpg" alt="User" />
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end" forceMount>
                      <DropdownMenuItem onClick={() => handleNavigation('profile')}>
                        <User className="mr-2 h-4 w-4" />
                        Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleNavigation('messages')}>
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Messages
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Log out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              )}
            </nav>

            {/* Mobile menu button */}
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="bg-primary rounded-lg p-2 mr-3">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">Voluntrix</span>
              </div>
              <p className="text-muted-foreground">
                Connecting volunteers with meaningful opportunities to make a difference in their communities.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">For Volunteers</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><button onClick={() => handleNavigation('signup')}>Sign Up</button></li>
                <li><button onClick={() => handleNavigation('dashboard')}>Browse Tasks</button></li>
                <li><button onClick={() => handleNavigation('impact')}>Track Impact</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">For Organizations</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><button onClick={() => handleNavigation('signup')}>Register NGO</button></li>
                <li><button onClick={() => handleNavigation('organizer-dashboard')}>Post Tasks</button></li>
                <li><button onClick={() => handleNavigation('volunteer-reports')}>Manage Volunteers</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Voluntrix. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}