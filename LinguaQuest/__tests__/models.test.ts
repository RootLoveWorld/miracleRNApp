/**
 * Unit tests for data models
 */

import {
  AuthState,
  UserProfile,
  UserPermissions,
  UserMenus,
  VocabularyItem,
  CourseProgress,
  AppSettings,
} from '../src/storage/models';

describe('Data Models', () => {
  describe('AuthState', () => {
    it('should create a valid AuthState object', () => {
      const authState: AuthState = {
        isLoggedIn: true,
        authToken: 'test-token',
        refreshToken: 'test-refresh-token',
        lastLogin: new Date().toISOString(),
        loginMethod: 'email',
      };

      expect(authState).toBeDefined();
      expect(authState.isLoggedIn).toBe(true);
      expect(authState.authToken).toBe('test-token');
      expect(authState.refreshToken).toBe('test-refresh-token');
      expect(authState.loginMethod).toBe('email');
    });
  });

  describe('UserProfile', () => {
    it('should create a valid UserProfile object', () => {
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

      expect(userProfile).toBeDefined();
      expect(userProfile.userId).toBe('user-123');
      expect(userProfile.username).toBe('testuser');
      expect(userProfile.email).toBe('test@example.com');
      expect(userProfile.learningLevel).toBe('B1');
      expect(userProfile.dailyGoalMinutes).toBe(30);
      expect(userProfile.streakCount).toBe(5);
      expect(userProfile.totalXP).toBe(1000);
    });
  });

  describe('VocabularyItem', () => {
    it('should create a valid VocabularyItem object', () => {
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

      expect(vocabularyItem).toBeDefined();
      expect(vocabularyItem.wordId).toBe('word-123');
      expect(vocabularyItem.word).toBe('hello');
      expect(vocabularyItem.language).toBe('en');
      expect(vocabularyItem.translations.length).toBe(1);
      expect(vocabularyItem.difficulty).toBe(1);
      expect(vocabularyItem.timesReviewed).toBe(5);
      expect(vocabularyItem.timesCorrect).toBe(4);
    });
  });

  describe('CourseProgress', () => {
    it('should create a valid CourseProgress object', () => {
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

      expect(courseProgress).toBeDefined();
      expect(courseProgress.userId).toBe('user-123');
      expect(courseProgress.courseId).toBe('course-456');
      expect(courseProgress.progress).toBe(75);
      expect(courseProgress.completedUnits.length).toBe(2);
      expect(courseProgress.testScores.length).toBe(1);
    });
  });
});