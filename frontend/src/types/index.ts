export type Role = 'alumno' | 'maestro' | 'administrador';
export type CulturalArea =
  | 'historia'
  | 'tradiciones'
  | 'gastronomia'
  | 'arte'
  | 'programacion'
  | 'ingles'
  | 'teologia'
  | 'medicina';
export type DifficultyLevel = 'basico' | 'intermedio' | 'avanzado';

export interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  role: Role;
  avatarUrl?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface Category {
  id: string;
  name: string;
  area: CulturalArea;
  description: string;
  imageUrl?: string;
  isActive?: boolean;
  isAdminOnly?: boolean;
  _count?: {
    lessons: number;
    activities: number;
    quizzes: number;
  };
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  summary?: string;
  area: CulturalArea;
  difficulty: DifficultyLevel;
  isPublished: boolean;
  isAdminOnly?: boolean;
  orderIndex: number;
  categoryId: string;
  category?: { id: string; name: string; area: CulturalArea };
}

export interface AnswerOption {
  id: string;
  text: string;
  isCorrect?: boolean;
}

export interface Question {
  id: string;
  text: string;
  explanation?: string;
  points: number;
  orderIndex: number;
  options: AnswerOption[];
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  area: CulturalArea;
  difficulty: DifficultyLevel;
  timeLimit?: number;
  passingScore: number;
  isPublished: boolean;
  isAdminOnly?: boolean;
  categoryId: string;
  category?: { id: string; name: string };
  questions?: Question[];
  _count?: {
    questions: number;
  };
}

export interface SubmitQuizPayload {
  answers: {
    questionId: string;
    answerId: string;
  }[];
  timeTaken?: number;
}

export interface QuizReviewItem {
  questionId: string;
  questionText: string;
  selectedAnswerId: string | null;
  selectedAnswer: string | null;
  correctAnswerId: string | null;
  correctAnswer: string | null;
  isCorrect: boolean;
  explanation: string | null;
}

export interface SubmitQuizResponse {
  result: {
    id: string;
    score: number;
    maxScore: number;
    percentage: number;
    correctAnswers: number;
    wrongAnswers: number;
    passed: boolean;
  };
  summary: {
    totalQuestions: number;
    correctAnswers: number;
    wrongAnswers: number;
    score: number;
    maxScore: number;
    percentage: number;
    passed: boolean;
    pointsEarned: number;
  };
  review?: QuizReviewItem[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  condition: string;
  pointsReward: number;
  imageUrl?: string;
}

export interface UserProgress {
  id: string;
  totalPoints: number;
  currentLevel: number;
  currentStreak: number;
  longestStreak: number;
  lessonsRead: number;
  quizzesCompleted: number;
  activitiesDone: number;
  badges?: { badge: Badge; earnedAt: string }[];
  levelInfo?: {
    currentLevel: number;
    pointsInCurrentLevel: number;
    pointsForNextLevel: number;
    progressPercentage: number;
  };
}

