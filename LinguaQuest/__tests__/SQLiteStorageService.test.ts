/**
 * Unit tests for SQLiteStorageService
 */

import { SQLiteStorageService } from '../src/storage/SQLiteStorageService';
import {
  UserProfile,
  VocabularyItem,
  CourseProgress,
} from '../src/storage/models';

// Mock SQLite
const mockSQLite = {
  database: {
    executeSql: jest.fn(),
  },
  openDatabase: jest.fn(() => Promise.resolve(mockSQLite.database)),
  closeDatabase: jest.fn(() => Promise.resolve()),
  enablePromise: jest.fn(),
  DEBUG: jest.fn(),
};

jest.mock('react-native-sqlite-storage', () => mockSQLite);

describe('SQLiteStorageService', () => {
  let sqliteStorageService: SQLiteStorageService;

  beforeEach(() => {
    sqliteStorageService = new SQLiteStorageService();
    mockSQLite.database.executeSql.mockClear();
    mockSQLite.openDatabase.mockClear();
    mockSQLite.closeDatabase.mockClear();
  });

  describe('Database Initialization', () => {
    it('should initialize the database', async () => {
      mockSQLite.openDatabase.mockResolvedValueOnce(mockSQLite.database);
      mockSQLite.database.executeSql.mockResolvedValueOnce([{ rows: { length: 0 } }]);

      await sqliteStorageService.initialize();

      expect(mockSQLite.openDatabase).toHaveBeenCalled();
      expect(mockSQLite.database.executeSql).toHaveBeenCalledTimes(5); // Number of table creation scripts
    });

    it('should handle database initialization errors', async () => {
      mockSQLite.openDatabase.mockRejectedValueOnce(new Error('Database error'));

      await expect(sqliteStorageService.initialize()).rejects.toThrow(
        'Failed to initialize SQLite database',
      );
    });
  });

  describe('User Profile', () => {
    beforeEach(async () => {
      // Initialize the database before each test
      mockSQLite.openDatabase.mockResolvedValueOnce(mockSQLite.database);
      mockSQLite.database.executeSql.mockResolvedValueOnce([{ rows: { length: 0 } }]);
      await sqliteStorageService.initialize();
    });

    it('should save user profile', async () => {
      const userProfile: UserProfile = {
        userId: 'user-123',
        username: 'testuser',
        email: 'test@example.com',
        displayName: 'Test User',
        avatarUrl: 'https://example.com/avatar.jpg',
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        learningLevel: 'B1',
        targetLanguage: 'en',
        learningGoals: ['speaking', 'writing'],
        dailyGoalMinutes: 30,
        streakCount: 5,
        totalXP: 1000,
      };

      mockSQLite.database.executeSql.mockResolvedValueOnce([{ rows: { length: 0 } }]);

      await sqliteStorageService.saveUserProfile(userProfile);

      expect(mockSQLite.database.executeSql).toHaveBeenCalledWith(
        expect.stringContaining('INSERT OR REPLACE INTO users'),
        expect.arrayContaining([
          'user-123',
          'testuser',
          'test@example.com',
          'Test User',
          'https://example.com/avatar.jpg',
        ]),
      );
    });

    it('should handle user profile save errors', async () => {
      const userProfile: UserProfile = {
        userId: 'user-123',
        username: 'testuser',
        email: 'test@example.com',
        displayName: 'Test User',
        avatarUrl: 'https://example.com/avatar.jpg',
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        learningLevel: 'B1',
        targetLanguage: 'en',
        learningGoals: ['speaking', 'writing'],
        dailyGoalMinutes: 30,
        streakCount: 5,
        totalXP: 1000,
      };

      mockSQLite.database.executeSql.mockRejectedValueOnce(new Error('Database error'));

      await expect(sqliteStorageService.saveUserProfile(userProfile)).rejects.toThrow(
        'Failed to save user profile',
      );
    });

    it('should update user profile', async () => {
      const updates = {
        displayName: 'Updated User',
        dailyGoalMinutes: 45,
      };

      mockSQLite.database.executeSql.mockResolvedValueOnce([{ rows: { length: 0 } }]);

      await sqliteStorageService.updateUserProfile({
        userId: 'user-123',
        ...updates,
      });

      expect(mockSQLite.database.executeSql).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE users SET'),
        expect.arrayContaining(['Updated User', 45, 'user-123']),
      );
    });
  });

  describe('Vocabulary', () => {
    beforeEach(async () => {
      // Initialize the database before each test
      mockSQLite.openDatabase.mockResolvedValueOnce(mockSQLite.database);
      mockSQLite.database.executeSql.mockResolvedValueOnce([{ rows: { length: 0 } }]);
      await sqliteStorageService.initialize();
    });

    it('should save vocabulary item', async () => {
      const vocabularyItem: VocabularyItem = {
        wordId: 'word-123',
        word: 'hello',
        language: 'en',
        translations: [
          {
            targetLanguage: 'es',
            meaning: 'hola',
            examples: ['Hello, how are you?'],
          },
        ],
        partOfSpeech: 'interjection',
        pronunciation: 'həˈloʊ',
        difficulty: 1,
        memoryStrength: 0.8,
        lastReviewed: new Date().toISOString(),
        nextReview: new Date().toISOString(),
        timesReviewed: 5,
        timesCorrect: 4,
      };

      mockSQLite.database.executeSql.mockResolvedValueOnce([{ rows: { length: 0 } }]);

      await sqliteStorageService.saveVocabulary(vocabularyItem);

      expect(mockSQLite.database.executeSql).toHaveBeenCalledWith(
        expect.stringContaining('INSERT OR REPLACE INTO vocabulary'),
        expect.arrayContaining([
          'word-123',
          'hello',
          'en',
          JSON.stringify(vocabularyItem.translations),
        ]),
      );
    });

    it('should update vocabulary item', async () => {
      const updates = {
        difficulty: 2,
        memoryStrength: 0.9,
      };

      mockSQLite.database.executeSql.mockResolvedValueOnce([{ rows: { length: 0 } }]);

      await sqliteStorageService.updateVocabulary('word-123', updates);

      expect(mockSQLite.database.executeSql).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE vocabulary SET'),
        expect.arrayContaining([2, 0.9, 'word-123']),
      );
    });

    it('should delete vocabulary item', async () => {
      mockSQLite.database.executeSql.mockResolvedValueOnce([{ rows: { length: 0 } }]);

      await sqliteStorageService.deleteVocabulary('word-123');

      expect(mockSQLite.database.executeSql).toHaveBeenCalledWith(
        'DELETE FROM vocabulary WHERE wordId = ?',
        ['word-123'],
      );
    });
  });

  describe('Course Progress', () => {
    beforeEach(async () => {
      // Initialize the database before each test
      mockSQLite.openDatabase.mockResolvedValueOnce(mockSQLite.database);
      mockSQLite.database.executeSql.mockResolvedValueOnce([{ rows: { length: 0 } }]);
      await sqliteStorageService.initialize();
    });

    it('should save course progress', async () => {
      const courseProgress: CourseProgress = {
        userId: 'user-123',
        courseId: 'course-456',
        enrolledAt: new Date().toISOString(),
        lastAccessed: new Date().toISOString(),
        progress: 75,
        completedUnits: ['unit-1', 'unit-2'],
        currentUnit: 'unit-3',
        testScores: [
          {
            unitId: 'unit-1',
            score: 85,
            completedAt: new Date().toISOString(),
          },
        ],
      };

      mockSQLite.database.executeSql
        .mockResolvedValueOnce([{ rows: { length: 0 } }]) // For userCourseProgress
        .mockResolvedValueOnce([{ rows: { length: 0 } }]); // For userTestScores

      await sqliteStorageService.saveCourseProgress(courseProgress);

      expect(mockSQLite.database.executeSql).toHaveBeenCalledWith(
        expect.stringContaining('INSERT OR REPLACE INTO userCourseProgress'),
        expect.arrayContaining(['user-123', 'course-456', 75]),
      );

      expect(mockSQLite.database.executeSql).toHaveBeenCalledWith(
        expect.stringContaining('INSERT OR REPLACE INTO userTestScores'),
        expect.arrayContaining(['user-123', 'course-456', 'unit-1', 85]),
      );
    });

    it('should update course progress', async () => {
      const updates = {
        progress: 80,
        currentUnit: 'unit-4',
      };

      mockSQLite.database.executeSql.mockResolvedValueOnce([{ rows: { length: 0 } }]);

      await sqliteStorageService.updateCourseProgress('course-456', updates);

      expect(mockSQLite.database.executeSql).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE userCourseProgress SET'),
        expect.arrayContaining([80, 'unit-4', 'course-456']),
      );
    });
  });
});