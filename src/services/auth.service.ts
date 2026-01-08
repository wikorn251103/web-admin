import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase.config';

export const authService = {
  async login(email: string, password: string): Promise<{ success: boolean; isAdmin: boolean; error?: string }> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (!userDoc.exists() || userDoc.data().role !== 'admin') {
        await signOut(auth);
        return { success: false, isAdmin: false, error: 'คุณไม่มีสิทธิ์เข้าถึง Admin Dashboard' };
      }

      return { success: true, isAdmin: true };
    } catch (error: any) {
      let errorMessage = 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง';
      
      switch (error.code) {
        case 'auth/invalid-email':
          errorMessage = 'อีเมลไม่ถูกต้อง';
          break;
        case 'auth/user-not-found':
          errorMessage = 'ไม่พบผู้ใช้นี้';
          break;
        case 'auth/wrong-password':
          errorMessage = 'รหัสผ่านไม่ถูกต้อง';
          break;
        case 'auth/invalid-credential':
          errorMessage = 'อีเมลหรือรหัสผ่านไม่ถูกต้อง';
          break;
      }

      return { success: false, isAdmin: false, error: errorMessage };
    }
  },

  async logout(): Promise<void> {
    await signOut(auth);
  },

  onAuthChange(callback: (user: User | null, isAdmin: boolean) => void): () => void {
    return onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const isAdmin = userDoc.exists() && userDoc.data().role === 'admin';
        callback(user, isAdmin);
      } else {
        callback(null, false);
      }
    });
  }
};