/**
 * Data Access Layer (DAL) for LinguaQuest
 * This layer combines all storage services and provides a unified interface
 */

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
import { AsyncStorageService } from './AsyncStorageService';
import { SecureStorageService } from './SecureStorageService';
import { SQLiteStorageService } from './SQLiteStorageService';
import {
  StorageError,
  ValidationError,
  validateUserId,
  validateWordId,
  validateCourseId,
  validateUserProfile,
  validateVocabularyItem,
  validateCourseProgress,
} from './utils';

export class DataAccessLayer implements StorageService {
  private asyncStorageService: AsyncStorageService;
  private secureStorageService: SecureStorageService;
  private sqliteStorageService: SQLiteStorageService;

  constructor() {
    this.asyncStorageService = new AsyncStorageService();
    this.secureStorageService = new SecureStorageService();
    this.sqliteStorageService = new SQLiteStorageService();
    
    // Initialize the SQLite database
    this.sqliteStorageService.initialize().catch(error => {
      console.error('Failed to initialize SQLite database:', error);
    });
  }

  // Authentication methods
  async saveAuthState(state: AuthState): Promise<void> {
    try {
      // Save sensitive data (tokens) in secure storage
      await this.secureStorageService.saveAuthState(state);
      
      // Save non-sensitive data in async storage
      const nonSensitiveState = {
        isLoggedIn: state.isLoggedIn,
        lastLogin: state.lastLogin,
        loginMethod: state.loginMethod,
      };
      await this.asyncStorageService.saveAuthState(nonSensitiveState);
    } catch (error) {
      throw new Error(`Failed to save auth state: ${error}`);
    }
  }

  async getAuthState(): Promise<AuthState | null> {
    try {
      // Get sensitive data from secure storage
      const secureState = await this.secureStorageService.getAuthState();
      
      // Get non-sensitive data from async storage
      const asyncState = await this.asyncStorageService.getAuthState();
      
      if (!secureState && !asyncState) {
        return null;
      }
      
      // Combine the data
      return {
        isLoggedIn: asyncState?.isLoggedIn || secureState?.isLoggedIn || false,
        authToken: secureState?.authToken || '',
        refreshToken: secureState?.refreshToken || '',
        lastLogin: asyncState?.lastLogin || secureState?.lastLogin || '',
        loginMethod: asyncState?.loginMethod || secureState?.loginMethod || 'email',
      };
    } catch (error) {
      throw new Error(`Failed to get auth state: ${error}`);
    }
  }

  async clearAuthState(): Promise<void> {
    try {
      // Clear data from all storage services
      await Promise.all([
        this.secureStorageService.clearAuthState(),
        this.asyncStorageService.clearAuthState(),
      ]);
    } catch (error) {
      throw new Error(`Failed to clear auth state: ${error}`);
    }
  }

