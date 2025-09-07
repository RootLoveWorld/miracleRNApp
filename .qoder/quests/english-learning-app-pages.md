# LinguaQuest English Learning App - Page Design

## 1. Overview

This document outlines the design for all pages in the LinguaQuest English Learning App, based on research of popular language learning applications such as Duolingo, Babbel, and others. The app will feature a comprehensive set of screens that support user engagement, learning progression, and content management.

The app leverages a multi-layered storage approach with AsyncStorage for simple key-value pairs, SecureStore for sensitive information like authentication tokens, and SQLite for complex relational data such as vocabulary items, user profiles, and course progress.

## 2. Technology Stack & Dependencies

- **Framework**: React Native
- **Language**: TypeScript
- **Storage**: Multi-layered approach (AsyncStorage, SQLite, SecureStore)
- **Navigation**: React Navigation
- **State Management**: React Context API / Redux (to be determined)
- **UI Components**: React Native Paper / Native Base (to be determined)

## 3. Core Pages & Features

### 3.1 Authentication Flow

#### Login Screen
- Email/password authentication
- Social login options (Google, Facebook, Apple)
- "Continue as Guest" option
- "Forgot Password" link
- "Create Account" link
- Stores authentication state in `AuthState` model with login method tracking

#### Registration Screen
- Name, email, password fields
- Terms of service and privacy policy agreement
- Password strength indicator
- Social registration options
- Sets initial `UserProfile` with default learning level and goals

#### Forgot Password Screen
- Email input field
- Password reset instructions
- Back to login option
- Securely handles password reset tokens

### 3.2 Onboarding & Initial Setup

#### Welcome Screen
- App introduction
- Value proposition
- Get started button

#### Language Selection Screen
- List of languages to learn
- English as default selection
- Proficiency level selector
- Stores target language in `UserProfile.targetLanguage`

#### Proficiency Assessment Screen
- Quick assessment to determine user level
- Multiple choice questions
- Speaking/writing samples (if permissions granted)
- Sets initial `UserProfile.learningLevel` (A1-C2 scale)

#### Learning Goals Screen
- Daily goal setting (10min, 15min, 20min, custom)
- Motivation selection (career, travel, education, etc.)
- Notification preferences
- Stores goals in `UserProfile.learningGoals` and `UserProfile.dailyGoalMinutes`

### 3.3 Home Dashboard

#### Main Dashboard
- Daily streak counter (from `UserProfile.streakCount`)
- XP (experience points) tracker (from `UserProfile.totalXP`)
- Current level indicator (based on `UserProfile.learningLevel`)
- Daily goal progress (based on `UserProfile.dailyGoalMinutes`)
- Quick access to lessons
- Recommended lessons based on progress
- Achievements section
- Continue learning button (resumes last lesson)
- Daily challenge or tip

#### Navigation Menu
- Home
- Courses/Lessons
- Dictionary/Vocabulary
- Grammar
- Progress/Statistics
- Profile/Settings
- Store (for premium features)

### 3.4 Learning Experience

#### Course Selection Screen
- Skill tree visualization
- Locked/unlocked lessons
- Progress indicators for each skill
- Quick practice buttons
- Based on `CourseProgress` model with enrollment tracking and progress percentage

#### Lesson Screen
- Interactive exercises
- Multiple choice questions
- Fill in the blanks
- Translation exercises
- Speaking practice
- Listening comprehension
- Pronunciation assessment
- Tracks progress through `CourseProgress` model

#### Exercise Screen
- Clear presentation of exercise
- Progress indicator
- Hint system
- Skip option (limited usage)
- Hearts/lives system for mistakes
- Updates `VocabularyItem` memory strength and review dates

#### Results Screen
- Performance summary
- Accuracy percentage
- Time taken
- XP earned (tracked in `UserProfile`)
- Next lesson recommendation
- "Practice Again" option
- Updates streak count in `UserProfile`

