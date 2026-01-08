import { collection, getDocs, doc, getDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase.config';
import { UserProgram, ProgramStats } from '../types';

export const userService = {
  async getAllUsers(): Promise<UserProgram[]> {
    const usersSnap = await getDocs(collection(db, 'users'));
    const usersData: UserProgram[] = [];
    
    for (const userDoc of usersSnap.docs) {
      const userData = userDoc.data();
      if (userData.role !== 'admin') {
        const athleteDoc = await getDoc(doc(db, 'Athletes', userDoc.id));
        const athleteData = athleteDoc.exists() ? athleteDoc.data() : {};
        
        usersData.push({
          userId: userDoc.id,
          userName: userData.name || userData.email?.split('@')[0] || 'ไม่ระบุชื่อ',
          email: userData.email || '',
          programId: userData.trainingPlan || athleteData.programId || '',
          currentWeek: athleteData.currentWeek || 1,
          isActive: athleteData.isActive || false
        });
      }
    }

    return usersData;
  },

  async deleteUser(userId: string): Promise<void> {
    const athleteRef = doc(db, 'Athletes', userId);
    const athleteDoc = await getDoc(athleteRef);
    
    if (athleteDoc.exists()) {
      await deleteDoc(athleteRef);
    }
    
    await deleteDoc(doc(db, 'users', userId));
  },

  calculateStats(users: UserProgram[], totalPrograms: number): ProgramStats {
    return {
      totalUsers: users.length,
      activeUsers: users.filter(u => u.isActive).length,
      totalPrograms
    };
  }
};