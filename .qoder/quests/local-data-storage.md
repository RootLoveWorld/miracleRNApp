# Local Data Storage Design for LinguaQuest English Learning App

## 1. Overview

This document outlines the design for local data storage in the LinguaQuest English learning application built with React Native. The app requires storing several types of information locally as a temporary solution before transitioning to a database-backed storage solution in the future.

The key data entities that need to be stored locally include:
- User authentication state
- User profile information
- User permissions
- User permission menus
- Learning progress and statistics
- Vocabulary and grammar data
- Course content and progress

## 2. Architecture

### 2.1 Storage Strategy

For a React Native application, we'll implement a multi-layered storage approach:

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

### 2.2 Storage Technologies

1. **AsyncStorage**: For simple key-value pairs like user preferences, authentication tokens, and small data structures
2. **SQLite**: For complex relational data like vocabulary lists, grammar rules, course progress, and learning statistics
3. **SecureStore**: For sensitive information like authentication tokens and user credentials

### 2.3 React Native Specific Considerations

- AsyncStorage is being deprecated in favor of `@react-native-async-storage/async-storage`, a community-maintained package
- SQLite implementation will use `react-native-sqlite-storage` or `expo-sqlite` for Expo projects
- SecureStore will use `expo-secure-store` (requires Expo) or `react-native-keychain` for bare React Native projects
- For non-Expo projects, `react-native-sensitive-info` is an alternative for secure storage

## 3. Data Models

### 3.1 User Authentication Model

```javascript
{
  "isLoggedIn": boolean,
  "authToken": string, // Stored securely
  "refreshToken": string, // Stored securely
  "lastLogin": string, // ISO date string
  "loginMethod": "email" | "social" | "guest"
}
```

### 3.2 User Profile Model

```javascript
{
  "userId": string,
  "username": string,
  "email": string,
  "displayName": string,
  "avatarUrl": string,
  "createdAt": string, // ISO date string
  "lastUpdated": string, // ISO date string
  "learningLevel": "A1" | "A2" | "B1" | "B2" | "C1" | "C2",
  "targetLanguage": string, // Default: "en"
  "learningGoals": string[],
  "dailyGoalMinutes": number,
  "streakCount": number,
  "totalXP": number
}
```

### 3.3 User Permissions Model

```javascript
{
  "userId": string,
  "roles": string[], // e.g., ["user", "premium", "beta_tester"]
  "permissions": string[], // e.g., ["access_premium_content", "offline_mode"]
  "subscriptionStatus": "free" | "premium" | "trial",
  "subscriptionExpiry": string // ISO date string
}
```

### 3.4 Permission Menus Model

```javascript
{
  "userId": string,
  "availableMenus": [
    {
      "id": string,
      "name": string,
      "icon": string,
      "route": string,
      "requiredPermission": string,
      "isVisible": boolean
    }
  ]
}
```

### 3.5 Vocabulary Model

```javascript
{
  "wordId": string,
  "word": string,
  "language": string,
  "translations": [
    {
      "targetLanguage": string,
      "meaning": string,
      "examples": string[]
    }
  ],
  "partOfSpeech": string,
  "pronunciation": string,
  "difficulty": number, // 1-5 scale
  "memoryStrength": number, // Based on spaced repetition
  "lastReviewed": string, // ISO date string
  "nextReview": string, // ISO date string
  "timesReviewed": number,
  "timesCorrect": number
}
```

### 3.6 Course Progress Model

```javascript
{
  "userId": string,
  "courseId": string,
  "enrolledAt": string, // ISO date string
  "lastAccessed": string, // ISO date string
  "progress": number, // 0-100
  "completedUnits": string[],
  "currentUnit": string,
  "testScores": [
    {
      "unitId": string,
      "score": number,
      "completedAt": string
    }
  ]
}
```

### 3.7 Learning Statistics Model

```javascript
{
  "userId": string,
  "totalStudyTime": number, // in minutes
  "currentStreak": number, // in days
  "longestStreak": number, // in days
  "wordsLearned": number,
  "lessonsCompleted": number,
  "dailyGoalsMet": number,
  "weeklyActivity": [
    {
      "date": string, // ISO date string
      "minutesStudied": number
    }
  ]
}
```

