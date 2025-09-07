import { useState, useEffect } from 'react';
import { DataAccessLayer } from '../storage/DataAccessLayer';
import {
  AuthState,
  UserProfile,
  UserPermissions,
  VocabularyItem,
  CourseProgress,
  AppSettings,
} from '../storage/models';

// Create a singleton instance of the data access layer
const dataAccessLayer = new DataAccessLayer();

export const useDataAccess = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Authentication methods
  const saveAuthState = async (state: AuthState) => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.saveAuthState(state);
    } catch (err) {
      setError(err.message || 'Failed to save auth state');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getAuthState = async (): Promise<AuthState | null> => {
    setIsLoading(true);
    setError(null);
    try {
      return await dataAccessLayer.getAuthState();
    } catch (err) {
      setError(err.message || 'Failed to get auth state');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const clearAuthState = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.clearAuthState();
    } catch (err) {
      setError(err.message || 'Failed to clear auth state');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // User profile methods
  const saveUserProfile = async (profile: UserProfile) => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.saveUserProfile(profile);
    } catch (err) {
      setError(err.message || 'Failed to save user profile');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getUserProfile = async (): Promise<UserProfile | null> => {
    setIsLoading(true);
    setError(null);
    try {
      return await dataAccessLayer.getUserProfile();
    } catch (err) {
      setError(err.message || 'Failed to get user profile');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserProfile = async (profile: Partial<UserProfile>) => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.updateUserProfile(profile);
    } catch (err) {
      setError(err.message || 'Failed to update user profile');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // User permissions methods
  const saveUserPermissions = async (permissions: UserPermissions) => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.saveUserPermissions(permissions);
    } catch (err) {
      setError(err.message || 'Failed to save user permissions');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getUserPermissions = async (): Promise<UserPermissions | null> => {
    setIsLoading(true);
    setError(null);
    try {
      return await dataAccessLayer.getUserPermissions();
    } catch (err) {
      setError(err.message || 'Failed to get user permissions');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserPermissions = async (permissions: Partial<UserPermissions>) => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.updateUserPermissions(permissions);
    } catch (err) {
      setError(err.message || 'Failed to update user permissions');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Vocabulary methods
  const saveVocabulary = async (word: VocabularyItem) => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.saveVocabulary(word);
    } catch (err) {
      setError(err.message || 'Failed to save vocabulary');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getVocabulary = async (wordId: string): Promise<VocabularyItem | null> => {
    setIsLoading(true);
    setError(null);
    try {
      return await dataAccessLayer.getVocabulary(wordId);
    } catch (err) {
      setError(err.message || 'Failed to get vocabulary');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getAllVocabulary = async (): Promise<VocabularyItem[]> => {
    setIsLoading(true);
    setError(null);
    try {
      return await dataAccessLayer.getAllVocabulary();
    } catch (err) {
      setError(err.message || 'Failed to get all vocabulary');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const searchVocabulary = async (query: string): Promise<VocabularyItem[]> => {
    setIsLoading(true);
    setError(null);
    try {
      return await dataAccessLayer.searchVocabulary(query);
    } catch (err) {
      setError(err.message || 'Failed to search vocabulary');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateVocabulary = async (wordId: string, updates: Partial<VocabularyItem>) => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.updateVocabulary(wordId, updates);
    } catch (err) {
      setError(err.message || 'Failed to update vocabulary');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteVocabulary = async (wordId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.deleteVocabulary(wordId);
    } catch (err) {
      setError(err.message || 'Failed to delete vocabulary');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Course progress methods
  const saveCourseProgress = async (progress: CourseProgress) => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.saveCourseProgress(progress);
    } catch (err) {
      setError(err.message || 'Failed to save course progress');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getCourseProgress = async (courseId: string): Promise<CourseProgress | null> => {
    setIsLoading(true);
    setError(null);
    try {
      return await dataAccessLayer.getCourseProgress(courseId);
    } catch (err) {
      setError(err.message || 'Failed to get course progress');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getAllCourseProgress = async (): Promise<CourseProgress[]> => {
    setIsLoading(true);
    setError(null);
    try {
      return await dataAccessLayer.getAllCourseProgress();
    } catch (err) {
      setError(err.message || 'Failed to get all course progress');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateCourseProgress = async (courseId: string, updates: Partial<CourseProgress>) => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.updateCourseProgress(courseId, updates);
    } catch (err) {
      setError(err.message || 'Failed to update course progress');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Settings methods
  const saveSettings = async (settings: AppSettings) => {
    setIsLoading(true);
    setError(null);
    try {
      await dataAccessLayer.saveSettings(settings);
    } catch (err) {
      setError(err.message || 'Failed to save settings');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getSettings = async (): Promise<AppSettings | null> => {
    setIsLoading(true);
    setError(null);
    try {
      return await dataAccessLayer.getSettings();
    } catch (err) {
      setError(err.message || 'Failed to get settings');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    // State
    isLoading,
    error,
    
    // Authentication methods
    saveAuthState,
    getAuthState,
    clearAuthState,
    
    // User profile methods
    saveUserProfile,
    getUserProfile,
    updateUserProfile,
    
    // User permissions methods
    saveUserPermissions,
    getUserPermissions,
    updateUserPermissions,
    
    // Vocabulary methods
    saveVocabulary,
    getVocabulary,
    getAllVocabulary,
    searchVocabulary,
    updateVocabulary,
    deleteVocabulary,
    
    // Course progress methods
    saveCourseProgress,
    getCourseProgress,
    getAllCourseProgress,
    updateCourseProgress,
    
    // Settings methods
    saveSettings,
    getSettings,
  };
};