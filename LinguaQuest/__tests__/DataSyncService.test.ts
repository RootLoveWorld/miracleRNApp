/**
 * Unit tests for DataSyncService
 */

import { DataSyncService } from '../src/storage/DataSyncService';
import { DataAccessLayer } from '../src/storage/DataAccessLayer';
import {
  AuthState,
  UserProfile,
  VocabularyItem,
  CourseProgress,
} from '../src/storage/models';

// Mock the DataAccessLayer
const mockDataAccessLayer = {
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

jest.mock('../src/storage/DataAccessLayer', () => {
  return {
    DataAccessLayer: jest.fn().mockImplementation(() => mockDataAccessLayer),
  };
});

describe('DataSyncService', () => {
  let dataSyncService: DataSyncService;

  beforeEach(() => {
    // Clear all mocks before each test
    Object.values(mockDataAccessLayer).forEach(method => {
      if (typeof method === 'function') {
        method.mockClear();
      }
    });

    const dataAccessLayer = new DataAccessLayer();
    dataSyncService = new DataSyncService(dataAccessLayer);
  });

  describe('Event Listeners', () => {
    it('should add and remove event listeners', () => {
      const listener = jest.fn();
      
      dataSyncService.addEventListener(listener);
      // Trigger an event to test if listener is called
      (dataSyncService as any).emitEvent({ type: 'syncStarted' });
      
      expect(listener).toHaveBeenCalledWith({ type: 'syncStarted' });
      
      dataSyncService.removeEventListener(listener);
      (dataSyncService as any).emitEvent({ type: 'syncCompleted' });
      
      // Listener should not be called again after removal
      expect(listener).toHaveBeenCalledTimes(1);
    });
  });

  describe('Dirty Flags', () => {
    it('should mark items as dirty', async () => {
      await dataSyncService.markDirty('user-123', 'userProfile', 'update');
      
      const dirtyFlags = await dataSyncService.getDirtyFlags();
      
      expect(dirtyFlags).toHaveLength(1);
      expect(dirtyFlags[0].id).toBe('user-123');
      expect(dirtyFlags[0].type).toBe('userProfile');
      expect(dirtyFlags[0].operation).toBe('update');
      expect(dirtyFlags[0].synced).toBe(false);
    });
  });

  describe('Synchronization', () => {
    it('should synchronize dirty items', async () => {
      // Mark some items as dirty
      await dataSyncService.markDirty('user-123', 'userProfile', 'update');
      await dataSyncService.markDirty('word-456', 'vocabulary', 'create');
      await dataSyncService.markDirty('course-789', 'courseProgress', 'update');
      
      // Mock the sync methods to resolve successfully
      (dataSyncService as any).syncUserProfile = jest.fn().mockResolvedValue(undefined);
      (dataSyncService as any).syncVocabulary = jest.fn().mockResolvedValue(undefined);
      (dataSyncService as any).syncCourseProgress = jest.fn().mockResolvedValue(undefined);
      
      // Perform synchronization
      await dataSyncService.synchronize();
      
      // Check that sync methods were called
      expect((dataSyncService as any).syncUserProfile).toHaveBeenCalled();
      expect((dataSyncService as any).syncVocabulary).toHaveBeenCalled();
      expect((dataSyncService as any).syncCourseProgress).toHaveBeenCalled();
      
      // Check that sync status was updated
      const syncStatus = dataSyncService.getSyncStatus();
      expect(syncStatus.isSyncing).toBe(false);
      expect(syncStatus.syncProgress).toBe(100);
      expect(syncStatus.lastSync).not.toBeNull();
    });
    
    it('should handle synchronization errors', async () => {
      // Mark an item as dirty
      await dataSyncService.markDirty('user-123', 'userProfile', 'update');
      
      // Mock the sync method to reject
      (dataSyncService as any).syncUserProfile = jest.fn().mockRejectedValue(new Error('Sync failed'));
      
      // Perform synchronization and expect it to fail
      await expect(dataSyncService.synchronize()).rejects.toThrow('Synchronization failed');
      
      // Check that sync status was updated with error
      const syncStatus = dataSyncService.getSyncStatus();
      expect(syncStatus.isSyncing).toBe(false);
      expect(syncStatus.error).not.toBeNull();
    });
    
    it('should not start a new sync if already syncing', async () => {
      // Mark an item as dirty
      await dataSyncService.markDirty('user-123', 'userProfile', 'update');
      
      // Mock the sync method to take some time
      (dataSyncService as any).syncUserProfile = jest.fn(() => 
        new Promise(resolve => setTimeout(resolve, 100))
      );
      
      // Start synchronization
      const syncPromise = dataSyncService.synchronize();
      
      // Try to start another synchronization immediately
      const secondSyncPromise = dataSyncService.synchronize();
      
      // Both should resolve without error
      await expect(syncPromise).resolves.toBeUndefined();
      await expect(secondSyncPromise).resolves.toBeUndefined();
      
      // Check that syncUserProfile was only called once
      expect((dataSyncService as any).syncUserProfile).toHaveBeenCalledTimes(1);
    });
  });
  
  describe('Conflict Resolution', () => {
    it('should handle client wins strategy', async () => {
      const localData = { id: '123', name: 'Local' };
      const remoteData = { id: '123', name: 'Remote' };
      const strategy = { strategy: 'clientWins' as const, timestamp: new Date().toISOString() };
      
      const result = await dataSyncService.handleConflict(localData, remoteData, strategy);
      
      expect(result).toEqual(localData);
    });
    
    it('should handle server wins strategy', async () => {
      const localData = { id: '123', name: 'Local' };
      const remoteData = { id: '123', name: 'Remote' };
      const strategy = { strategy: 'serverWins' as const, timestamp: new Date().toISOString() };
      
      const result = await dataSyncService.handleConflict(localData, remoteData, strategy);
      
      expect(result).toEqual(remoteData);
    });
    
    it('should handle merge strategy', async () => {
      const localData = { id: '123', name: 'Local' };
      const remoteData = { id: '123', name: 'Remote' };
      const strategy = { strategy: 'merge' as const, timestamp: new Date().toISOString() };
      
      const result = await dataSyncService.handleConflict(localData, remoteData, strategy);
      
      // In this simple implementation, merge returns remote data
      expect(result).toEqual(remoteData);
    });
    
    it('should handle manual strategy', async () => {
      const localData = { id: '123', name: 'Local' };
      const remoteData = { id: '123', name: 'Remote' };
      const strategy = { strategy: 'manual' as const, timestamp: new Date().toISOString() };
      
      const result = await dataSyncService.handleConflict(localData, remoteData, strategy);
      
      // In this simple implementation, manual returns remote data
      expect(result).toEqual(remoteData);
    });
  });
  
  describe('Auto Sync', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });
    
    afterEach(() => {
      jest.useRealTimers();
      dataSyncService.stopAutoSync();
    });
    
    it('should start and stop auto sync', async () => {
      // Mark an item as dirty
      await dataSyncService.markDirty('user-123', 'userProfile', 'update');
      
      // Mock the sync method
      (dataSyncService as any).syncUserProfile = jest.fn().mockResolvedValue(undefined);
      
      // Start auto sync with a short interval
      dataSyncService.startAutoSync(0.01); // 0.01 minutes = 0.6 seconds
      
      // Advance timers by 1 second
      jest.advanceTimersByTime(1000);
      
      // Wait for any pending promises
      await Promise.resolve();
      
      // Check that sync was called
      expect((dataSyncService as any).syncUserProfile).toHaveBeenCalled();
      
      // Stop auto sync
      dataSyncService.stopAutoSync();
      
      // Clear the mock
      (dataSyncService as any).syncUserProfile.mockClear();
      
      // Advance timers by 1 second again
      jest.advanceTimersByTime(1000);
      
      // Wait for any pending promises
      await Promise.resolve();
      
      // Check that sync was not called again
      expect((dataSyncService as any).syncUserProfile).not.toHaveBeenCalled();
    });
  });
});