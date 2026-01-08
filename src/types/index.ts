export interface TrainingDay {
  day: string;
  description: string;
  pace: string;
  type: string;
}

export interface Drill {
  id: string;
  title: string;
  description: string;
  focus: string;
  setRange: string;
  step: string;
  subtitle: string;
  timeRange: string;
  videoUrl: string;
}

export interface Article {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface UserProgram {
  userId: string;
  userName: string;
  email: string;
  programId: string;
  currentWeek: number;
  isActive: boolean;
}

export interface ProgramStats {
  totalUsers: number;
  activeUsers: number;
  totalPrograms: number;
}

export type ViewType = 'dashboard' | 'users' | 'training' | 'drills' | 'articles';