### 3.5 Vocabulary Management

#### Dictionary Screen
- Search functionality
- Alphabetical browsing
- Category filtering
- Bookmarking/favoriting words
- Pronunciation audio
- Based on `VocabularyItem` model with translations, part of speech, and pronunciation

#### Vocabulary List Screen
- Personal vocabulary collection
- Words learned
- Words to review (based on spaced repetition algorithm)
- Spaced repetition system using `VocabularyItem` memoryStrength and nextReview fields
- Export options
- Filter by difficulty level (1-5 scale in `VocabularyItem`)

#### Word Detail Screen
- Definition and translations (from `VocabularyTranslation` in `VocabularyItem`)
- Example sentences
- Pronunciation guide
- Part of speech
- Synonyms and antonyms
- Related words
- Difficulty rating and memory strength indicators
- Add to personal lists
- Practice button for quick review

### 3.6 Grammar Learning

#### Grammar Topics Screen
- Categorized grammar lessons
- Beginner to advanced levels
- Progress tracking
- Quick reference guides
- Unlock status based on user level

#### Grammar Lesson Screen
- Explanation with examples
- Interactive exercises
- Visual aids and diagrams
- Practice sentences
- Progress tracking through exercises
- Integration with vocabulary learning

### 3.7 Progress & Statistics

#### Progress Dashboard
- Learning streaks (from `UserProfile.streakCount`)
- Daily activity graph
- Skills mastered
- Time spent learning
- Accuracy rates
- XP tracking (from `UserProfile.totalXP`)
- Current level indicator (based on `UserProfile.learningLevel`)

#### Detailed Statistics
- Performance by skill category
- Weak areas identification
- Improvement over time
- Comparison with goals (from `UserProfile.learningGoals` and `UserProfile.dailyGoalMinutes`)
- Test scores history (from `TestScore` in `CourseProgress`)
- Vocabulary mastery statistics

#### Achievements Screen
- Badges earned
- Milestones reached
- Social sharing options
- Leaderboard (if implemented)
- Based on streak achievements, XP milestones, and course completions

### 3.8 Profile & Settings

#### User Profile Screen
- Avatar and personal information (from `UserProfile` model)
- Learning level (A1-C2 scale in `UserProfile`)
- Progress tracking (streak count, total XP in `UserProfile`)
- Subscription status (from `UserPermissions` model)
- Edit profile option
- Display learning goals and daily minutes target

#### Settings Screen
- Account settings
- Notification preferences (stored in `AppSettings`)
- Sound and theme settings (stored in `AppSettings`)
- Privacy settings
- Language preferences
- Help and support
- About the app

#### Account Management
- Change password
- Update email
- Subscription management (based on `UserPermissions` model)
- Data export/deletion
- Linked accounts (social login methods from `AuthState`)

### 3.9 Social & Community Features

#### Friends Screen
- Friend list
- Friend requests
- Leaderboard
- Challenge friends

#### Community Screen
- Discussion forums
- User-generated content
- Tips and tricks
- Language exchange opportunities

### 3.10 Premium Features (Store)

#### Subscription Plans
- Free vs Premium features comparison
- Monthly/annual pricing
- Trial period information
- Purchase options

#### Premium Content
- Ad-free experience
- Offline mode
- Advanced exercises
- Personalized coaching
- Additional content

### 3.11 Data Synchronization

#### Sync Status Screen
- Current sync status
- Last sync timestamp
- Manual sync option
- Conflict resolution (when data differs between local and remote)
- Based on `DataSyncService` implementation

#### Offline Mode
- Download lessons for offline use
- Automatic sync when connection is restored
- Local data storage using SQLite

## 4. Component Architecture

### 4.1 Reusable Components

#### Navigation Components
- Bottom Navigation Bar
- Top Tab Navigator
- Side Drawer Menu
- Breadcrumbs