  // User profile methods
  async saveUserProfile(profile: UserProfile): Promise<void> {
    try {
      // Validate the profile before saving
      validateUserProfile(profile);
      
      // Save to both async storage (for quick access) and SQLite (for persistence)
      await Promise.all([
        this.asyncStorageService.saveUserProfile(profile),
        this.sqliteStorageService.saveUserProfile(profile),
      ]);
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to save user profile: ${error}`);
    }
  }

  async getUserProfile(): Promise<UserProfile | null> {
    try {
      // Try to get from async storage first (faster)
      let profile = await this.asyncStorageService.getUserProfile();
      
      // If not found, try SQLite
      if (!profile) {
        profile = await this.sqliteStorageService.getUserProfile();
        
        // If found in SQLite, cache it in async storage for faster access next time
        if (profile) {
          await this.asyncStorageService.saveUserProfile(profile);
        }
      }
      
      return profile;
    } catch (error) {
      throw new Error(`Failed to get user profile: ${error}`);
    }
  }

  async updateUserProfile(profile: Partial<UserProfile>): Promise<void> {
    try {
      // Update in both storage services
      await Promise.all([
        this.asyncStorageService.updateUserProfile(profile),
        this.sqliteStorageService.updateUserProfile(profile),
      ]);
    } catch (error) {
      throw new Error(`Failed to update user profile: ${error}`);
    }
  }

  // User permissions methods
  async saveUserPermissions(permissions: UserPermissions): Promise<void> {
    try {
      await this.asyncStorageService.saveUserPermissions(permissions);
    } catch (error) {
      throw new Error(`Failed to save user permissions: ${error}`);
    }
  }

  async getUserPermissions(): Promise<UserPermissions | null> {
    try {
      return await this.asyncStorageService.getUserPermissions();
    } catch (error) {
      throw new Error(`Failed to get user permissions: ${error}`);
    }
  }

  async updateUserPermissions(
    permissions: Partial<UserPermissions>,
  ): Promise<void> {
    try {
      await this.asyncStorageService.updateUserPermissions(permissions);
    } catch (error) {
      throw new Error(`Failed to update user permissions: ${error}`);
    }
  }

  // User menus methods
  async saveUserMenus(menus: UserMenus): Promise<void> {
    try {
      await this.asyncStorageService.saveUserMenus(menus);
    } catch (error) {
      throw new Error(`Failed to save user menus: ${error}`);
    }
  }

  async getUserMenus(): Promise<UserMenus | null> {
    try {
      return await this.asyncStorageService.getUserMenus();
    } catch (error) {
      throw new Error(`Failed to get user menus: ${error}`);
    }
  }

  // Vocabulary methods
  async saveVocabulary(word: VocabularyItem): Promise<void> {
    try {
      // Validate the vocabulary item before saving
      validateVocabularyItem(word);
      
      // Save to SQLite database
      await this.sqliteStorageService.saveVocabulary(word);
      
      // Also cache in async storage for faster access
      await this.asyncStorageService.saveVocabulary(word);
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to save vocabulary: ${error}`);
    }
  }

  async getVocabulary(wordId: string): Promise<VocabularyItem | null> {
    try {
      // Try to get from async storage first (faster)
      let word = await this.asyncStorageService.getVocabulary(wordId);
      
      // If not found, try SQLite
      if (!word) {
        word = await this.sqliteStorageService.getVocabulary(wordId);
        
        // If found in SQLite, cache it in async storage for faster access next time
        if (word) {
          await this.asyncStorageService.saveVocabulary(word);
        }
      }
      
      return word;
    } catch (error) {
      throw new Error(`Failed to get vocabulary: ${error}`);
    }
  }

  async getAllVocabulary(): Promise<VocabularyItem[]> {
    try {
      // Get all vocabulary from SQLite database
      return await this.sqliteStorageService.getAllVocabulary();
    } catch (error) {
      throw new Error(`Failed to get all vocabulary: ${error}`);
    }
  }

  async searchVocabulary(query: string): Promise<VocabularyItem[]> {
    try {
      // Search vocabulary in SQLite database
      return await this.sqliteStorageService.searchVocabulary(query);
    } catch (error) {
      throw new Error(`Failed to search vocabulary: ${error}`);
    }
  }

  async updateVocabulary(
    wordId: string,
    updates: Partial<VocabularyItem>,
  ): Promise<void> {
    try {
      // Update in SQLite database
      await this.sqliteStorageService.updateVocabulary(wordId, updates);
      
      // Also update in async storage cache
      const existingWord = await this.asyncStorageService.getVocabulary(wordId);
      if (existingWord) {
        const updatedWord = { ...existingWord, ...updates };
        await this.asyncStorageService.saveVocabulary(updatedWord);
      }
    } catch (error) {
      throw new Error(`Failed to update vocabulary: ${error}`);
    }
  }

  async deleteVocabulary(wordId: string): Promise<void> {
    try {
      // Delete from SQLite database
      await this.sqliteStorageService.deleteVocabulary(wordId);
      
      // Also delete from async storage cache
      await this.asyncStorageService.deleteVocabulary(wordId);
    } catch (error) {
      throw new Error(`Failed to delete vocabulary: ${error}`);
    }
  }

  // Course progress methods
  async saveCourseProgress(progress: CourseProgress): Promise<void> {
    try {
      // Validate the course progress before saving
      validateCourseProgress(progress);
      
      // Save to SQLite database
      await this.sqliteStorageService.saveCourseProgress(progress);
      
      // Also cache in async storage for faster access
      await this.asyncStorageService.saveCourseProgress(progress);
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to save course progress: ${error}`);
    }
  }

  async getCourseProgress(courseId: string): Promise<CourseProgress | null> {
    try {
      // Try to get from async storage first (faster)
      let progress = await this.asyncStorageService.getCourseProgress(courseId);
      
      // If not found, try SQLite
      if (!progress) {
        progress = await this.sqliteStorageService.getCourseProgress(courseId);
        
        // If found in SQLite, cache it in async storage for faster access next time
        if (progress) {
          await this.asyncStorageService.saveCourseProgress(progress);
        }
      }
      
      return progress;
    } catch (error) {
      throw new Error(`Failed to get course progress: ${error}`);
    }
  }

  async getAllCourseProgress(): Promise<CourseProgress[]> {
    try {
      // Get all course progress from SQLite database
      return await this.sqliteStorageService.getAllCourseProgress();
    } catch (error) {
      throw new Error(`Failed to get all course progress: ${error}`);
    }
  }

  async updateCourseProgress(
    courseId: string,
    updates: Partial<CourseProgress>,
  ): Promise<void> {
    try {
      // Update in SQLite database
      await this.sqliteStorageService.updateCourseProgress(courseId, updates);
      
      // Also update in async storage cache
      const existingProgress = await this.asyncStorageService.getCourseProgress(
        courseId,
      );
      if (existingProgress) {
        const updatedProgress = { ...existingProgress, ...updates };
        await this.asyncStorageService.saveCourseProgress(updatedProgress);
      }
    } catch (error) {
      throw new Error(`Failed to update course progress: ${error}`);
    }
  }

  // Settings methods
  async saveSettings(settings: AppSettings): Promise<void> {
    try {
      await this.asyncStorageService.saveSettings(settings);
    } catch (error) {
      throw new Error(`Failed to save settings: ${error}`);
    }
  }

  async getSettings(): Promise<AppSettings | null> {
    try {
      return await this.asyncStorageService.getSettings();
    } catch (error) {
      throw new Error(`Failed to get settings: ${error}`);
    }
  }
}