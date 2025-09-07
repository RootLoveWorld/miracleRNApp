/**
 * Unit tests for utility functions
 */

import {
  StorageError,
  ValidationError,
  validateUserId,
  validateWordId,
  validateCourseId,
  validateEmail,
  validateUserProfile,
  validateVocabularyItem,
  validateCourseProgress,
  retryOperation,
} from '../src/storage/utils';

describe('Utility Functions', () => {
  describe('Custom Errors', () => {
    it('should create StorageError with message and code', () => {
      const error = new StorageError('Test error', 'TEST_CODE');
      
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(StorageError);
      expect(error.message).toBe('Test error');
      expect(error.code).toBe('TEST_CODE');
      expect(error.name).toBe('StorageError');
    });
    
    it('should create StorageError without code', () => {
      const error = new StorageError('Test error');
      
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(StorageError);
      expect(error.message).toBe('Test error');
      expect(error.code).toBeUndefined();
      expect(error.name).toBe('StorageError');
    });
    
    it('should create ValidationError with message', () => {
      const error = new ValidationError('Test validation error');
      
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(ValidationError);
      expect(error.message).toBe('Test validation error');
      expect(error.name).toBe('ValidationError');
    });
  });
  
  describe('Validation Functions', () => {
    describe('validateUserId', () => {
      it('should pass validation for valid user ID', () => {
        expect(() => validateUserId('user-123')).not.toThrow();
      });
      
      it('should throw ValidationError for empty user ID', () => {
        expect(() => validateUserId('')).toThrow(ValidationError);
        expect(() => validateUserId('   ')).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for non-string user ID', () => {
        expect(() => validateUserId(null as any)).toThrow(ValidationError);
        expect(() => validateUserId(undefined as any)).toThrow(ValidationError);
        expect(() => validateUserId(123 as any)).toThrow(ValidationError);
      });
    });
    
    describe('validateWordId', () => {
      it('should pass validation for valid word ID', () => {
        expect(() => validateWordId('word-123')).not.toThrow();
      });
      
      it('should throw ValidationError for empty word ID', () => {
        expect(() => validateWordId('')).toThrow(ValidationError);
        expect(() => validateWordId('   ')).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for non-string word ID', () => {
        expect(() => validateWordId(null as any)).toThrow(ValidationError);
        expect(() => validateWordId(undefined as any)).toThrow(ValidationError);
        expect(() => validateWordId(123 as any)).toThrow(ValidationError);
      });
    });
    
    describe('validateCourseId', () => {
      it('should pass validation for valid course ID', () => {
        expect(() => validateCourseId('course-123')).not.toThrow();
      });
      
      it('should throw ValidationError for empty course ID', () => {
        expect(() => validateCourseId('')).toThrow(ValidationError);
        expect(() => validateCourseId('   ')).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for non-string course ID', () => {
        expect(() => validateCourseId(null as any)).toThrow(ValidationError);
        expect(() => validateCourseId(undefined as any)).toThrow(ValidationError);
        expect(() => validateCourseId(123 as any)).toThrow(ValidationError);
      });
    });
    
    describe('validateEmail', () => {
      it('should pass validation for valid email', () => {
        expect(() => validateEmail('test@example.com')).not.toThrow();
        expect(() => validateEmail('user.name@domain.co.uk')).not.toThrow();
      });
      
      it('should throw ValidationError for invalid email', () => {
        expect(() => validateEmail('invalid-email')).toThrow(ValidationError);
        expect(() => validateEmail('test@')).toThrow(ValidationError);
        expect(() => validateEmail('@example.com')).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for empty email', () => {
        expect(() => validateEmail('')).toThrow(ValidationError);
        expect(() => validateEmail('   ')).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for non-string email', () => {
        expect(() => validateEmail(null as any)).toThrow(ValidationError);
        expect(() => validateEmail(undefined as any)).toThrow(ValidationError);
        expect(() => validateEmail(123 as any)).toThrow(ValidationError);
      });
    });
    
    describe('validateUserProfile', () => {
      const validProfile = {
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
      
      it('should pass validation for valid user profile', () => {
        expect(() => validateUserProfile(validProfile)).not.toThrow();
      });
      
      it('should throw ValidationError for missing user profile', () => {
        expect(() => validateUserProfile(null)).toThrow(ValidationError);
        expect(() => validateUserProfile(undefined)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid user ID', () => {
        const profile = { ...validProfile, userId: '' };
        expect(() => validateUserProfile(profile)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid email', () => {
        const profile = { ...validProfile, email: 'invalid-email' };
        expect(() => validateUserProfile(profile)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid username', () => {
        const profile = { ...validProfile, username: '' };
        expect(() => validateUserProfile(profile)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid display name', () => {
        const profile = { ...validProfile, displayName: '' };
        expect(() => validateUserProfile(profile)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid learning level', () => {
        const profile = { ...validProfile, learningLevel: 'invalid' };
        expect(() => validateUserProfile(profile)).toThrow(ValidationError);
        
        const profile2 = { ...validProfile, learningLevel: '' };
        expect(() => validateUserProfile(profile2)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid daily goal minutes', () => {
        const profile = { ...validProfile, dailyGoalMinutes: -1 };
        expect(() => validateUserProfile(profile)).toThrow(ValidationError);
        
        const profile2 = { ...validProfile, dailyGoalMinutes: '30' as any };
        expect(() => validateUserProfile(profile2)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid streak count', () => {
        const profile = { ...validProfile, streakCount: -1 };
        expect(() => validateUserProfile(profile)).toThrow(ValidationError);
        
        const profile2 = { ...validProfile, streakCount: '5' as any };
        expect(() => validateUserProfile(profile2)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid total XP', () => {
        const profile = { ...validProfile, totalXP: -1 };
        expect(() => validateUserProfile(profile)).toThrow(ValidationError);
        
        const profile2 = { ...validProfile, totalXP: '1000' as any };
        expect(() => validateUserProfile(profile2)).toThrow(ValidationError);
      });
    });
    
    describe('validateVocabularyItem', () => {
      const validVocabularyItem = {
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
      
      it('should pass validation for valid vocabulary item', () => {
        expect(() => validateVocabularyItem(validVocabularyItem)).not.toThrow();
      });
      
      it('should throw ValidationError for missing vocabulary item', () => {
        expect(() => validateVocabularyItem(null)).toThrow(ValidationError);
        expect(() => validateVocabularyItem(undefined)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid word ID', () => {
        const vocabularyItem = { ...validVocabularyItem, wordId: '' };
        expect(() => validateVocabularyItem(vocabularyItem)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid word', () => {
        const vocabularyItem = { ...validVocabularyItem, word: '' };
        expect(() => validateVocabularyItem(vocabularyItem)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid language', () => {
        const vocabularyItem = { ...validVocabularyItem, language: '' };
        expect(() => validateVocabularyItem(vocabularyItem)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid translations', () => {
        const vocabularyItem = { ...validVocabularyItem, translations: null };
        expect(() => validateVocabularyItem(vocabularyItem)).toThrow(ValidationError);
        
        const vocabularyItem2 = { ...validVocabularyItem, translations: 'invalid' as any };
        expect(() => validateVocabularyItem(vocabularyItem2)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for empty translations', () => {
        const vocabularyItem = { ...validVocabularyItem, translations: [] };
        expect(() => validateVocabularyItem(vocabularyItem)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid translation items', () => {
        const vocabularyItem = {
          ...validVocabularyItem,
          translations: [
            {
              targetLanguage: '',
              meaning: 'hola',
              examples: ['Hello, how are you?'],
            },
          ],
        };
        expect(() => validateVocabularyItem(vocabularyItem)).toThrow(ValidationError);
        
        const vocabularyItem2 = {
          ...validVocabularyItem,
          translations: [
            {
              targetLanguage: 'es',
              meaning: '',
              examples: ['Hello, how are you?'],
            },
          ],
        };
        expect(() => validateVocabularyItem(vocabularyItem2)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid difficulty', () => {
        const vocabularyItem = { ...validVocabularyItem, difficulty: 0 };
        expect(() => validateVocabularyItem(vocabularyItem)).toThrow(ValidationError);
        
        const vocabularyItem2 = { ...validVocabularyItem, difficulty: 6 };
        expect(() => validateVocabularyItem(vocabularyItem2)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid memory strength', () => {
        const vocabularyItem = { ...validVocabularyItem, memoryStrength: -1 };
        expect(() => validateVocabularyItem(vocabularyItem)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid times reviewed', () => {
        const vocabularyItem = { ...validVocabularyItem, timesReviewed: -1 };
        expect(() => validateVocabularyItem(vocabularyItem)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid times correct', () => {
        const vocabularyItem = { ...validVocabularyItem, timesCorrect: -1 };
        expect(() => validateVocabularyItem(vocabularyItem)).toThrow(ValidationError);
        
        const vocabularyItem2 = { ...validVocabularyItem, timesCorrect: 6, timesReviewed: 5 };
        expect(() => validateVocabularyItem(vocabularyItem2)).toThrow(ValidationError);
      });
    });
    
    describe('validateCourseProgress', () => {
      const validCourseProgress = {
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
      
      it('should pass validation for valid course progress', () => {
        expect(() => validateCourseProgress(validCourseProgress)).not.toThrow();
      });
      
      it('should throw ValidationError for missing course progress', () => {
        expect(() => validateCourseProgress(null)).toThrow(ValidationError);
        expect(() => validateCourseProgress(undefined)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid user ID', () => {
        const courseProgress = { ...validCourseProgress, userId: '' };
        expect(() => validateCourseProgress(courseProgress)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid course ID', () => {
        const courseProgress = { ...validCourseProgress, courseId: '' };
        expect(() => validateCourseProgress(courseProgress)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid progress', () => {
        const courseProgress = { ...validCourseProgress, progress: -1 };
        expect(() => validateCourseProgress(courseProgress)).toThrow(ValidationError);
        
        const courseProgress2 = { ...validCourseProgress, progress: 101 };
        expect(() => validateCourseProgress(courseProgress2)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid completed units', () => {
        const courseProgress = { ...validCourseProgress, completedUnits: null };
        expect(() => validateCourseProgress(courseProgress)).toThrow(ValidationError);
        
        const courseProgress2 = { ...validCourseProgress, completedUnits: 'invalid' as any };
        expect(() => validateCourseProgress(courseProgress2)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid current unit', () => {
        const courseProgress = { ...validCourseProgress, currentUnit: '' };
        expect(() => validateCourseProgress(courseProgress)).toThrow(ValidationError);
        
        const courseProgress2 = { ...validCourseProgress, currentUnit: null };
        expect(() => validateCourseProgress(courseProgress2)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid test scores', () => {
        const courseProgress = { ...validCourseProgress, testScores: null };
        expect(() => validateCourseProgress(courseProgress)).toThrow(ValidationError);
        
        const courseProgress2 = { ...validCourseProgress, testScores: 'invalid' as any };
        expect(() => validateCourseProgress(courseProgress2)).toThrow(ValidationError);
      });
      
      it('should throw ValidationError for invalid test score items', () => {
        const courseProgress = {
          ...validCourseProgress,
          testScores: [
            {
              unitId: '',
              score: 85,
              completedAt: new Date().toISOString(),
            },
          ],
        };
        expect(() => validateCourseProgress(courseProgress)).toThrow(ValidationError);
        
        const courseProgress2 = {
          ...validCourseProgress,
          testScores: [
            {
              unitId: 'unit-1',
              score: -1,
              completedAt: new Date().toISOString(),
            },
          ],
        };
        expect(() => validateCourseProgress(courseProgress2)).toThrow(ValidationError);
        
        const courseProgress3 = {
          ...validCourseProgress,
          testScores: [
            {
              unitId: 'unit-1',
              score: 101,
              completedAt: new Date().toISOString(),
            },
          ],
        };
        expect(() => validateCourseProgress(courseProgress3)).toThrow(ValidationError);
        
        const courseProgress4 = {
          ...validCourseProgress,
          testScores: [
            {
              unitId: 'unit-1',
              score: 85,
              completedAt: '',
            },
          ],
        };
        expect(() => validateCourseProgress(courseProgress4)).toThrow(ValidationError);
      });
    });
  });
  
  describe('Retry Operation', () => {
    it('should execute operation successfully on first try', async () => {
      const operation = jest.fn().mockResolvedValue('success');
      const result = await retryOperation(operation);
      
      expect(result).toBe('success');
      expect(operation).toHaveBeenCalledTimes(1);
    });
    
    it('should retry failed operations', async () => {
      const operation = jest.fn()
        .mockRejectedValueOnce(new Error('First failure'))
        .mockRejectedValueOnce(new Error('Second failure'))
        .mockResolvedValue('success');
      
      const result = await retryOperation(operation, 3, 10);
      
      expect(result).toBe('success');
      expect(operation).toHaveBeenCalledTimes(3);
    });
    
    it('should throw error after max retries exceeded', async () => {
      const operation = jest.fn().mockRejectedValue(new Error('Persistent failure'));
      
      await expect(retryOperation(operation, 2, 10)).rejects.toThrow(StorageError);
      expect(operation).toHaveBeenCalledTimes(3); // Initial attempt + 2 retries
    });
    
    it('should use exponential backoff for retries', async () => {
      const operation = jest.fn()
        .mockRejectedValueOnce(new Error('First failure'))
        .mockRejectedValueOnce(new Error('Second failure'))
        .mockResolvedValue('success');
      
      // Mock setTimeout to immediately call the callback
      jest.useFakeTimers();
      const setTimeoutSpy = jest.spyOn(global.setTimeout, 'mockImplementation');
      
      await retryOperation(operation, 2, 100);
      
      // Check that setTimeout was called with increasing delays
      expect(setTimeoutSpy).toHaveBeenCalledTimes(2);
      expect(setTimeoutSpy).toHaveBeenCalledWith(expect.any(Function), 100); // 100 * 2^0
      expect(setTimeoutSpy).toHaveBeenCalledWith(expect.any(Function), 200); // 100 * 2^1
      
      jest.useRealTimers();
    });
  });
});