## 4. Storage Implementation

### 4.1 AsyncStorage Structure

For simple key-value storage:

| Key | Value Type | Description |
|-----|------------|-------------|
| `auth_state` | JSON | Current authentication status |
| `user_profile` | JSON | User profile information |
| `user_permissions` | JSON | User permissions and roles |
| `user_menus` | JSON | Available menu items for user |
| `app_settings` | JSON | User preferences and settings |
| `learning_stats` | JSON | Overall learning statistics |

Implementation approach:
- Use `@react-native-async-storage/async-storage` for simple data persistence
- Implement a wrapper service to handle JSON serialization/deserialization
- Add error handling for storage operations
- Consider implementing a caching layer to reduce read operations

### 4.2 SQLite Database Schema

For complex relational data:

#### Users Table
```sql
CREATE TABLE users (
  userId TEXT PRIMARY KEY,
  username TEXT,
  email TEXT,
  displayName TEXT,
  avatarUrl TEXT,
  createdAt TEXT,
  lastUpdated TEXT,
  learningLevel TEXT,
  targetLanguage TEXT,
  dailyGoalMinutes INTEGER,
  streakCount INTEGER,
  totalXP INTEGER
);
```

#### Vocabulary Table
```sql
CREATE TABLE vocabulary (
  wordId TEXT PRIMARY KEY,
  word TEXT,
  language TEXT,
  translations TEXT, -- JSON string
  partOfSpeech TEXT,
  pronunciation TEXT,
  difficulty INTEGER,
  memoryStrength REAL,
  lastReviewed TEXT,
  nextReview TEXT,
  timesReviewed INTEGER,
  timesCorrect INTEGER,
  userId TEXT,
  FOREIGN KEY(userId) REFERENCES users(userId)
);
```

#### Courses Table
```sql
CREATE TABLE courses (
  courseId TEXT PRIMARY KEY,
  title TEXT,
  description TEXT,
  level TEXT,
  category TEXT,
  estimatedHours INTEGER
);
```

#### UserCourseProgress Table
```sql
CREATE TABLE userCourseProgress (
  userId TEXT,
  courseId TEXT,
  enrolledAt TEXT,
  lastAccessed TEXT,
  progress INTEGER,
  currentUnit TEXT,
  PRIMARY KEY(userId, courseId),
  FOREIGN KEY(userId) REFERENCES users(userId),
  FOREIGN KEY(courseId) REFERENCES courses(courseId)
);
```

#### UserTestScores Table
```sql
CREATE TABLE userTestScores (
  scoreId TEXT PRIMARY KEY,
  userId TEXT,
  courseId TEXT,
  unitId TEXT,
  score REAL,
  completedAt TEXT,
  FOREIGN KEY(userId) REFERENCES users(userId),
  FOREIGN KEY(courseId) REFERENCES courses(courseId)
);
```

Implementation approach:
- Use `react-native-sqlite-storage` or `expo-sqlite` for relational data storage
- Implement a database service to handle connections, transactions, and queries
- Create database migration scripts for schema updates
- Add proper indexing for frequently queried columns
- Implement connection pooling for better performance

### 4.3 SecureStore Implementation

For sensitive data storage:

| Key | Value Type | Description |
|-----|------------|-------------|
| `auth_token` | String | User authentication token |
| `refresh_token` | String | Token for refreshing auth token |
| `user_credentials` | JSON | Encrypted user credentials |

Implementation approach:
- Use `expo-secure-store` or `react-native-keychain` for secure data storage
- Implement encryption for highly sensitive data
- Handle biometric authentication integration where appropriate
- Add proper error handling for secure storage operations

## 5. Data Access Layer

### 5.1 Storage Service Interface

