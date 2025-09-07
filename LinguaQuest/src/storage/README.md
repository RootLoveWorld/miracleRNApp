# LinguaQuest Local Storage Implementation

This directory contains the local data storage implementation for the LinguaQuest English Learning App. The implementation provides a multi-layered storage approach using different technologies based on the type of data being stored.

## Directory Structure

```
src/storage/
├── models.ts              # TypeScript interfaces for all data models
├── StorageService.ts      # Storage service interface
├── AsyncStorageService.ts # AsyncStorage implementation
├── SecureStorageService.ts # SecureStore implementation
├── database.ts           # SQLite database setup and initialization
├── SQLiteStorageService.ts # SQLite implementation
├── DataAccessLayer.ts    # Unified data access layer
├── DataSyncService.ts    # Data synchronization service
├── utils.ts             # Utility functions and error handling
└── README.md            # This file

__tests__/
├── models.test.ts              # Tests for data models
├── AsyncStorageService.test.ts # Tests for AsyncStorage service
├── SQLiteStorageService.test.ts # Tests for SQLite service
├── DataAccessLayer.test.ts    # Tests for Data Access Layer
├── DataSyncService.test.ts    # Tests for Data Sync Service
└── utils.test.ts             # Tests for utility functions

docs/
└── storage-implementation.md   # Detailed documentation
```

## Key Components

1. **Data Models** (`models.ts`): TypeScript interfaces defining the structure of all data entities
2. **Storage Abstraction** (`StorageService.ts`): Interface defining the contract for all storage implementations
3. **AsyncStorage Service** (`AsyncStorageService.ts`): Implementation for simple key-value storage
4. **SecureStore Service** (`SecureStorageService.ts`): Implementation for secure storage of sensitive data
5. **SQLite Database** (`database.ts`): Database setup and table creation scripts
6. **SQLite Service** (`SQLiteStorageService.ts`): Implementation for complex relational data
7. **Data Access Layer** (`DataAccessLayer.ts`): Unified interface combining all storage services
8. **Data Sync Service** (`DataSyncService.ts`): Handles synchronization with remote databases
9. **Utilities** (`utils.ts`): Helper functions for validation, error handling, and retry mechanisms

## Storage Strategy

- **AsyncStorage**: Used for simple key-value pairs like user preferences, authentication state (non-sensitive parts), and small data structures
- **SecureStore**: Used for sensitive information like authentication tokens and user credentials
- **SQLite**: Used for complex relational data like vocabulary lists, grammar rules, course progress, and learning statistics

## Getting Started

1. Install dependencies:
   ```bash
   npm install @react-native-async-storage/async-storage react-native-sqlite-storage react-native-keychain
   ```

2. Import the Data Access Layer:
   ```typescript
   import { DataAccessLayer } from './src/storage/DataAccessLayer';
   ```

3. Use the storage services:
   ```typescript
   const dal = new DataAccessLayer();
   await dal.saveUserProfile(userProfile);
   ```

## Testing

Run unit tests with:
```bash
npm test
```

## Documentation

See [storage-implementation.md](../docs/storage-implementation.md) for detailed documentation.