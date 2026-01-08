import { collection, getDocs, doc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase.config';
import { Article } from '../types';

export const articleService = {
  async getAllArticles(): Promise<Article[]> {
    const articlesSnap = await getDocs(collection(db, 'articles'));
    return articlesSnap.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Article));
  },

  async createArticle(articleData: Omit<Article, 'id'>): Promise<void> {
    const newArticleRef = doc(collection(db, 'articles'));
    await setDoc(newArticleRef, articleData);
  },

  async updateArticle(articleId: string, articleData: Omit<Article, 'id'>): Promise<void> {
    await updateDoc(doc(db, 'articles', articleId), articleData);
  },

  async deleteArticle(articleId: string): Promise<void> {
    await deleteDoc(doc(db, 'articles', articleId));
  }
};