import React, { useEffect, useState } from 'react';
import { LoginForm } from './components/auth/LoginForm';
import { DashboardView } from './components/dashboard/DashboardView';
import { UsersView } from './components/users/UsersView';
import { TrainingView } from './components/training/TrainingView';
import { DrillsView } from './components/drills/DrillsView';
import { ArticlesView } from './components/articles/ArticlesView';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import { useAuth } from './hooks/useAuth';
import { useDashboardData } from './hooks/useDashboardData';
import { useTraining } from './hooks/useTraining';
import { userService } from './services/user.service';
import { trainingService } from './services/training.service';
import { drillService } from './services/drill.service';
import { articleService } from './services/article.service';
import { ViewType, UserProgram, Drill, Article } from './types';

const App: React.FC = () => {
  const { isAuthenticated, isAdmin, checkingAuth, login, logout } = useAuth();
  const { users, programs, stats, drills, articles, loading, loadData, setUsers, setStats } = useDashboardData();
  const { trainingDays, loading: trainingLoading, loadUserTraining, saveTrainingDay } = useTraining();
  
  const [view, setView] = useState<ViewType>('dashboard');
  const [selectedUser, setSelectedUser] = useState<UserProgram | null>(null);
  const [selectedWeek, setSelectedWeek] = useState(1);

  useEffect(() => {
    if (isAuthenticated && isAdmin) {
      loadData();
    }
  }, [isAuthenticated, isAdmin, loadData]);

  // Auth handlers
  const handleLogin = async (email: string, password: string) => {
    return await login(email, password);
  };

  const handleLogout = async () => {
    await logout();
    setView('dashboard');
    setSelectedUser(null);
  };

  // User handlers
  const handleViewUserTraining = (user: UserProgram) => {
    setSelectedUser(user);
    setSelectedWeek(user.currentWeek);
    loadUserTraining(user, user.currentWeek);
    setView('training');
  };

  const handleDeleteUser = async (userId: string) => {
    await userService.deleteUser(userId);
    
    const updatedUsers = users.filter(u => u.userId !== userId);
    setUsers(updatedUsers);
    setStats(userService.calculateStats(updatedUsers, programs.length));
  };

  // Training handlers
  const handleWeekChange = (week: number) => {
    setSelectedWeek(week);
    if (selectedUser) {
      loadUserTraining(selectedUser, week);
    }
  };

  const handleSaveDay = async (dayIndex: number, dayData: any) => {
    if (!selectedUser) return;
    await saveTrainingDay(selectedUser.userId, selectedWeek, dayIndex, dayData);
  };

  const handleCancelProgram = async () => {
    if (!selectedUser) return;
    
    await trainingService.cancelProgram(selectedUser.userId);
    
    const updatedUser = { ...selectedUser, programId: '', isActive: false };
    setSelectedUser(updatedUser);
    setUsers(users.map(u => u.userId === selectedUser.userId ? updatedUser : u));
    setView('users');
    await loadData();
  };

  // Drill handlers
  const handleSaveDrill = async (drillData: Omit<Drill, 'id'>, isEditing: boolean, drillId?: string) => {
    if (isEditing && drillId) {
      await drillService.updateDrill(drillId, drillData);
    } else {
      await drillService.createDrill(drillData);
    }
    await loadData();
  };

  const handleDeleteDrill = async (drillId: string) => {
    await drillService.deleteDrill(drillId);
    await loadData();
  };

  // Article handlers
  const handleSaveArticle = async (articleData: Omit<Article, 'id'>, isEditing: boolean, articleId?: string) => {
    if (isEditing && articleId) {
      await articleService.updateArticle(articleId, articleData);
    } else {
      await articleService.createArticle(articleData);
    }
    await loadData();
  };

  const handleDeleteArticle = async (articleId: string) => {
    await articleService.deleteArticle(articleId);
    await loadData();
  };

  // Show loading while checking auth
  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <LoadingSpinner message="กำลังตรวจสอบสิทธิ์..." size="lg" />
      </div>
    );
  }

  // Show login if not authenticated
  if (!isAuthenticated || !isAdmin) {
    return <LoginForm onLogin={handleLogin} />;
  }

  // Show views based on current view
  switch (view) {
    case 'users':
      return (
        <UsersView
          users={users}
          onBack={() => setView('dashboard')}
          onViewTraining={handleViewUserTraining}
          onDeleteUser={handleDeleteUser}
          onLogout={handleLogout}
        />
      );

    case 'training':
      if (!selectedUser) {
        setView('dashboard');
        return null;
      }
      return (
        <TrainingView
          user={selectedUser}
          selectedWeek={selectedWeek}
          trainingDays={trainingDays}
          loading={trainingLoading}
          onBack={() => setView('users')}
          onWeekChange={handleWeekChange}
          onSaveDay={handleSaveDay}
          onCancelProgram={handleCancelProgram}
          onLogout={handleLogout}
        />
      );

    case 'drills':
      return (
        <DrillsView
          drills={drills}
          onBack={() => setView('dashboard')}
          onSaveDrill={handleSaveDrill}
          onDeleteDrill={handleDeleteDrill}
          onLogout={handleLogout}
        />
      );

    case 'articles':
      return (
        <ArticlesView
          articles={articles}
          onBack={() => setView('dashboard')}
          onSaveArticle={handleSaveArticle}
          onDeleteArticle={handleDeleteArticle}
          onLogout={handleLogout}
        />
      );

    default:
      return (
        <DashboardView
          stats={stats}
          users={users}
          drillsCount={drills.length}
          articlesCount={articles.length}
          onViewChange={setView}
          onViewUserTraining={handleViewUserTraining}
          onLogout={handleLogout}
          onRefresh={loadData}
        />
      );
  }
};

export default App;