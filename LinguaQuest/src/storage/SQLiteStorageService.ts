/**
 * SQLite Service Implementation for LinguaQuest
 * Handles complex relational data storage using SQLite database
 */

import SQLite from 'react-native-sqlite-storage';
import { StorageService } from './StorageService';
import {
  AuthState,
  UserProfile,
  UserPermissions,
  UserMenus,
  VocabularyItem,
  CourseProgress,
  AppSettings,
  VocabularyTranslation,
  TestScore,
} from './models';
import {
  initializeDatabase,
  DATABASE_NAME,
  DATABASE_VERSION,
  DATABASE_DISPLAY_NAME,
  DATABASE_SIZE,
} from './database';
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

export class SQLiteStorageService implements StorageService {
  private db: SQLite.SQLiteDatabase | null = null;

  // Initialize the database connection
  async initialize(): Promise<void> {
    try {
      this.db = await initializeDatabase();
    } catch (error) {
      throw new Error(`Failed to initialize SQLite database: ${error}`);
    }
  }

  // Close the database connection
  async close(): Promise<void> {
    if (this.db) {
      try {
        await SQLite.closeDatabase(this.db);
        this.db = null;
      } catch (error) {
        throw new Error(`Failed to close SQLite database: ${error}`);
      }
    }
  }

  // Authentication methods (delegated to SecureStorage for sensitive data)
  async saveAuthState(state: AuthState): Promise<void> {
    // This would typically delegate to SecureStorage for sensitive auth data
    throw new Error(
      'Auth state should be stored in SecureStorage, not SQLite database',
    );
  }

  async getAuthState(): Promise<AuthState | null> {
    // This would typically delegate to SecureStorage for sensitive auth data
    throw new Error(
      'Auth state should be retrieved from SecureStorage, not SQLite database',
    );
  }

  async clearAuthState(): Promise<void> {
    // This would typically delegate to SecureStorage for sensitive auth data
    throw new Error(
      'Auth state should be cleared from SecureStorage, not SQLite database',
    );
  }

