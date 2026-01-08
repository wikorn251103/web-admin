import { useState, useCallback } from 'react';
import { trainingService } from '../services/training.service';
import { TrainingDay, UserProgram } from '../types';

export const useTraining = () => {
  const [trainingDays, setTrainingDays] = useState<TrainingDay[]>([]);
  const [loading, setLoading] = useState(false);

  const loadUserTraining = useCallback(async (user: UserProgram, week: number) => {
    setLoading(true);
    try {
      const days = await trainingService.getUserTraining(user.userId, week);
      setTrainingDays(days);
    } catch (error) {
      console.error('Error loading training:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveTrainingDay = useCallback(async (
    userId: string,
    week: number,
    dayIndex: number,
    dayData: TrainingDay
  ) => {
    await trainingService.updateTrainingDay(userId, week, dayIndex, dayData);
    
    // Update local state
    setTrainingDays(prev => {
      const newDays = [...prev];
      newDays[dayIndex] = dayData;
      return newDays;
    });
  }, []);

  return {
    trainingDays,
    loading,
    loadUserTraining,
    saveTrainingDay
  };
};