#### UI Components
- Progress Bars
- Streak Counters
- Achievement Badges
- Exercise Cards
- Vocabulary Cards
- Statistic Charts

#### Interactive Components
- Audio Player
- Pronunciation Recorder
- Quiz Components
- Drag and Drop
- Matching Exercises

### 4.2 Component Hierarchy

```mermaid
graph TD
    A[App Root] --> B[Navigation Container]
    B --> C[Auth Stack]
    B --> D[Main App Stack]
    C --> E[Welcome Screen]
    C --> F[Login Screen]
    C --> G[Registration Screen]
    D --> H[Bottom Navigation]
    H --> I[Home Dashboard]
    H --> J[Courses Stack]
    H --> K[Dictionary Stack]
    H --> L[Grammar Stack]
    H --> M[Progress Stack]
    H --> N[Profile Stack]
    J --> O[Course Selection]
    J --> P[Lesson Screen]
    J --> Q[Exercise Screen]
    J --> R[Results Screen]
    K --> S[Dictionary Screen]
    K --> T[Vocabulary List]
    K --> U[Word Detail]
    L --> V[Grammar Topics]
    L --> W[Grammar Lesson]
    M --> X[Progress Dashboard]
    M --> Y[Detailed Statistics]
    M --> Z[Achievements]
    N --> AA[User Profile]
    N --> AB[Settings]
    N --> AC[Account Management]
```

## 5. Data Flow Between Layers

The app will utilize the existing storage architecture with the following data flows:

### 5.1 Authentication Flow
```mermaid
graph LR
    A[Login Screen] --> B[AuthState]
    B --> C[SecureStorageService]
    C --> D[Authentication Success]
    D --> E[Main App]
```

### 5.2 User Profile Flow
```mermaid
graph LR
    A[Profile Screen] --> B[UserProfile]
    B --> C[SQLiteStorageService]
    C --> D[DataAccessLayer]
    D --> E[UI Update]
```

### 5.3 Learning Data Flow
```mermaid
graph LR
    A[Lesson Screen] --> B[VocabularyItem/CourseProgress]
    B --> C[AsyncStorageService/SQLiteStorageService]
    C --> D[DataAccessLayer]
    D --> E[Progress Tracking]
```

## 6. State Management

### 6.1 Global State
- User authentication status
- Current user profile
- App settings
- Navigation state

### 6.2 Local State
- Form inputs
- Exercise progress
- UI interaction states
- Temporary data for screens

## 7. Routing & Navigation

The app will implement a tab-based navigation system with the following structure:

1. **Bottom Tab Navigator**:
   - Home
   - Courses
   - Dictionary
   - Progress
   - Profile

2. **Stack Navigators** for each tab with detailed screens

3. **Authentication Stack** for login/registration flow

## 8. Styling Strategy

### 8.1 Design System
- Consistent color palette
- Typography hierarchy
- Spacing system
- Component library

### 8.2 Themes
- Light mode (default)
- Dark mode
- High contrast mode (accessibility)

## 9. Testing Strategy

### 9.1 UI Component Testing
- Snapshot testing for all screens
- Interaction testing for components
- Accessibility testing

### 9.2 Integration Testing
- Navigation flow testing
- Data persistence testing
- Authentication flow testing

### 9.3 End-to-End Testing
- Critical user journeys
- Performance testing
- Cross-platform compatibility

## 10. Conclusion

This design document outlines a comprehensive set of pages for the LinguaQuest English Learning App, incorporating features found in popular language learning applications while leveraging the existing storage architecture. The design focuses on user engagement through gamification elements like streaks, XP, and achievements, while providing a structured learning path through courses, vocabulary management, and grammar lessons.

The multi-layered storage approach (AsyncStorage, SQLite, and SecureStore) ensures optimal performance and security for different types of data, from simple user preferences to complex learning progress tracking. The modular design allows for easy expansion and customization as the app evolves.