# LinguaQuest Local Data Storage Implementation

This document provides an overview of the local data storage implementation for the LinguaQuest English Learning App. The implementation follows a multi-layered storage approach using different technologies based on the type of data being stored.

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Storage Technologies](#storage-technologies)
3. [Data Models](#data-models)
4. [Storage Services](#storage-services)
5. [Data Access Layer](#data-access-layer)
6. [Data Synchronization](#data-synchronization)
7. [Error Handling and Validation](#error-handling-and-validation)
8. [Testing](#testing)
9. [Usage Examples](#usage-examples)

## Architecture Overview

The storage implementation follows a multi-layered architecture:

```
┌─────────────────────────────────────────────┐
│           Application Layer                 │
├─────────────────────────────────────────────┤
│         Data Access Layer (DAL)             │
├─────────────────────────────────────────────┤
│         Storage Abstraction Layer           │
├─────────────────────────────────────────────┤
│  AsyncStorage  │  SQLite  │  SecureStore   │
└─────────────────────────────────────────────┘
```

## Storage Technologies

### AsyncStorage
- **Purpose**: Simple key-value storage for non-sensitive data
- **Use Cases**: User preferences, authentication state (non-sensitive parts), app settings
- **Implementation**: `AsyncStorageService.ts`

### SecureStore
- **Purpose**: Secure storage for sensitive information
- **Use Cases**: Authentication tokens, user credentials
- **Implementation**: `SecureStorageService.ts`

### SQLite
- **Purpose**: Complex relational data storage
- **Use Cases**: User profiles, vocabulary items, course progress
- **Implementation**: `SQLiteStorageService.ts`

## Data Models

The implementation includes TypeScript interfaces for all data entities:

- `AuthState`: User authentication state
- `UserProfile`: User profile information
- `UserPermissions`: User permissions and roles
- `UserMenus`: Available menu items for user
- `VocabularyItem`: Vocabulary words and translations
- `CourseProgress`: Course enrollment and progress tracking
- `AppSettings`: Application settings and preferences

See [models.ts](src/storage/models.ts) for detailed definitions.

## Storage Services

### AsyncStorageService

Handles simple key-value storage operations:

```typescript
class AsyncStorageService implements StorageService {
  // Authentication methods
  async saveAuthState(state: AuthState): Promise<void>
  async getAuthState(): Promise<AuthState | null>
  async clearAuthState(): Promise<void>

  // User profile methods
  async saveUserProfile(profile: UserProfile): Promise<void>
  async getUserProfile(): Promise<UserProfile | null>
  async updateUserProfile(profile: Partial<UserProfile>): Promise<void>

  // Vocabulary methods
  async saveVocabulary(word: VocabularyItem): Promise<void>
  async getVocabulary(wordId: string): Promise<VocabularyItem | null>
  async getAllVocabulary(): Promise<VocabularyItem[]>
  async searchVocabulary(query: string): Promise<VocabularyItem[]>
  async updateVocabulary(wordId: string, updates: Partial<VocabularyItem>): Promise<void>
  async deleteVocabulary(wordId: string): Promise<void>

  // Course progress methods
  async saveCourseProgress(progress: CourseProgress): Promise<void>
  async getCourseProgress(courseId: string): Promise<CourseProgress | null>
  async getAllCourseProgress(): Promise<CourseProgress[]>
  async updateCourseProgress(courseId: string, updates: Partial<CourseProgress>): Promise<void>

  // Settings methods
  async saveSettings(settings: AppSettings): Promise<void>
  async getSettings(): Promise<AppSettings | null>
}
```

### SecureStorageService

Handles secure storage of sensitive data:

```typescript
class SecureStorageService implements StorageService {
  // Authentication methods (only sensitive operations)
  async saveAuthState(state: AuthState): Promise<void>
  async getAuthState(): Promise<AuthState | null>
  async clearAuthState(): Promise<void>
  
  // All other methods throw errors as they're not implemented for sensitive storage
}
```

### SQLiteStorageService

Handles complex relational data:

```typescript
class SQLiteStorageService implements StorageService {
  async initialize(): Promise<void>
  async close(): Promise<void>
  
  // User profile methods
  async saveUserProfile(profile: UserProfile): Promise<void>
  async getUserProfile(): Promise<UserProfile | null>
  async updateUserProfile(profile: Partial<UserProfile>): Promise<void>

  // Vocabulary methods
  async saveVocabulary(word: VocabularyItem): Promise<void>
  async getVocabulary(wordId: string): Promise<VocabularyItem | null>
  async getAllVocabulary(): Promise<VocabularyItem[]>
  async searchVocabulary(query: string): Promise<VocabularyItem[]>
  async updateVocabulary(wordId: string, updates: Partial<VocabularyItem>): Promise<void>
  async deleteVocabulary(wordId: string): Promise<void>

  // Course progress methods
  async saveCourseProgress(progress: CourseProgress): Promise<void>
  async getCourseProgress(courseId: string): Promise<CourseProgress | null>
  async getAllCourseProgress(): Promise<CourseProgress[]>
  async updateCourseProgress(courseId: string, updates: Partial<CourseProgress>): Promise<void>
}
```

## Data Access Layer

The Data Access Layer (DAL) provides a unified interface that combines all storage services:

```typescript
class DataAccessLayer implements StorageService {
  // Combines all storage services and provides a single interface
  // Automatically routes operations to the appropriate storage service
}
```

The DAL handles:
- Routing operations to the appropriate storage service
- Caching frequently accessed data in AsyncStorage for faster retrieval
- Ensuring data consistency across storage services

## Data Synchronization

The `DataSyncService` handles synchronization between local storage and remote databases:

```typescript
class DataSyncService {
  async synchronize(): Promise<void>
  async markDirty(id: string, type: DirtyFlagType, operation: OperationType): Promise<void>
  startAutoSync(intervalMinutes?: number): void
  stopAutoSync(): void
}
```

Features:
- Dirty flag tracking for local changes
- Conflict resolution strategies
- Automatic synchronization at regular intervals
- Event-based notification system

## Error Handling and Validation

The implementation includes comprehensive error handling and validation:

- Custom error types: `StorageError`, `ValidationError`
- Input validation for all data models
- Retry mechanisms for failed operations
- Detailed error messages for debugging

## Testing

Comprehensive unit tests are provided for all components:

- Model validation tests
- Storage service tests
- Data access layer tests
- Utility function tests
- Data synchronization tests

## Usage Examples

### Initializing the Data Access Layer

```typescript
import { DataAccessLayer } from './src/storage/DataAccessLayer';

const dataAccessLayer = new DataAccessLayer();
```

### Saving User Profile

```typescript
const userProfile = {
  userId: 'user-123',
  username: 'testuser',
  email: 'test@example.com',
  displayName: 'Test User',
  // ... other properties
};

await dataAccessLayer.saveUserProfile(userProfile);
```

### Retrieving Vocabulary Items

```typescript
const vocabularyItems = await dataAccessLayer.getAllVocabulary();
const specificWord = await dataAccessLayer.getVocabulary('word-123');
const searchResults = await dataAccessLayer.searchVocabulary('hello');
```

### Updating Course Progress

```typescript
await dataAccessLayer.updateCourseProgress('course-456', {
  progress: 80,
  currentUnit: 'unit-4',
});
```

### Synchronizing Data

```typescript
import { DataSyncService } from './src/storage/DataSyncService';

const dataSyncService = new DataSyncService(dataAccessLayer);

// Start automatic synchronization every 5 minutes
dataSyncService.startAutoSync(5);

// Manual synchronization
await dataSyncService.synchronize();
```