/**
 * Data Synchronization Service for LinguaQuest
 * This service handles synchronization between local storage and remote database
 */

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
import { DataAccessLayer } from './DataAccessLayer';
import {
  StorageError,
  ValidationError,
  validateUserId,
  validateWordId,
  validateCourseId,
} from './utils';

// Types for synchronization
export interface SyncStatus {
  lastSync: string | null;
  isSyncing: boolean;
  syncProgress: number;
  error: string | null;
}

export interface DirtyFlag {
  id: string;
  type: 'userProfile' | 'vocabulary' | 'courseProgress';
  operation: 'create' | 'update' | 'delete';
  timestamp: string;
  synced: boolean;
}

export interface ConflictResolutionStrategy {
  strategy: 'clientWins' | 'serverWins' | 'merge' | 'manual';
  timestamp: string;
}

// Sync event types
export type SyncEvent = 
  | 'syncStarted'
  | 'syncCompleted'
  | 'syncFailed'
  | 'syncProgress'
  | 'conflictDetected'
  | 'conflictResolved';

export interface SyncEventData {
  type: SyncEvent;
  data?: any;
  error?: string;
}

// Event listener callback
export type SyncEventListener = (event: SyncEventData) => void;

export class DataSyncService {
  private dataAccessLayer: StorageService;
  private syncStatus: SyncStatus;
  private dirtyFlags: DirtyFlag[] = [];
  private eventListeners: SyncEventListener[] = [];
  private syncInterval: NodeJS.Timeout | null = null;

  constructor(dataAccessLayer: StorageService) {
    this.dataAccessLayer = dataAccessLayer;
    this.syncStatus = {
      lastSync: null,
      isSyncing: false,
      syncProgress: 0,
      error: null,
    };
  }

  // Add event listener
  addEventListener(listener: SyncEventListener): void {
    this.eventListeners.push(listener);
  }

  // Remove event listener
  removeEventListener(listener: SyncEventListener): void {
    const index = this.eventListeners.indexOf(listener);
    if (index > -1) {
      this.eventListeners.splice(index, 1);
    }
  }

  // Emit event to all listeners
  private emitEvent(event: SyncEventData): void {
    this.eventListeners.forEach(listener => listener(event));
  }

  // Mark an item as dirty (needs synchronization)
  async markDirty(
    id: string,
    type: DirtyFlag['type'],
    operation: DirtyFlag['operation'],
  ): Promise<void> {
    try {
      const dirtyFlag: DirtyFlag = {
        id,
        type,
        operation,
        timestamp: new Date().toISOString(),
        synced: false,
      };

      this.dirtyFlags.push(dirtyFlag);

      // Save dirty flags to persistent storage
      await this.saveDirtyFlags();
    } catch (error) {
      throw new StorageError(`Failed to mark item as dirty: ${error}`);
    }
  }

  // Get dirty flags
  async getDirtyFlags(): Promise<DirtyFlag[]> {
    try {
      // Load dirty flags from persistent storage
      await this.loadDirtyFlags();
      return this.dirtyFlags.filter(flag => !flag.synced);
    } catch (error) {
      throw new StorageError(`Failed to get dirty flags: ${error}`);
    }
  }

  // Save dirty flags to persistent storage
  private async saveDirtyFlags(): Promise<void> {
    try {
      // In a real implementation, this would save to AsyncStorage or SQLite
      // For now, we'll just keep them in memory
    } catch (error) {
      throw new StorageError(`Failed to save dirty flags: ${error}`);
    }
  }

  // Load dirty flags from persistent storage
  private async loadDirtyFlags(): Promise<void> {
    try {
      // In a real implementation, this would load from AsyncStorage or SQLite
      // For now, we'll just keep them in memory
    } catch (error) {
      throw new StorageError(`Failed to load dirty flags: ${error}`);
    }
  }

  // Clear synced dirty flags
  private async clearSyncedDirtyFlags(): Promise<void> {
    try {
      this.dirtyFlags = this.dirtyFlags.filter(flag => !flag.synced);
      await this.saveDirtyFlags();
    } catch (error) {
      throw new StorageError(`Failed to clear synced dirty flags: ${error}`);
    }
  }

