import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { LandingPage } from './components/LandingPage';
import { LoginSignupPage } from './components/LoginSignupPage';
import { VolunteerDashboard } from './components/VolunteerDashboard';
import { TaskDetailPage } from './components/TaskDetailPage';
import { MyTasksPage } from './components/MyTasksPage';
import { ImpactTrackerPage } from './components/ImpactTrackerPage';
import { ProfilePage } from './components/ProfilePage';
import { MessagingPage } from './components/MessagingPage';
import { OrganizerDashboard } from './components/OrganizerDashboard';
import { TaskManagementPage } from './components/TaskManagementPage';
import { AdminDashboard } from './components/AdminDashboard';
import { TaskModerationPage } from './components/TaskModerationPage';
import { AdminReportsPage } from './components/AdminReportsPage';
import { VolunteerReportsPage } from './components/VolunteerReportsPage';

type UserType = 'volunteer' | 'organizer' | 'admin' | null;
type Page = 'landing' | 'login' | 'signup' | 'dashboard' | 'task-detail' | 'my-tasks' | 'impact' | 'profile' | 'messages' | 
           'organizer-dashboard' | 'task-management' | 'volunteer-reports' | 'admin-dashboard' | 'task-moderation' | 'admin-reports' |
           'skill-suggestions';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [userType, setUserType] = useState<UserType>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const handleNavigation = React.useCallback((page: Page, newUserType?: UserType, taskId?: string) => {
    setCurrentPage(page);
    if (newUserType !== undefined) {
      setUserType(newUserType);
    }
    if (taskId) {
      setSelectedTaskId(taskId);
    }
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigation} />;
      case 'login':
      case 'signup':
        return <LoginSignupPage onNavigate={handleNavigation} />;
      case 'dashboard':
        return <VolunteerDashboard onNavigate={handleNavigation} />;
      case 'task-detail':
        return <TaskDetailPage taskId={selectedTaskId || '1'} onNavigate={handleNavigation} />;
      case 'my-tasks':
        return <MyTasksPage onNavigate={handleNavigation} />;
      case 'impact':
        return <ImpactTrackerPage onNavigate={handleNavigation} />;
      case 'profile':
        return <ProfilePage onNavigate={handleNavigation} />;
      case 'messages':
        return <MessagingPage onNavigate={handleNavigation} />;
      case 'organizer-dashboard':
        return <OrganizerDashboard onNavigate={handleNavigation} />;
      case 'task-management':
        return <TaskManagementPage onNavigate={handleNavigation} />;
      case 'volunteer-reports':
        return <VolunteerReportsPage onNavigate={handleNavigation} />;
      case 'admin-dashboard':
        return <AdminDashboard onNavigate={handleNavigation} />;
      case 'task-moderation':
        return <TaskModerationPage onNavigate={handleNavigation} />;
      case 'admin-reports':
        return <AdminReportsPage onNavigate={handleNavigation} />;
      default:
        return <LandingPage onNavigate={handleNavigation} />;
    }
  };

  // Don't show layout for login/signup pages
  if (currentPage === 'login' || currentPage === 'signup') {
    return renderPage();
  }

  return (
    <Layout 
      currentPage={currentPage} 
      userType={userType}
      onNavigate={(page, newUserType) => handleNavigation(page as Page, newUserType)}
    >
      {renderPage()}
    </Layout>
  );
}