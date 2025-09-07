/**
 * Storage Service Interface for LinguaQuest
 * This interface defines the contract for all storage implementations
 */

import {
  AuthState,
  UserProfile,
  UserPermissions,
  UserMenus,
  VocabularyItem,
  CourseProgress,
  AppSettings,
} from './models';

export interface StorageService {
  // Authentication methods
  saveAuthState(state: AuthState): Promise<void>;
  getAuthState(): Promise<AuthState | null>;
  clearAuthState(): Promise<void>;

  // User profile methods
  saveUserProfile(profile: UserProfile): Promise<void>;
  getUserProfile(): Promise<UserProfile | null>;
  updateUserProfile(profile: Partial<UserProfile>): Promise<void>;

  // User permissions methods
  saveUserPermissions(permissions: UserPermissions): Promise<void>;
  getUserPermissions(): Promise<UserPermissions | null>;
  updateUserPermissions(permissions: Partial<UserPermissions>): Promise<void>;

  // User menus methods
  saveUserMenus(menus: UserMenus): Promise<void>;
  getUserMenus(): Promise<UserMenus | null>;

  // Vocabulary methods
  saveVocabulary(word: VocabularyItem): Promise<void>;
  getVocabulary(wordId: string): Promise<VocabularyItem | null>;
  getAllVocabulary(): Promise<VocabularyItem[]>;
  searchVocabulary(query: string): Promise<VocabularyItem[]>;
  updateVocabulary(
    wordId: string,
    updates: Partial<VocabularyItem>,
  ): Promise<void>;
  deleteVocabulary(wordId: string): Promise<void>;

  // Course progress methods
  saveCourseProgress(progress: CourseProgress): Promise<void>;
  getCourseProgress(courseId: string): Promise<CourseProgress | null>;
  getAllCourseProgress(): Promise<CourseProgress[]>;
  updateCourseProgress(
    courseId: string,
    updates: Partial<CourseProgress>,
  ): Promise<void>;

  // Settings methods
  saveSettings(settings: AppSettings): Promise<void>;
  getSettings(): Promise<AppSettings | null>;
}