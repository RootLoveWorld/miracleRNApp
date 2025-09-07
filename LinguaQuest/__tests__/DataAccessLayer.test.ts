/**
 * Unit tests for DataAccessLayer
 */

import { DataAccessLayer } from '../src/storage/DataAccessLayer';
import {
  AuthState,
  UserProfile,
  VocabularyItem,
  CourseProgress,
} from '../src/storage/models';

// Mock the storage services
const mockAsyncStorageService = {
  saveAuthState: jest.fn(),
  getAuthState: jest.fn(),
  clearAuthState: jest.fn(),
  saveUserProfile: jest.fn(),
  getUserProfile: jest.fn(),
  updateUserProfile: jest.fn(),
  saveUserPermissions: jest.fn(),
  getUserPermissions: jest.fn(),
  updateUserPermissions: jest.fn(),
  saveUserMenus: jest.fn(),
  getUserMenus: jest.fn(),
  saveVocabulary: jest.fn(),
  getVocabulary: jest.fn(),
  getAllVocabulary: jest.fn(),
  searchVocabulary: jest.fn(),
  updateVocabulary: jest.fn(),
  deleteVocabulary: jest.fn(),
  saveCourseProgress: jest.fn(),
  getCourseProgress: jest.fn(),
  getAllCourseProgress: jest.fn(),
  updateCourseProgress: jest.fn(),
  saveSettings: jest.fn(),
  getSettings: jest.fn(),
};

const mockSecureStorageService = {
  saveAuthState: jest.fn(),
  getAuthState: jest.fn(),
  clearAuthState: jest.fn(),
  // All other methods throw errors as they're not implemented for SecureStorage
  saveUserProfile: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getUserProfile: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  updateUserProfile: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  saveUserPermissions: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getUserPermissions: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  updateUserPermissions: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  saveUserMenus: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getUserMenus: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  saveVocabulary: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getVocabulary: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getAllVocabulary: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  searchVocabulary: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  updateVocabulary: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  deleteVocabulary: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  saveCourseProgress: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getCourseProgress: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getAllCourseProgress: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  updateCourseProgress: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  saveSettings: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getSettings: jest.fn(() => Promise.reject(new Error('Not implemented'))),
};

const mockSQLiteStorageService = {
  initialize: jest.fn(),
  close: jest.fn(),
  saveUserProfile: jest.fn(),
  getUserProfile: jest.fn(),
  updateUserProfile: jest.fn(),
  saveVocabulary: jest.fn(),
  getVocabulary: jest.fn(),
  getAllVocabulary: jest.fn(),
  searchVocabulary: jest.fn(),
  updateVocabulary: jest.fn(),
  deleteVocabulary: jest.fn(),
  saveCourseProgress: jest.fn(),
  getCourseProgress: jest.fn(),
  getAllCourseProgress: jest.fn(),
  updateCourseProgress: jest.fn(),
  // All other methods throw errors as they're not implemented for SQLite
  saveAuthState: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getAuthState: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  clearAuthState: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  saveUserPermissions: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getUserPermissions: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  updateUserPermissions: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  saveUserMenus: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getUserMenus: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  saveSettings: jest.fn(() => Promise.reject(new Error('Not implemented'))),
  getSettings: jest.fn(() => Promise.reject(new Error('Not implemented'))),
};

// Mock the storage service classes
jest.mock('../src/storage/AsyncStorageService', () => {
  return {
    AsyncStorageService: jest.fn().mockImplementation(() => mockAsyncStorageService),
  };
});

jest.mock('../src/storage/SecureStorageService', () => {
  return {
    SecureStorageService: jest.fn().mockImplementation(() => mockSecureStorageService),
  };
});

jest.mock('../src/storage/SQLiteStorageService', () => {
  return {
    SQLiteStorageService: jest.fn().mockImplementation(() => mockSQLiteStorageService),
  };
});

