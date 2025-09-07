/**
 * Error handling and validation utilities for LinguaQuest storage implementation
 */

// Custom error classes
export class StorageError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = 'StorageError';
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Validation functions
export function validateUserId(userId: string): void {
  if (!userId || typeof userId !== 'string' || userId.trim().length === 0) {
    throw new ValidationError('User ID is required and must be a non-empty string');
  }
}

export function validateWordId(wordId: string): void {
  if (!wordId || typeof wordId !== 'string' || wordId.trim().length === 0) {
    throw new ValidationError('Word ID is required and must be a non-empty string');
  }
}

export function validateCourseId(courseId: string): void {
  if (!courseId || typeof courseId !== 'string' || courseId.trim().length === 0) {
    throw new ValidationError('Course ID is required and must be a non-empty string');
  }
}

export function validateEmail(email: string): void {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== 'string' || !emailRegex.test(email)) {
    throw new ValidationError('Email is required and must be a valid email address');
  }
}

export function validateUserProfile(profile: any): void {
  if (!profile) {
    throw new ValidationError('User profile is required');
  }

  validateUserId(profile.userId);
  validateEmail(profile.email);

  if (!profile.username || typeof profile.username !== 'string' || profile.username.trim().length === 0) {
    throw new ValidationError('Username is required and must be a non-empty string');
  }

  if (!profile.displayName || typeof profile.displayName !== 'string' || profile.displayName.trim().length === 0) {
    throw new ValidationError('Display name is required and must be a non-empty string');
  }

  const validLearningLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  if (!profile.learningLevel || !validLearningLevels.includes(profile.learningLevel)) {
    throw new ValidationError('Learning level is required and must be one of: A1, A2, B1, B2, C1, C2');
  }

  if (typeof profile.dailyGoalMinutes !== 'number' || profile.dailyGoalMinutes < 0) {
    throw new ValidationError('Daily goal minutes is required and must be a non-negative number');
  }

  if (typeof profile.streakCount !== 'number' || profile.streakCount < 0) {
    throw new ValidationError('Streak count is required and must be a non-negative number');
  }

  if (typeof profile.totalXP !== 'number' || profile.totalXP < 0) {
    throw new ValidationError('Total XP is required and must be a non-negative number');
  }
}

export function validateVocabularyItem(word: any): void {
  if (!word) {
    throw new ValidationError('Vocabulary item is required');
  }

  validateWordId(word.wordId);

  if (!word.word || typeof word.word !== 'string' || word.word.trim().length === 0) {
    throw new ValidationError('Word is required and must be a non-empty string');
  }

  if (!word.language || typeof word.language !== 'string' || word.language.trim().length === 0) {
    throw new ValidationError('Language is required and must be a non-empty string');
  }

  if (!Array.isArray(word.translations)) {
    throw new ValidationError('Translations must be an array');
  }

  if (word.translations.length === 0) {
    throw new ValidationError('At least one translation is required');
  }

  word.translations.forEach((translation: any, index: number) => {
    if (!translation.targetLanguage || typeof translation.targetLanguage !== 'string' || translation.targetLanguage.trim().length === 0) {
      throw new ValidationError(`Translation ${index}: Target language is required and must be a non-empty string`);
    }

    if (!translation.meaning || typeof translation.meaning !== 'string' || translation.meaning.trim().length === 0) {
      throw new ValidationError(`Translation ${index}: Meaning is required and must be a non-empty string`);
    }

    if (translation.examples && !Array.isArray(translation.examples)) {
      throw new ValidationError(`Translation ${index}: Examples must be an array`);
    }
  });

  if (typeof word.difficulty !== 'number' || word.difficulty < 1 || word.difficulty > 5) {
    throw new ValidationError('Difficulty is required and must be a number between 1 and 5');
  }

  if (typeof word.memoryStrength !== 'number' || word.memoryStrength < 0) {
    throw new ValidationError('Memory strength is required and must be a non-negative number');
  }

  if (word.lastReviewed && typeof word.lastReviewed !== 'string') {
    throw new ValidationError('Last reviewed must be a string if provided');
  }

  if (word.nextReview && typeof word.nextReview !== 'string') {
    throw new ValidationError('Next review must be a string if provided');
  }

  if (typeof word.timesReviewed !== 'number' || word.timesReviewed < 0) {
    throw new ValidationError('Times reviewed is required and must be a non-negative number');
  }

  if (typeof word.timesCorrect !== 'number' || word.timesCorrect < 0) {
    throw new ValidationError('Times correct is required and must be a non-negative number');
  }

  if (word.timesCorrect > word.timesReviewed) {
    throw new ValidationError('Times correct cannot be greater than times reviewed');
  }
}

export function validateCourseProgress(progress: any): void {
  if (!progress) {
    throw new ValidationError('Course progress is required');
  }

  validateUserId(progress.userId);
  validateCourseId(progress.courseId);

  if (typeof progress.progress !== 'number' || progress.progress < 0 || progress.progress > 100) {
    throw new ValidationError('Progress is required and must be a number between 0 and 100');
  }

  if (!Array.isArray(progress.completedUnits)) {
    throw new ValidationError('Completed units must be an array');
  }

  if (!progress.currentUnit || typeof progress.currentUnit !== 'string') {
    throw new ValidationError('Current unit is required and must be a string');
  }

  if (!Array.isArray(progress.testScores)) {
    throw new ValidationError('Test scores must be an array');
  }

  progress.testScores.forEach((score: any, index: number) => {
    if (!score.unitId || typeof score.unitId !== 'string') {
      throw new ValidationError(`Test score ${index}: Unit ID is required and must be a string`);
    }

    if (typeof score.score !== 'number' || score.score < 0 || score.score > 100) {
      throw new ValidationError(`Test score ${index}: Score is required and must be a number between 0 and 100`);
    }

    if (!score.completedAt || typeof score.completedAt !== 'string') {
      throw new ValidationError(`Test score ${index}: Completed at is required and must be a string`);
    }
  });
}

// Retry mechanism for storage operations
export async function retryOperation<T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000,
): Promise<T> {
  let lastError: Error | null = null;

  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error as Error;
      
      // If this is the last retry, throw the error
      if (i === maxRetries) {
        throw new StorageError(
          `Operation failed after ${maxRetries + 1} attempts: ${lastError.message}`,
          'RETRY_FAILED',
        );
      }
      
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
    }
  }
  
  // This should never be reached, but TypeScript requires it
  throw new StorageError(
    `Operation failed: ${lastError?.message || 'Unknown error'}`,
    'OPERATION_FAILED',
  );
}

// Storage health check
export async function checkStorageHealth(): Promise<{
  asyncStorage: boolean;
  secureStorage: boolean;
  sqliteStorage: boolean;
}> {
  // This would implement actual health checks for each storage service
  // For now, we'll return a default healthy status
  return {
    asyncStorage: true,
    secureStorage: true,
    sqliteStorage: true,
  };
}