import { collection, getDocs, doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase.config';
import { TrainingDay } from '../types';
import { getDayName } from '../utils/helpers';

export const trainingService = {
  async getPrograms(): Promise<string[]> {
    const programsSnap = await getDocs(collection(db, 'training_plans'));
    return programsSnap.docs.map(doc => doc.id);
  },

  async getUserTraining(userId: string, week: number): Promise<TrainingDay[]> {
    const athleteDoc = await getDoc(doc(db, 'Athletes', userId));
    
    if (!athleteDoc.exists()) {
      return [];
    }

    const data = athleteDoc.data();
    const weekData = data[`week_${week}`] || {};
    
    const days: TrainingDay[] = [];
    for (let i = 1; i <= 7; i++) {
      const dayData = weekData[`day_${i}`] || {};
      days.push({
        day: dayData.day || getDayName(i),
        description: dayData.description || 'ยังไม่มีข้อมูล',
        pace: dayData.pace || '-',
        type: dayData.type || 'Rest Day'
      });
    }
    
    return days;
  },

  async updateTrainingDay(
    userId: string, 
    week: number, 
    dayIndex: number, 
    dayData: TrainingDay
  ): Promise<void> {
    const athleteRef = doc(db, 'Athletes', userId);
    const athleteDoc = await getDoc(athleteRef);
    
    if (!athleteDoc.exists()) {
      throw new Error('ไม่พบข้อมูลนักกีฬา');
    }

    const data = athleteDoc.data();
    const weekData = data[`week_${week}`] || {};
    
    weekData[`day_${dayIndex + 1}`] = {
      day: dayData.day,
      description: dayData.description,
      pace: dayData.pace,
      type: dayData.type
    };

    await updateDoc(athleteRef, {
      [`week_${week}`]: weekData
    });
  },

  async cancelProgram(userId: string): Promise<void> {
    const athleteRef = doc(db, 'Athletes', userId);
    const userRef = doc(db, 'users', userId);

    await updateDoc(athleteRef, {
      programId: '',
      currentWeek: 1,
      isActive: false,
      week_1: {},
      week_2: {},
      week_3: {},
      week_4: {}
    });

    await updateDoc(userRef, {
      trainingPlan: ''
    });
  }
};