  // User profile methods
  async saveUserProfile(profile: UserProfile): Promise<void> {
    if (!this.db) {
      throw new StorageError('Database not initialized');
    }

    try {
      // Validate the profile before saving
      validateUserProfile(profile);
      
      await retryOperation(async () => {
        await this.db!.executeSql(
          `
          INSERT OR REPLACE INTO users (
            userId, username, email, displayName, avatarUrl, 
            createdAt, lastUpdated, learningLevel, targetLanguage,
            dailyGoalMinutes, streakCount, totalXP
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `,
          [
            profile.userId,
            profile.username,
            profile.email,
            profile.displayName,
            profile.avatarUrl,
            profile.createdAt,
            profile.lastUpdated,
            profile.learningLevel,
            profile.targetLanguage,
            profile.dailyGoalMinutes,
            profile.streakCount,
            profile.totalXP,
          ],
        );
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to save user profile: ${error}`);
    }
  }

  async getUserProfile(): Promise<UserProfile | null> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      const results = await this.db.executeSql(
        'SELECT * FROM users ORDER BY userId LIMIT 1',
      );

      if (results[0].rows.length > 0) {
        const row = results[0].rows.item(0);
        return {
          userId: row.userId,
          username: row.username,
          email: row.email,
          displayName: row.displayName,
          avatarUrl: row.avatarUrl,
          createdAt: row.createdAt,
          lastUpdated: row.lastUpdated,
          learningLevel: row.learningLevel,
          targetLanguage: row.targetLanguage,
          learningGoals: [], // This would need to be stored separately or in a different table
          dailyGoalMinutes: row.dailyGoalMinutes,
          streakCount: row.streakCount,
          totalXP: row.totalXP,
        };
      }

      return null;
    } catch (error) {
      throw new Error(`Failed to get user profile: ${error}`);
    }
  }

  async updateUserProfile(profile: Partial<UserProfile>): Promise<void> {
    if (!this.db) {
      throw new StorageError('Database not initialized');
    }

    try {
      if (!profile.userId) {
        throw new ValidationError('User ID is required to update user profile');
      }
      
      validateUserId(profile.userId);
      
      // Build dynamic update query based on provided fields
      const fields: string[] = [];
      const values: any[] = [];

      Object.entries(profile).forEach(([key, value]) => {
        // Skip userId as it's the primary key and shouldn't be updated
        if (key !== 'userId' && value !== undefined) {
          fields.push(`${key} = ?`);
          values.push(value);
        }
      });

      if (fields.length === 0) {
        throw new ValidationError('No valid fields to update');
      }

      // Add userId to the end for the WHERE clause
      values.push(profile.userId);

      const query = `UPDATE users SET ${fields.join(', ')} WHERE userId = ?`;
      await retryOperation(async () => {
        await this.db!.executeSql(query, values);
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to update user profile: ${error}`);
    }
  }

  // User permissions methods (delegated to AsyncStorage for non-sensitive data)
  async saveUserPermissions(permissions: UserPermissions): Promise<void> {
    // This would typically delegate to AsyncStorage for non-sensitive user permissions data
    throw new Error(
      'User permissions should be stored in AsyncStorage, not SQLite database',
    );
  }

  async getUserPermissions(): Promise<UserPermissions | null> {
    // This would typically delegate to AsyncStorage for non-sensitive user permissions data
    throw new Error(
      'User permissions should be retrieved from AsyncStorage, not SQLite database',
    );
  }

  async updateUserPermissions(
    permissions: Partial<UserPermissions>,
  ): Promise<void> {
    // This would typically delegate to AsyncStorage for non-sensitive user permissions data
    throw new Error(
      'User permissions should be updated in AsyncStorage, not SQLite database',
    );
  }

  // User menus methods (delegated to AsyncStorage for non-sensitive data)
  async saveUserMenus(menus: UserMenus): Promise<void> {
    // This would typically delegate to AsyncStorage for non-sensitive user menus data
    throw new Error(
      'User menus should be stored in AsyncStorage, not SQLite database',
    );
  }

  async getUserMenus(): Promise<UserMenus | null> {
    // This would typically delegate to AsyncStorage for non-sensitive user menus data
    throw new Error(
      'User menus should be retrieved from AsyncStorage, not SQLite database',
    );
  }

  // Vocabulary methods
  async saveVocabulary(word: VocabularyItem): Promise<void> {
    if (!this.db) {
      throw new StorageError('Database not initialized');
    }

    try {
      // Validate the vocabulary item before saving
      validateVocabularyItem(word);
      
      await retryOperation(async () => {
        await this.db!.executeSql(
          `
          INSERT OR REPLACE INTO vocabulary (
            wordId, word, language, translations, partOfSpeech,
            pronunciation, difficulty, memoryStrength, lastReviewed,
            nextReview, timesReviewed, timesCorrect, userId
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `,
          [
            word.wordId,
            word.word,
            word.language,
            JSON.stringify(word.translations),
            word.partOfSpeech,
            word.pronunciation,
            word.difficulty,
            word.memoryStrength,
            word.lastReviewed,
            word.nextReview,
            word.timesReviewed,
            word.timesCorrect,
            word.userId,
          ],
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
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      const results = await this.db.executeSql(
        'SELECT * FROM vocabulary WHERE wordId = ?',
        [wordId],
      );

      if (results[0].rows.length > 0) {
        const row = results[0].rows.item(0);
        return {
          wordId: row.wordId,
          word: row.word,
          language: row.language,
          translations: JSON.parse(row.translations),
          partOfSpeech: row.partOfSpeech,
          pronunciation: row.pronunciation,
          difficulty: row.difficulty,
          memoryStrength: row.memoryStrength,
          lastReviewed: row.lastReviewed,
          nextReview: row.nextReview,
          timesReviewed: row.timesReviewed,
          timesCorrect: row.timesCorrect,
          userId: row.userId,
        };
      }

      return null;
    } catch (error) {
      throw new Error(`Failed to get vocabulary: ${error}`);
    }
  }

  async getAllVocabulary(): Promise<VocabularyItem[]> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      const results = await this.db.executeSql('SELECT * FROM vocabulary');
      const vocabulary: VocabularyItem[] = [];

      for (let i = 0; i < results[0].rows.length; i++) {
        const row = results[0].rows.item(i);
        vocabulary.push({
          wordId: row.wordId,
          word: row.word,
          language: row.language,
          translations: JSON.parse(row.translations),
          partOfSpeech: row.partOfSpeech,
          pronunciation: row.pronunciation,
          difficulty: row.difficulty,
          memoryStrength: row.memoryStrength,
          lastReviewed: row.lastReviewed,
          nextReview: row.nextReview,
          timesReviewed: row.timesReviewed,
          timesCorrect: row.timesCorrect,
          userId: row.userId,
        });
      }

      return vocabulary;
    } catch (error) {
      throw new Error(`Failed to get all vocabulary: ${error}`);
    }
  }

  async searchVocabulary(query: string): Promise<VocabularyItem[]> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      const results = await this.db.executeSql(
        `
        SELECT * FROM vocabulary 
        WHERE word LIKE ? OR translations LIKE ?
        `,
        [`%${query}%`, `%${query}%`],
      );

      const vocabulary: VocabularyItem[] = [];

      for (let i = 0; i < results[0].rows.length; i++) {
        const row = results[0].rows.item(i);
        vocabulary.push({
          wordId: row.wordId,
          word: row.word,
          language: row.language,
          translations: JSON.parse(row.translations),
          partOfSpeech: row.partOfSpeech,
          pronunciation: row.pronunciation,
          difficulty: row.difficulty,
          memoryStrength: row.memoryStrength,
          lastReviewed: row.lastReviewed,
          nextReview: row.nextReview,
          timesReviewed: row.timesReviewed,
          timesCorrect: row.timesCorrect,
          userId: row.userId,
        });
      }

      return vocabulary;
    } catch (error) {
      throw new Error(`Failed to search vocabulary: ${error}`);
    }
  }