```typescript
interface StorageService {
  // Authentication methods
  saveAuthState(state: AuthState): Promise<void>;
  getAuthState(): Promise<AuthState | null>;
  clearAuthState(): Promise<void>;
  
  // User profile methods
  saveUserProfile(profile: UserProfile): Promise<void>;
  getUserProfile(): Promise<UserProfile | null>;
  updateUserProfile(profile: Partial<UserProfile>): Promise<void>;
  
  // Vocabulary methods
  saveVocabulary(word: VocabularyItem): Promise<void>;
  getVocabulary(wordId: string): Promise<VocabularyItem | null>;
  getAllVocabulary(): Promise<VocabularyItem[]>;
  searchVocabulary(query: string): Promise<VocabularyItem[]>;
  updateVocabulary(wordId: string, updates: Partial<VocabularyItem>): Promise<void>;
  deleteVocabulary(wordId: string): Promise<void>;
  
  // Course progress methods
  saveCourseProgress(progress: CourseProgress): Promise<void>;
  getCourseProgress(courseId: string): Promise<CourseProgress | null>;
  getAllCourseProgress(): Promise<CourseProgress[]>;
  updateCourseProgress(courseId: string, updates: Partial<CourseProgress>): Promise<void>;
  
  // Settings methods
  saveSettings(settings: AppSettings): Promise<void>;
  getSettings(): Promise<AppSettings | null>;
}
```

### 5.2 Implementation Strategy

The DAL will abstract the underlying storage mechanisms:

1. Simple data (auth state, settings) → AsyncStorage
2. Sensitive data (tokens) → SecureStore
3. Complex relational data (vocabulary, courses, progress) → SQLite

## 6. Migration Strategy

### 6.1 Future Database Migration

When transitioning to server-based storage:

1. Implement synchronization service
2. Add dirty flags to track local changes
3. Create conflict resolution strategy
4. Implement offline-first approach with eventual consistency

### 6.2 Data Migration Path

```
Local Storage → Synchronization Service → Remote Database
       ↑                                            ↓
   Conflict Resolution ←←←←←←←←←←←←←←←←←←←←←←←←←←←←←
```

### 6.3 Synchronization Patterns

To ensure smooth transition to server-based storage, implement these synchronization patterns:

1. **Incremental Sync**: Only sync changed data rather than full data sets
2. **Conflict Detection**: Use timestamps or version vectors to detect conflicts
3. **Last-Write-Wins**: Simple conflict resolution strategy for non-critical data
4. **User-Mediated Resolution**: For critical conflicts, prompt user to choose correct version
5. **Background Sync**: Perform sync operations in background to avoid blocking UI
6. **Network Awareness**: Adapt sync frequency based on network conditions
7. **Batch Operations**: Group multiple sync operations to reduce network overhead

## 7. Security Considerations

1. **Authentication Tokens**: Store in SecureStore rather than AsyncStorage
2. **User Data Encryption**: Consider encrypting sensitive user data at rest
3. **Data Integrity**: Implement checksums for critical data
4. **Access Control**: Ensure only authorized parts of the app can access specific data

## 8. Performance Considerations

1. **Batch Operations**: Group multiple storage operations when possible
2. **Indexing**: Properly index SQLite tables for faster queries
3. **Caching**: Implement in-memory caching for frequently accessed data
4. **Data Pagination**: Paginate large result sets to avoid memory issues

## 9. Storage Quotas and Limitations

Mobile devices have limited storage space, so consider these constraints:

1. **AsyncStorage Limits**: Typically 6MB per app on iOS, varies on Android
2. **SQLite Limits**: Limited by available disk space, but performance degrades with very large databases
3. **Device Storage Monitoring**: Implement storage monitoring to warn users when space is low
4. **Data Compression**: Compress large text data before storage
5. **Data Archiving**: Archive old data that is infrequently accessed
6. **Cache Management**: Implement LRU (Least Recently Used) cache eviction policies
7. **Storage Cleanup**: Provide users with options to clear cached data

## 10. Testing Strategy

1. **Unit Tests**: Test each storage method independently
2. **Integration Tests**: Test data flow between components
3. **Performance Tests**: Measure read/write speeds for different data sizes
4. **Migration Tests**: Test data migration scenarios

## 11. Error Handling

1. **Storage Failures**: Implement retry mechanisms for failed storage operations
2. **Data Corruption**: Validate data integrity and provide recovery mechanisms
3. **Space Limitations**: Handle low storage space scenarios gracefully
4. **Concurrency**: Manage concurrent access to storage resources