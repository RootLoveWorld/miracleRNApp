/**
 * SecureStore Service Implementation for LinguaQuest
 * Handles secure storage of sensitive data like authentication tokens
 */

import * as Keychain from 'react-native-keychain';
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
  retryOperation,
} from './utils';

export class SecureStorageService implements StorageService {
  // Secure storage keys
  private readonly AUTH_TOKEN_KEY = 'auth_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';
  private readonly SECURE_AUTH_STATE_KEY = 'secure_auth_state';

  // Authentication methods
  async saveAuthState(state: AuthState): Promise<void> {
    try {
      // Store sensitive tokens securely
      if (state.authToken) {
        await retryOperation(async () => {
          await Keychain.setGenericPassword(
            this.AUTH_TOKEN_KEY,
            state.authToken,
            {
              service: this.AUTH_TOKEN_KEY,
            },
          );
        });
      }

      if (state.refreshToken) {
        await retryOperation(async () => {
          await Keychain.setGenericPassword(
            this.REFRESH_TOKEN_KEY,
            state.refreshToken,
            {
              service: this.REFRESH_TOKEN_KEY,
            },
          );
        });
      }

      // Store non-sensitive auth data in regular storage
      const nonSensitiveAuthState = {
        isLoggedIn: state.isLoggedIn,
        lastLogin: state.lastLogin,
        loginMethod: state.loginMethod,
      };

      await retryOperation(async () => {
        await Keychain.setGenericPassword(
          this.SECURE_AUTH_STATE_KEY,
          JSON.stringify(nonSensitiveAuthState),
          {
            service: this.SECURE_AUTH_STATE_KEY,
          },
        );
      });
    } catch (error) {
      throw new StorageError(`Failed to save auth state securely: ${error}`);
    }
  }

  async getAuthState(): Promise<AuthState | null> {
    try {
      // Retrieve auth tokens securely
      const authTokenResult = await Keychain.getGenericPassword({
        service: this.AUTH_TOKEN_KEY,
      });

      const refreshTokenResult = await Keychain.getGenericPassword({
        service: this.REFRESH_TOKEN_KEY,
      });

      const secureAuthStateResult = await Keychain.getGenericPassword({
        service: this.SECURE_AUTH_STATE_KEY,
      });

      if (!authTokenResult || !refreshTokenResult || !secureAuthStateResult) {
        return null;
      }

      const secureAuthState = JSON.parse(secureAuthStateResult.password);

      return {
        isLoggedIn: secureAuthState.isLoggedIn,
        authToken: authTokenResult.password,
        refreshToken: refreshTokenResult.password,
        lastLogin: secureAuthState.lastLogin,
        loginMethod: secureAuthState.loginMethod,
      };
    } catch (error) {
      throw new Error(`Failed to get auth state securely: ${error}`);
    }
  }

  async clearAuthState(): Promise<void> {
    try {
      await Keychain.resetGenericPassword({
        service: this.AUTH_TOKEN_KEY,
      });

      await Keychain.resetGenericPassword({
        service: this.REFRESH_TOKEN_KEY,
      });

      await Keychain.resetGenericPassword({
        service: this.SECURE_AUTH_STATE_KEY,
      });
    } catch (error) {
      throw new Error(`Failed to clear auth state securely: ${error}`);
    }
  }

  // User profile methods (delegated to AsyncStorage for non-sensitive data)
  async saveUserProfile(profile: UserProfile): Promise<void> {
    // This would typically delegate to AsyncStorage for non-sensitive user profile data
    throw new Error(
      'User profile should be stored in AsyncStorage, not SecureStorage',
    );
  }

  async getUserProfile(): Promise<UserProfile | null> {
    // This would typically delegate to AsyncStorage for non-sensitive user profile data
    throw new Error(
      'User profile should be retrieved from AsyncStorage, not SecureStorage',
    );
  }

  async updateUserProfile(profile: Partial<UserProfile>): Promise<void> {
    // This would typically delegate to AsyncStorage for non-sensitive user profile data
    throw new Error(
      'User profile should be updated in AsyncStorage, not SecureStorage',
    );
  }

  // User permissions methods (delegated to AsyncStorage for non-sensitive data)
  async saveUserPermissions(permissions: UserPermissions): Promise<void> {
    // This would typically delegate to AsyncStorage for non-sensitive user permissions data
    throw new Error(
      'User permissions should be stored in AsyncStorage, not SecureStorage',
    );
  }

