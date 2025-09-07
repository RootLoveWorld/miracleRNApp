/**
 * AsyncStorage Service Implementation for LinguaQuest
 * Handles simple key-value storage for non-sensitive data
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageService } from './StorageService';
import {
  AuthState,
  UserProfile,
  UserPermissions,
  UserMenus,
  VocabularyItem,
  CourseProgress,
  AppSettings,
} from './models';
import {
  StorageError,
  ValidationError,
  validateUserId,
  validateWordId,
  validateCourseId,
  validateUserProfile,
  validateVocabularyItem,
  validateCourseProgress,
  retryOperation,
} from './utils';

export class AsyncStorageService implements StorageService {
  // Storage keys
  private readonly AUTH_STATE_KEY = 'auth_state';
  private readonly USER_PROFILE_KEY = 'user_profile';
  private readonly USER_PERMISSIONS_KEY = 'user_permissions';
  private readonly USER_MENUS_KEY = 'user_menus';
  private readonly APP_SETTINGS_KEY = 'app_settings';
  private readonly LEARNING_STATS_KEY = 'learning_stats';
  private readonly VOCABULARY_KEY = 'vocabulary';
  private readonly COURSE_PROGRESS_KEY = 'course_progress';

  // Authentication methods
  async saveAuthState(state: AuthState): Promise<void> {
    try {
      await AsyncStorage.setItem(this.AUTH_STATE_KEY, JSON.stringify(state));
    } catch (error) {
      throw new Error(`Failed to save auth state: ${error}`);
    }
  }

  async getAuthState(): Promise<AuthState | null> {
    try {
      const state = await AsyncStorage.getItem(this.AUTH_STATE_KEY);
      return state ? JSON.parse(state) : null;
    } catch (error) {
      throw new Error(`Failed to get auth state: ${error}`);
    }
  }

  async clearAuthState(): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.AUTH_STATE_KEY);
    } catch (error) {
      throw new Error(`Failed to clear auth state: ${error}`);
    }
  }

  // User profile methods
  async saveUserProfile(profile: UserProfile): Promise<void> {
    try {
      // Validate the profile before saving
      validateUserProfile(profile);
      
      await retryOperation(async () => {
        await AsyncStorage.setItem(this.USER_PROFILE_KEY, JSON.stringify(profile));
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to save user profile: ${error}`);
    }
  }

  async getUserProfile(): Promise<UserProfile | null> {
    try {
      const profile = await AsyncStorage.getItem(this.USER_PROFILE_KEY);
      return profile ? JSON.parse(profile) : null;
    } catch (error) {
      throw new Error(`Failed to get user profile: ${error}`);
    }
  }

  async updateUserProfile(profile: Partial<UserProfile>): Promise<void> {
    try {
      if (!profile.userId) {
        throw new ValidationError('User ID is required to update user profile');
      }
      
      validateUserId(profile.userId);
      
      const existingProfile = await this.getUserProfile();
      if (existingProfile) {
        const updatedProfile = { ...existingProfile, ...profile };
        await this.saveUserProfile(updatedProfile);
      } else {
        throw new StorageError('User profile not found');
      }
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to update user profile: ${error}`);
    }
  }

  // User permissions methods
  async saveUserPermissions(permissions: UserPermissions): Promise<void> {
    try {
      await AsyncStorage.setItem(
        this.USER_PERMISSIONS_KEY,
        JSON.stringify(permissions),
      );
    } catch (error) {
      throw new Error(`Failed to save user permissions: ${error}`);
    }
  }

  async getUserPermissions(): Promise<UserPermissions | null> {
    try {
      const permissions = await AsyncStorage.getItem(this.USER_PERMISSIONS_KEY);
      return permissions ? JSON.parse(permissions) : null;
    } catch (error) {
      throw new Error(`Failed to get user permissions: ${error}`);
    }
  }

  async updateUserPermissions(
    permissions: Partial<UserPermissions>,
  ): Promise<void> {
    try {
      const existingPermissions = await this.getUserPermissions();
      if (existingPermissions) {
        const updatedPermissions = { ...existingPermissions, ...permissions };
        await this.saveUserPermissions(updatedPermissions);
      } else {
        throw new Error('User permissions not found');
      }
    } catch (error) {
      throw new Error(`Failed to update user permissions: ${error}`);
    }
  }

  // User menus methods
  async saveUserMenus(menus: UserMenus): Promise<void> {
    try {
      await AsyncStorage.setItem(this.USER_MENUS_KEY, JSON.stringify(menus));
    } catch (error) {
      throw new Error(`Failed to save user menus: ${error}`);
    }
  }

  async getUserMenus(): Promise<UserMenus | null> {
    try {
      const menus = await AsyncStorage.getItem(this.USER_MENUS_KEY);
      return menus ? JSON.parse(menus) : null;
    } catch (error) {
      throw new Error(`Failed to get user menus: ${error}`);
    }
  }

  // Vocabulary methods
  async saveVocabulary(word: VocabularyItem): Promise<void> {
    try {
      // Validate the vocabulary item before saving
      validateVocabularyItem(word);
      
      // For AsyncStorage, we'll store vocabulary as a map for easier access
      const vocabularyMap = await this.getAllVocabularyAsMap();
      vocabularyMap[word.wordId] = word;
      await retryOperation(async () => {
        await AsyncStorage.setItem(
          this.VOCABULARY_KEY,
          JSON.stringify(Object.values(vocabularyMap)),
        );
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to save vocabulary: ${error}`);
    }
  }

  async getVocabulary(wordId: string): Promise<VocabularyItem | null> {
    try {
      const vocabularyMap = await this.getAllVocabularyAsMap();
      return vocabularyMap[wordId] || null;
    } catch (error) {
      throw new Error(`Failed to get vocabulary: ${error}`);
    }
  }

  async getAllVocabulary(): Promise<VocabularyItem[]> {
    try {
      const vocabulary = await AsyncStorage.getItem(this.VOCABULARY_KEY);
      return vocabulary ? JSON.parse(vocabulary) : [];
    } catch (error) {
      throw new Error(`Failed to get all vocabulary: ${error}`);
    }
  }

  async searchVocabulary(query: string): Promise<VocabularyItem[]> {
    try {
      const allVocabulary = await this.getAllVocabulary();
      return allVocabulary.filter(
        item =>
          item.word.toLowerCase().includes(query.toLowerCase()) ||
          item.translations.some(translation =>
            translation.meaning.toLowerCase().includes(query.toLowerCase()),
          ),
      );
    } catch (error) {
      throw new Error(`Failed to search vocabulary: ${error}`);
    }
  }

  async updateVocabulary(
    wordId: string,
    updates: Partial<VocabularyItem>,
  ): Promise<void> {
    try {
      validateWordId(wordId);
      
      const existingWord = await this.getVocabulary(wordId);
      if (existingWord) {
        const updatedWord = { ...existingWord, ...updates };
        await this.saveVocabulary(updatedWord);
      } else {
        throw new StorageError(`Vocabulary item with id ${wordId} not found`);
      }
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to update vocabulary: ${error}`);
    }
  }

  async deleteVocabulary(wordId: string): Promise<void> {
    try {
      const vocabularyMap = await this.getAllVocabularyAsMap();
      if (vocabularyMap[wordId]) {
        delete vocabularyMap[wordId];
        await AsyncStorage.setItem(
          this.VOCABULARY_KEY,
          JSON.stringify(Object.values(vocabularyMap)),
        );
      } else {
        throw new Error(`Vocabulary item with id ${wordId} not found`);
      }
    } catch (error) {
      throw new Error(`Failed to delete vocabulary: ${error}`);
    }
  }

  // Course progress methods
  async saveCourseProgress(progress: CourseProgress): Promise<void> {
    try {
      // Validate the course progress before saving
      validateCourseProgress(progress);
      
      const progressMap = await this.getAllCourseProgressAsMap();
      progressMap[progress.courseId] = progress;
      await retryOperation(async () => {
        await AsyncStorage.setItem(
          this.COURSE_PROGRESS_KEY,
          JSON.stringify(Object.values(progressMap)),
        );
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to save course progress: ${error}`);
    }
  }

  async getCourseProgress(courseId: string): Promise<CourseProgress | null> {
    try {
      const progressMap = await this.getAllCourseProgressAsMap();
      return progressMap[courseId] || null;
    } catch (error) {
      throw new Error(`Failed to get course progress: ${error}`);
    }
  }

  async getAllCourseProgress(): Promise<CourseProgress[]> {
    try {
      const progress = await AsyncStorage.getItem(this.COURSE_PROGRESS_KEY);
      return progress ? JSON.parse(progress) : [];
    } catch (error) {
      throw new Error(`Failed to get all course progress: ${error}`);
    }
  }

  async updateCourseProgress(
    courseId: string,
    updates: Partial<CourseProgress>,
  ): Promise<void> {
    try {
      validateCourseId(courseId);
      
      const existingProgress = await this.getCourseProgress(courseId);
      if (existingProgress) {
        const updatedProgress = { ...existingProgress, ...updates };
        await this.saveCourseProgress(updatedProgress);
      } else {
        throw new StorageError(`Course progress for courseId ${courseId} not found`);
      }
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to update course progress: ${error}`);
    }
  }

  // Settings methods
  async saveSettings(settings: AppSettings): Promise<void> {
    try {
      await AsyncStorage.setItem(this.APP_SETTINGS_KEY, JSON.stringify(settings));
    } catch (error) {
      throw new Error(`Failed to save settings: ${error}`);
    }
  }

  async getSettings(): Promise<AppSettings | null> {
    try {
      const settings = await AsyncStorage.getItem(this.APP_SETTINGS_KEY);
      return settings ? JSON.parse(settings) : null;
    } catch (error) {
      throw new Error(`Failed to get settings: ${error}`);
    }
  }

  // Helper methods
  private async getAllVocabularyAsMap(): Promise<{
    [key: string]: VocabularyItem;
  }> {
    try {
      const vocabulary = await this.getAllVocabulary();
      const map: { [key: string]: VocabularyItem } = {};
      vocabulary.forEach(item => {
        map[item.wordId] = item;
      });
      return map;
    } catch (error) {
      throw new Error(`Failed to get vocabulary as map: ${error}`);
    }
  }

  private async getAllCourseProgressAsMap(): Promise<{
    [key: string]: CourseProgress;
  }> {
    try {
      const progress = await this.getAllCourseProgress();
      const map: { [key: string]: CourseProgress } = {};
      progress.forEach(item => {
        map[item.courseId] = item;
      });
      return map;
    } catch (error) {
      throw new Error(`Failed to get course progress as map: ${error}`);
    }
  }
}