  // Synchronize data with remote database
  async synchronize(): Promise<void> {
    // If already syncing, don't start another sync
    if (this.syncStatus.isSyncing) {
      return;
    }

    this.syncStatus.isSyncing = true;
    this.syncStatus.syncProgress = 0;
    this.syncStatus.error = null;
    this.emitEvent({ type: 'syncStarted' });

    try {
      // Get dirty flags
      const dirtyFlags = await this.getDirtyFlags();
      const totalItems = dirtyFlags.length;
      
      if (totalItems === 0) {
        // No dirty items, just update last sync time
        this.syncStatus.lastSync = new Date().toISOString();
        this.syncStatus.isSyncing = false;
        this.emitEvent({ type: 'syncCompleted' });
        return;
      }

      // Process each dirty item
      for (let i = 0; i < totalItems; i++) {
        const flag = dirtyFlags[i];
        
        // Update progress
        this.syncStatus.syncProgress = Math.round(((i + 1) / totalItems) * 100);
        this.emitEvent({ 
          type: 'syncProgress', 
          data: { 
            progress: this.syncStatus.syncProgress,
            currentItem: flag.id,
            operation: flag.operation
          } 
        });

        // Process based on type and operation
        await this.processDirtyItem(flag);
        
        // Mark as synced
        flag.synced = true;
      }

      // Clear synced dirty flags
      await this.clearSyncedDirtyFlags();

      // Update sync status
      this.syncStatus.lastSync = new Date().toISOString();
      this.syncStatus.isSyncing = false;
      this.syncStatus.syncProgress = 100;
      this.emitEvent({ type: 'syncCompleted' });
    } catch (error) {
      this.syncStatus.isSyncing = false;
      this.syncStatus.error = error instanceof Error ? error.message : String(error);
      this.emitEvent({ 
        type: 'syncFailed', 
        error: this.syncStatus.error 
      });
      throw new StorageError(`Synchronization failed: ${error}`);
    }
  }

  // Process a dirty item based on its type and operation
  private async processDirtyItem(flag: DirtyFlag): Promise<void> {
    try {
      switch (flag.type) {
        case 'userProfile':
          await this.syncUserProfile(flag);
          break;
        case 'vocabulary':
          await this.syncVocabulary(flag);
          break;
        case 'courseProgress':
          await this.syncCourseProgress(flag);
          break;
        default:
          throw new ValidationError(`Unknown dirty flag type: ${flag.type}`);
      }
    } catch (error) {
      // Log the error but continue with other items
      console.error(`Failed to sync item ${flag.id}:`, error);
      throw error;
    }
  }

  // Synchronize user profile
  private async syncUserProfile(flag: DirtyFlag): Promise<void> {
    // In a real implementation, this would:
    // 1. Get the user profile from local storage
    // 2. Send it to the remote API
    // 3. Handle conflicts if they arise
    // 4. Update local storage with any changes from the server
    
    // For now, we'll just simulate the process
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  // Synchronize vocabulary item
  private async syncVocabulary(flag: DirtyFlag): Promise<void> {
    // In a real implementation, this would:
    // 1. Get the vocabulary item from local storage
    // 2. Send it to the remote API
    // 3. Handle conflicts if they arise
    // 4. Update local storage with any changes from the server
    
    // For now, we'll just simulate the process
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  // Synchronize course progress
  private async syncCourseProgress(flag: DirtyFlag): Promise<void> {
    // In a real implementation, this would:
    // 1. Get the course progress from local storage
    // 2. Send it to the remote API
    // 3. Handle conflicts if they arise
    // 4. Update local storage with any changes from the server
    
    // For now, we'll just simulate the process
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  // Handle conflicts between local and remote data
  async handleConflict(
    localData: any,
    remoteData: any,
    strategy: ConflictResolutionStrategy,
  ): Promise<any> {
    try {
      switch (strategy.strategy) {
        case 'clientWins':
          return localData;
        case 'serverWins':
          return remoteData;
        case 'merge':
          // In a real implementation, this would merge the data
          // For now, we'll just return the remote data
          return remoteData;
        case 'manual':
          // In a real implementation, this would prompt the user to resolve
          // For now, we'll just return the remote data
          return remoteData;
        default:
          throw new ValidationError(`Unknown conflict resolution strategy: ${strategy.strategy}`);
      }
    } catch (error) {
      throw new StorageError(`Failed to handle conflict: ${error}`);
    }
  }

  // Start automatic synchronization at regular intervals
  startAutoSync(intervalMinutes: number = 5): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
    }

    this.syncInterval = setInterval(() => {
      this.synchronize().catch(error => {
        console.error('Auto-sync failed:', error);
      });
    }, intervalMinutes * 60 * 1000);
  }

  // Stop automatic synchronization
  stopAutoSync(): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
    }
  }

  // Get current sync status
  getSyncStatus(): SyncStatus {
    return { ...this.syncStatus };
  }

  // Reset sync status
  resetSyncStatus(): void {
    this.syncStatus = {
      lastSync: null,
      isSyncing: false,
      syncProgress: 0,
      error: null,
    };
  }
}