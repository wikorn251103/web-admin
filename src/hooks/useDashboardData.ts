import { useState, useCallback } from 'react';
import { userService } from '../services/user.service';
import { trainingService } from '../services/training.service';
import { drillService } from '../services/drill.service';
import { articleService } from '../services/article.service';
import { UserProgram, ProgramStats, Drill, Article } from '../types';

export const useDashboardData = () => {
  const [users, setUsers] = useState<UserProgram[]>([]);
  const [programs, setPrograms] = useState<string[]>([]);
  const [stats, setStats] = useState<ProgramStats>({ totalUsers: 0, activeUsers: 0, totalPrograms: 0 });
  const [drills, setDrills] = useState<Drill[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [usersData, programIds, drillsData, articlesData] = await Promise.all([
        userService.getAllUsers(),
        trainingService.getPrograms(),
        drillService.getAllDrills(),
        articleService.getAllArticles()
      ]);

      setUsers(usersData);
      setPrograms(programIds);
      setDrills(drillsData);
      setArticles(articlesData);
      setStats(userService.calculateStats(usersData, programIds.length));
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    users,
    programs,
    stats,
    drills,
    articles,
    loading,
    loadData,
    setUsers,
    setStats
  };
};