describe('DataAccessLayer', () => {
  let dataAccessLayer: DataAccessLayer;

  beforeEach(() => {
    // Clear all mocks before each test
    Object.values(mockAsyncStorageService).forEach(method => {
      if (typeof method === 'function') {
        method.mockClear();
      }
    });

    Object.values(mockSecureStorageService).forEach(method => {
      if (typeof method === 'function') {
        method.mockClear();
      }
    });

    Object.values(mockSQLiteStorageService).forEach(method => {
      if (typeof method === 'function') {
        method.mockClear();
      }
    });

    dataAccessLayer = new DataAccessLayer();
  });

  describe('Auth State', () => {
    it('should save auth state to both secure and async storage', async () => {
      const authState: AuthState = {
        isLoggedIn: true,
        authToken: 'test-token',
        refreshToken: 'test-refresh-token',
        lastLogin: new Date().toISOString(),
        loginMethod: 'email',
      };

      await dataAccessLayer.saveAuthState(authState);

      expect(mockSecureStorageService.saveAuthState).toHaveBeenCalledWith(authState);
      expect(mockAsyncStorageService.saveAuthState).toHaveBeenCalledWith({
        isLoggedIn: true,
        lastLogin: authState.lastLogin,
        loginMethod: 'email',
      });
    });

    it('should get auth state from both secure and async storage', async () => {
      const secureAuthState = {
        isLoggedIn: true,
        authToken: 'test-token',
        refreshToken: 'test-refresh-token',
        lastLogin: new Date().toISOString(),
        loginMethod: 'email',
      };

      const asyncAuthState = {
        isLoggedIn: true,
        lastLogin: new Date().toISOString(),
        loginMethod: 'email',
      };

      mockSecureStorageService.getAuthState.mockResolvedValue(secureAuthState);
      mockAsyncStorageService.getAuthState.mockResolvedValue(asyncAuthState);

      const retrievedAuthState = await dataAccessLayer.getAuthState();

      expect(mockSecureStorageService.getAuthState).toHaveBeenCalled();
      expect(mockAsyncStorageService.getAuthState).toHaveBeenCalled();
      expect(retrievedAuthState).toEqual(secureAuthState);
    });

    it('should clear auth state from both secure and async storage', async () => {
      await dataAccessLayer.clearAuthState();

      expect(mockSecureStorageService.clearAuthState).toHaveBeenCalled();
      expect(mockAsyncStorageService.clearAuthState).toHaveBeenCalled();
    });
  });

  describe('User Profile', () => {
    it('should save user profile to both async and SQLite storage', async () => {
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

      await dataAccessLayer.saveUserProfile(userProfile);

      expect(mockAsyncStorageService.saveUserProfile).toHaveBeenCalledWith(userProfile);
      expect(mockSQLiteStorageService.saveUserProfile).toHaveBeenCalledWith(userProfile);
    });

    it('should get user profile from async storage first', async () => {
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

      mockAsyncStorageService.getUserProfile.mockResolvedValue(userProfile);

      const retrievedUserProfile = await dataAccessLayer.getUserProfile();

      expect(mockAsyncStorageService.getUserProfile).toHaveBeenCalled();
      expect(mockSQLiteStorageService.getUserProfile).not.toHaveBeenCalled();
      expect(retrievedUserProfile).toEqual(userProfile);
    });

    it('should get user profile from SQLite storage if not found in async storage', async () => {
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

      mockAsyncStorageService.getUserProfile.mockResolvedValue(null);
      mockSQLiteStorageService.getUserProfile.mockResolvedValue(userProfile);

      const retrievedUserProfile = await dataAccessLayer.getUserProfile();

      expect(mockAsyncStorageService.getUserProfile).toHaveBeenCalled();
      expect(mockSQLiteStorageService.getUserProfile).toHaveBeenCalled();
      expect(mockAsyncStorageService.saveUserProfile).toHaveBeenCalledWith(userProfile);
      expect(retrievedUserProfile).toEqual(userProfile);
    });

    it('should update user profile in both async and SQLite storage', async () => {
      const updates = {
        displayName: 'Updated User',
        dailyGoalMinutes: 45,
      };

      await dataAccessLayer.updateUserProfile({
        userId: 'user-123',
        ...updates,
      });

      expect(mockAsyncStorageService.updateUserProfile).toHaveBeenCalledWith({
        userId: 'user-123',
        ...updates,
      });
      expect(mockSQLiteStorageService.updateUserProfile).toHaveBeenCalledWith({
        userId: 'user-123',
        ...updates,
      });
    });
  });

  describe('Vocabulary', () => {
    it('should save vocabulary to both SQLite and async storage', async () => {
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

      await dataAccessLayer.saveVocabulary(vocabularyItem);

      expect(mockSQLiteStorageService.saveVocabulary).toHaveBeenCalledWith(vocabularyItem);
      expect(mockAsyncStorageService.saveVocabulary).toHaveBeenCalledWith(vocabularyItem);
    });

    it('should get vocabulary from async storage first', async () => {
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

      mockAsyncStorageService.getVocabulary.mockResolvedValue(vocabularyItem);

      const retrievedVocabulary = await dataAccessLayer.getVocabulary('word-123');

      expect(mockAsyncStorageService.getVocabulary).toHaveBeenCalledWith('word-123');
      expect(mockSQLiteStorageService.getVocabulary).not.toHaveBeenCalled();
      expect(retrievedVocabulary).toEqual(vocabularyItem);
    });

    it('should get vocabulary from SQLite storage if not found in async storage', async () => {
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

      mockAsyncStorageService.getVocabulary.mockResolvedValue(null);
      mockSQLiteStorageService.getVocabulary.mockResolvedValue(vocabularyItem);

      const retrievedVocabulary = await dataAccessLayer.getVocabulary('word-123');

      expect(mockAsyncStorageService.getVocabulary).toHaveBeenCalledWith('word-123');
      expect(mockSQLiteStorageService.getVocabulary).toHaveBeenCalledWith('word-123');
      expect(mockAsyncStorageService.saveVocabulary).toHaveBeenCalledWith(vocabularyItem);
      expect(retrievedVocabulary).toEqual(vocabularyItem);
    });

    it('should get all vocabulary from SQLite storage', async () => {
      const vocabularyItems: VocabularyItem[] = [
        {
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
        },
        {
          wordId: 'word-456',
          word: 'world',
          language: 'en',
          translations: [
            {
              targetLanguage: 'es',
              meaning: 'mundo',
              examples: ['Hello world'],
            },
          ],
          partOfSpeech: 'noun',
          pronunciation: 'wɜrld',
          difficulty: 2,
          memoryStrength: 0.6,
          lastReviewed: new Date().toISOString(),
          nextReview: new Date().toISOString(),
          timesReviewed: 3,
          timesCorrect: 2,
        },
      ];

      mockSQLiteStorageService.getAllVocabulary.mockResolvedValue(vocabularyItems);

      const allVocabulary = await dataAccessLayer.getAllVocabulary();

      expect(mockSQLiteStorageService.getAllVocabulary).toHaveBeenCalled();
      expect(allVocabulary).toEqual(vocabularyItems);
    });

    it('should update vocabulary in both SQLite and async storage', async () => {
      const updates = {
        difficulty: 2,
        memoryStrength: 0.9,
      };

      mockAsyncStorageService.getVocabulary.mockResolvedValue({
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
      });

      await dataAccessLayer.updateVocabulary('word-123', updates);

      expect(mockSQLiteStorageService.updateVocabulary).toHaveBeenCalledWith(
        'word-123',
        updates,
      );
      expect(mockAsyncStorageService.getVocabulary).toHaveBeenCalledWith('word-123');
      expect(mockAsyncStorageService.saveVocabulary).toHaveBeenCalled();
    });

    it('should delete vocabulary from both SQLite and async storage', async () => {
      await dataAccessLayer.deleteVocabulary('word-123');

      expect(mockSQLiteStorageService.deleteVocabulary).toHaveBeenCalledWith('word-123');
      expect(mockAsyncStorageService.deleteVocabulary).toHaveBeenCalledWith('word-123');
    });
  });

  describe('Course Progress', () => {
    it('should save course progress to both SQLite and async storage', async () => {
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

      await dataAccessLayer.saveCourseProgress(courseProgress);

      expect(mockSQLiteStorageService.saveCourseProgress).toHaveBeenCalledWith(
        courseProgress,
      );
      expect(mockAsyncStorageService.saveCourseProgress).toHaveBeenCalledWith(
        courseProgress,
      );
    });

    it('should update course progress in both SQLite and async storage', async () => {
      const updates = {
        progress: 80,
        currentUnit: 'unit-4',
      };

      mockAsyncStorageService.getCourseProgress.mockResolvedValue({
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
      });

      await dataAccessLayer.updateCourseProgress('course-456', updates);

      expect(mockSQLiteStorageService.updateCourseProgress).toHaveBeenCalledWith(
        'course-456',
        updates,
      );
      expect(mockAsyncStorageService.getCourseProgress).toHaveBeenCalledWith('course-456');
      expect(mockAsyncStorageService.saveCourseProgress).toHaveBeenCalled();
    });
  });
});