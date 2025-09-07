/**
 * Data models and interfaces for LinguaQuest local storage
 */

// User Authentication Model
export interface AuthState {
  isLoggedIn: boolean;
  authToken: string;
  refreshToken: string;
  lastLogin: string; // ISO date string
  loginMethod: "email" | "social" | "guest";
}

// User Profile Model
export interface UserProfile {
  userId: string;
  username: string;
  email: string;
  displayName: string;
  avatarUrl: string;
  createdAt: string; // ISO date string
  lastUpdated: string; // ISO date string
  learningLevel: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  targetLanguage: string; // Default: "en"
  learningGoals: string[];
  dailyGoalMinutes: number;
  streakCount: number;
  totalXP: number;
}

// User Permissions Model
export interface UserPermissions {
  userId: string;
  roles: string[]; // e.g., ["user", "premium", "beta_tester"]
  permissions: string[]; // e.g., ["access_premium_content", "offline_mode"]
  subscriptionStatus: "free" | "premium" | "trial";
  subscriptionExpiry: string; // ISO date string
}

// Permission Menus Model
export interface PermissionMenu {
  id: string;
  name: string;
  icon: string;
  route: string;
  requiredPermission: string;
  isVisible: boolean;
}

export interface UserMenus {
  userId: string;
  availableMenus: PermissionMenu[];
}

// Vocabulary Model
export interface VocabularyTranslation {
  targetLanguage: string;
  meaning: string;
  examples: string[];
}

export interface VocabularyItem {
  wordId: string;
  word: string;
  language: string;
  translations: VocabularyTranslation[];
  partOfSpeech: string;
  pronunciation: string;
  difficulty: number; // 1-5 scale
  memoryStrength: number; // Based on spaced repetition
  lastReviewed: string; // ISO date string
  nextReview: string; // ISO date string
  timesReviewed: number;
  timesCorrect: number;
}

// Course Progress Model
export interface TestScore {
  unitId: string;
  score: number;
  completedAt: string; // ISO date string
}

export interface CourseProgress {
  userId: string;
  courseId: string;
  enrolledAt: string; // ISO date string
  lastAccessed: string; // ISO date string
  progress: number; // 0-100
  completedUnits: string[];
  currentUnit: string;
  testScores: TestScore[];
}

// App Settings Model
export interface AppSettings {
  theme: "light" | "dark";
  notificationsEnabled: boolean;
  soundEnabled: boolean;
  autoPlayAudio: boolean;
  [key: string]: any; // Allow for additional settings
}