  async updateVocabulary(
    wordId: string,
    updates: Partial<VocabularyItem>,
  ): Promise<void> {
    if (!this.db) {
      throw new StorageError('Database not initialized');
    }

    try {
      validateWordId(wordId);
      
      // Build dynamic update query based on provided fields
      const fields: string[] = [];
      const values: any[] = [];

      Object.entries(updates).forEach(([key, value]) => {
        // Skip wordId as it's the primary key and shouldn't be updated
        if (key !== 'wordId' && value !== undefined) {
          if (key === 'translations') {
            fields.push(`${key} = ?`);
            values.push(JSON.stringify(value));
          } else {
            fields.push(`${key} = ?`);
            values.push(value);
          }
        }
      });

      if (fields.length === 0) {
        throw new ValidationError('No valid fields to update');
      }

      // Add wordId to the end for the WHERE clause
      values.push(wordId);

      const query = `UPDATE vocabulary SET ${fields.join(', ')} WHERE wordId = ?`;
      await retryOperation(async () => {
        await this.db!.executeSql(query, values);
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to update vocabulary: ${error}`);
    }
  }

  async deleteVocabulary(wordId: string): Promise<void> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      await this.db.executeSql('DELETE FROM vocabulary WHERE wordId = ?', [
        wordId,
      ]);
    } catch (error) {
      throw new Error(`Failed to delete vocabulary: ${error}`);
    }
  }

  // Course progress methods
  async saveCourseProgress(progress: CourseProgress): Promise<void> {
    if (!this.db) {
      throw new StorageError('Database not initialized');
    }

    try {
      // Validate the course progress before saving
      validateCourseProgress(progress);
      
      // Save or update user course progress
      await retryOperation(async () => {
        await this.db!.executeSql(
          `
          INSERT OR REPLACE INTO userCourseProgress (
            userId, courseId, enrolledAt, lastAccessed, progress, currentUnit
          ) VALUES (?, ?, ?, ?, ?, ?)
          `,
          [
            progress.userId,
            progress.courseId,
            progress.enrolledAt,
            progress.lastAccessed,
            progress.progress,
            progress.currentUnit,
          ],
        );

        // Save test scores
        for (const score of progress.testScores) {
          // Generate a unique scoreId (in a real app, this would be generated properly)
          const scoreId = `${progress.userId}-${progress.courseId}-${score.unitId}-${score.completedAt}`;
          
          await this.db!.executeSql(
            `
            INSERT OR REPLACE INTO userTestScores (
              scoreId, userId, courseId, unitId, score, completedAt
            ) VALUES (?, ?, ?, ?, ?, ?)
            `,
            [
              scoreId,
              progress.userId,
              progress.courseId,
              score.unitId,
              score.score,
              score.completedAt,
            ],
          );
        }
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to save course progress: ${error}`);
    }
  }

  async getCourseProgress(courseId: string): Promise<CourseProgress | null> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      // Get course progress
      const progressResults = await this.db.executeSql(
        'SELECT * FROM userCourseProgress WHERE courseId = ? LIMIT 1',
        [courseId],
      );

      if (progressResults[0].rows.length === 0) {
        return null;
      }

      const progressRow = progressResults[0].rows.item(0);

      // Get test scores for this course
      const scoresResults = await this.db.executeSql(
        'SELECT * FROM userTestScores WHERE courseId = ?',
        [courseId],
      );

      const testScores: TestScore[] = [];
      for (let i = 0; i < scoresResults[0].rows.length; i++) {
        const row = scoresResults[0].rows.item(i);
        testScores.push({
          unitId: row.unitId,
          score: row.score,
          completedAt: row.completedAt,
        });
      }

      return {
        userId: progressRow.userId,
        courseId: progressRow.courseId,
        enrolledAt: progressRow.enrolledAt,
        lastAccessed: progressRow.lastAccessed,
        progress: progressRow.progress,
        completedUnits: [], // This would need to be stored separately or in a different table
        currentUnit: progressRow.currentUnit,
        testScores,
      };
    } catch (error) {
      throw new Error(`Failed to get course progress: ${error}`);
    }
  }

  async getAllCourseProgress(): Promise<CourseProgress[]> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      // Get all course progress records
      const progressResults = await this.db.executeSql(
        'SELECT * FROM userCourseProgress',
      );

      const courseProgress: CourseProgress[] = [];

      for (let i = 0; i < progressResults[0].rows.length; i++) {
        const progressRow = progressResults[0].rows.item(i);

        // Get test scores for this course
        const scoresResults = await this.db.executeSql(
          'SELECT * FROM userTestScores WHERE courseId = ?',
          [progressRow.courseId],
        );

        const testScores: TestScore[] = [];
        for (let j = 0; j < scoresResults[0].rows.length; j++) {
          const row = scoresResults[0].rows.item(j);
          testScores.push({
            unitId: row.unitId,
            score: row.score,
            completedAt: row.completedAt,
          });
        }

        courseProgress.push({
          userId: progressRow.userId,
          courseId: progressRow.courseId,
          enrolledAt: progressRow.enrolledAt,
          lastAccessed: progressRow.lastAccessed,
          progress: progressRow.progress,
          completedUnits: [], // This would need to be stored separately or in a different table
          currentUnit: progressRow.currentUnit,
          testScores,
        });
      }

      return courseProgress;
    } catch (error) {
      throw new Error(`Failed to get all course progress: ${error}`);
    }
  }

  async updateCourseProgress(
    courseId: string,
    updates: Partial<CourseProgress>,
  ): Promise<void> {
    if (!this.db) {
      throw new StorageError('Database not initialized');
    }

    try {
      validateCourseId(courseId);
      
      // Build dynamic update query based on provided fields
      const fields: string[] = [];
      const values: any[] = [];

      Object.entries(updates).forEach(([key, value]) => {
        // Skip userId and courseId as they're part of the primary key and shouldn't be updated
        if (key !== 'userId' && key !== 'courseId' && value !== undefined) {
          if (key === 'testScores') {
            // Handle test scores separately
            // In a real implementation, you might want to update or insert test scores
            // For now, we'll skip this as it's more complex
          } else {
            fields.push(`${key} = ?`);
            values.push(value);
          }
        }
      });

      if (fields.length > 0) {
        // Add courseId and userId to the end for the WHERE clause
        values.push(courseId);
        // We would need userId as well, but it's not provided in this method
        // In a real implementation, you might need to pass userId as well

        const query = `UPDATE userCourseProgress SET ${fields.join(
          ', ',
        )} WHERE courseId = ?`;
        await retryOperation(async () => {
          await this.db!.executeSql(query, values);
        });
      }
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new StorageError(`Failed to update course progress: ${error}`);
    }
  }

  // Settings methods (delegated to AsyncStorage for non-sensitive data)
  async saveSettings(settings: AppSettings): Promise<void> {
    // This would typically delegate to AsyncStorage for non-sensitive settings data
    throw new Error(
      'Settings should be stored in AsyncStorage, not SQLite database',
    );
  }

  async getSettings(): Promise<AppSettings | null> {
    // This would typically delegate to AsyncStorage for non-sensitive settings data
    throw new Error(
      'Settings should be retrieved from AsyncStorage, not SQLite database',
    );
  }
}