  async getUserPermissions(): Promise<UserPermissions | null> {
    // This would typically delegate to AsyncStorage for non-sensitive user permissions data
    throw new Error(
      'User permissions should be retrieved from AsyncStorage, not SecureStorage',
    );
  }

  async updateUserPermissions(
    permissions: Partial<UserPermissions>,
  ): Promise<void> {
    // This would typically delegate to AsyncStorage for non-sensitive user permissions data
    throw new Error(
      'User permissions should be updated in AsyncStorage, not SecureStorage',
    );
  }

  // User menus methods (delegated to AsyncStorage for non-sensitive data)
  async saveUserMenus(menus: UserMenus): Promise<void> {
    // This would typically delegate to AsyncStorage for non-sensitive user menus data
    throw new Error(
      'User menus should be stored in AsyncStorage, not SecureStorage',
    );
  }

  async getUserMenus(): Promise<UserMenus | null> {
    // This would typically delegate to AsyncStorage for non-sensitive user menus data
    throw new Error(
      'User menus should be retrieved from AsyncStorage, not SecureStorage',
    );
  }

  // Vocabulary methods (delegated to SQLite for complex data)
  async saveVocabulary(word: VocabularyItem): Promise<void> {
    // This would typically delegate to SQLite for complex vocabulary data
    throw new Error(
      'Vocabulary should be stored in SQLite database, not SecureStorage',
    );
  }

  async getVocabulary(wordId: string): Promise<VocabularyItem | null> {
    // This would typically delegate to SQLite for complex vocabulary data
    throw new Error(
      'Vocabulary should be retrieved from SQLite database, not SecureStorage',
    );
  }

  async getAllVocabulary(): Promise<VocabularyItem[]> {
    // This would typically delegate to SQLite for complex vocabulary data
    throw new Error(
      'Vocabulary should be retrieved from SQLite database, not SecureStorage',
    );
  }

  async searchVocabulary(query: string): Promise<VocabularyItem[]> {
    // This would typically delegate to SQLite for complex vocabulary data
    throw new Error(
      'Vocabulary should be searched in SQLite database, not SecureStorage',
    );
  }

  async updateVocabulary(
    wordId: string,
    updates: Partial<VocabularyItem>,
  ): Promise<void> {
    // This would typically delegate to SQLite for complex vocabulary data
    throw new Error(
      'Vocabulary should be updated in SQLite database, not SecureStorage',
    );
  }

  async deleteVocabulary(wordId: string): Promise<void> {
    // This would typically delegate to SQLite for complex vocabulary data
    throw new Error(
      'Vocabulary should be deleted from SQLite database, not SecureStorage',
    );
  }

  // Course progress methods (delegated to SQLite for complex data)
  async saveCourseProgress(progress: CourseProgress): Promise<void> {
    // This would typically delegate to SQLite for complex course progress data
    throw new Error(
      'Course progress should be stored in SQLite database, not SecureStorage',
    );
  }

  async getCourseProgress(courseId: string): Promise<CourseProgress | null> {
    // This would typically delegate to SQLite for complex course progress data
    throw new Error(
      'Course progress should be retrieved from SQLite database, not SecureStorage',
    );
  }

  async getAllCourseProgress(): Promise<CourseProgress[]> {
    // This would typically delegate to SQLite for complex course progress data
    throw new Error(
      'Course progress should be retrieved from SQLite database, not SecureStorage',
    );
  }

  async updateCourseProgress(
    courseId: string,
    updates: Partial<CourseProgress>,
  ): Promise<void> {
    // This would typically delegate to SQLite for complex course progress data
    throw new Error(
      'Course progress should be updated in SQLite database, not SecureStorage',
    );
  }

  // Settings methods (delegated to AsyncStorage for non-sensitive data)
  async saveSettings(settings: AppSettings): Promise<void> {
    // This would typically delegate to AsyncStorage for non-sensitive settings data
    throw new Error(
      'Settings should be stored in AsyncStorage, not SecureStorage',
    );
  }

  async getSettings(): Promise<AppSettings | null> {
    // This would typically delegate to AsyncStorage for non-sensitive settings data
    throw new Error(
      'Settings should be retrieved from AsyncStorage, not SecureStorage',
    );
  }
}