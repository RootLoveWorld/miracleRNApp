/**
 * Unit tests for AsyncStorageService
 */

import { AsyncStorageService } from '../src/storage/AsyncStorageService';
import {
  AuthState,
  UserProfile,
  VocabularyItem,
  CourseProgress,
} from '../src/storage/models';

// Mock AsyncStorage
const mockAsyncStorage = {
  data: {} as Record<string, string>,
  setItem: jest.fn(async (key: string, value: string) => {
    mockAsyncStorage.data[key] = value;
  }),
  getItem: jest.fn(async (key: string) => {
    return mockAsyncStorage.data[key] || null;
  }),
  removeItem: jest.fn(async (key: string) => {
    delete mockAsyncStorage.data[key];
  }),
};

jest.mock('@react-native-async-storage/async-storage', () => ({
  default: mockAsyncStorage,
}));

describe('AsyncStorageService', () => {
  let asyncStorageService: AsyncStorageService;

  beforeEach(() => {
    asyncStorageService = new AsyncStorageService();
    mockAsyncStorage.data = {};
    jest.clearAllMocks();
  });

  describe('Auth State', () => {
    it('should save and retrieve auth state', async () => {
      const authState: AuthState = {
        isLoggedIn: true,
        authToken: 'test-token',
        refreshToken: 'test-refresh-token',
        lastLogin: new Date().toISOString(),
        loginMethod: 'email',
      };

      await asyncStorageService.saveAuthState(authState);
      const retrievedAuthState = await asyncStorageService.getAuthState();

      expect(retrievedAuthState).toEqual(authState);
      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        'auth_state',
        JSON.stringify(authState),
      );
    });

    it('should clear auth state', async () => {
      await asyncStorageService.clearAuthState();
      const retrievedAuthState = await asyncStorageService.getAuthState();

      expect(retrievedAuthState).toBeNull();
      expect(mockAsyncStorage.removeItem).toHaveBeenCalledWith('auth_state');
    });
  });

  describe('User Profile', () => {
    it('should save and retrieve user profile', async () => {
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

      await asyncStorageService.saveUserProfile(userProfile);
      const retrievedUserProfile = await asyncStorageService.getUserProfile();

      expect(retrievedUserProfile).toEqual(userProfile);
      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        'user_profile',
        JSON.stringify(userProfile),
      );
    });

    it('should update user profile', async () => {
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

      const updatedProfile = {
        displayName: 'Updated User',
        dailyGoalMinutes: 45,
      };

      await asyncStorageService.saveUserProfile(userProfile);
      await asyncStorageService.updateUserProfile({
        userId: 'user-123',
        ...updatedProfile,
      });

      const retrievedUserProfile = await asyncStorageService.getUserProfile();

      expect(retrievedUserProfile?.displayName).toBe('Updated User');
      expect(retrievedUserProfile?.dailyGoalMinutes).toBe(45);
    });
  });

  describe('Vocabulary', () => {
    it('should save and retrieve vocabulary item', async () => {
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

      await asyncStorageService.saveVocabulary(vocabularyItem);
      const retrievedVocabulary = await asyncStorageService.getVocabulary('word-123');

      expect(retrievedVocabulary).toEqual(vocabularyItem);
    });

    it('should get all vocabulary items', async () => {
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

      for (const item of vocabularyItems) {
        await asyncStorageService.saveVocabulary(item);
      }

      const allVocabulary = await asyncStorageService.getAllVocabulary();

      expect(allVocabulary).toHaveLength(2);
      expect(allVocabulary).toEqual(vocabularyItems);
    });

    it('should search vocabulary items', async () => {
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

      for (const item of vocabularyItems) {
        await asyncStorageService.saveVocabulary(item);
      }

      const searchResults = await asyncStorageService.searchVocabulary('hello');

      expect(searchResults).toHaveLength(1);
      expect(searchResults[0].word).toBe('hello');
    });

    it('should update vocabulary item', async () => {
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

      const updates = {
        difficulty: 2,
        memoryStrength: 0.9,
      };

      await asyncStorageService.saveVocabulary(vocabularyItem);
      await asyncStorageService.updateVocabulary('word-123', updates);

      const retrievedVocabulary = await asyncStorageService.getVocabulary('word-123');

      expect(retrievedVocabulary?.difficulty).toBe(2);
      expect(retrievedVocabulary?.memoryStrength).toBe(0.9);
    });

    it('should delete vocabulary item', async () => {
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

      await asyncStorageService.saveVocabulary(vocabularyItem);
      await asyncStorageService.deleteVocabulary('word-123');

      const retrievedVocabulary = await asyncStorageService.getVocabulary('word-123');

      expect(retrievedVocabulary).toBeNull();
    });
  });

  describe('Course Progress', () => {
    it('should save and retrieve course progress', async () => {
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

      await asyncStorageService.saveCourseProgress(courseProgress);
      const retrievedCourseProgress = await asyncStorageService.getCourseProgress(
        'course-456',
      );

      expect(retrievedCourseProgress).toEqual(courseProgress);
    });

    it('should update course progress', async () => {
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

      const updates = {
        progress: 80,
        currentUnit: 'unit-4',
      };

      await asyncStorageService.saveCourseProgress(courseProgress);
      await asyncStorageService.updateCourseProgress('course-456', updates);

      const retrievedCourseProgress = await asyncStorageService.getCourseProgress(
        'course-456',
      );

      expect(retrievedCourseProgress?.progress).toBe(80);
      expect(retrievedCourseProgress?.currentUnit).toBe('unit-4');
    });
  });
});