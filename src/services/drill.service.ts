import { collection, getDocs, doc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase.config';
import { Drill } from '../types';

export const drillService = {
  async getAllDrills(): Promise<Drill[]> {
    const drillsSnap = await getDocs(collection(db, 'drills_run'));
    return drillsSnap.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Drill));
  },

  async createDrill(drillData: Omit<Drill, 'id'>): Promise<void> {
    const newDrillRef = doc(collection(db, 'drills_run'));
    await setDoc(newDrillRef, drillData);
  },

  async updateDrill(drillId: string, drillData: Omit<Drill, 'id'>): Promise<void> {
    await updateDoc(doc(db, 'drills_run', drillId), drillData);
  },

  async deleteDrill(drillId: string): Promise<void> {
    await deleteDoc(doc(db, 'drills_run', drillId));
  }
};