/**
 * SQLite Database Setup for LinguaQuest
 * This file contains the database initialization and table creation scripts
 */

import SQLite from 'react-native-sqlite-storage';

// Enable debugging in development
SQLite.DEBUG(false); // Set to true for debugging
SQLite.enablePromise(true);

// Database name
export const DATABASE_NAME = 'linguaquest.db';
export const DATABASE_VERSION = '1.0';
export const DATABASE_DISPLAY_NAME = 'LinguaQuest Database';
export const DATABASE_SIZE = 200000;

// Table creation SQL statements
export const TABLE_CREATION_SCRIPTS = [
  // Users Table
  `
    CREATE TABLE IF NOT EXISTS users (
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
  `,

  // Vocabulary Table
  `
    CREATE TABLE IF NOT EXISTS vocabulary (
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
  `,

  // Courses Table
  `
    CREATE TABLE IF NOT EXISTS courses (
      courseId TEXT PRIMARY KEY,
      title TEXT,
      description TEXT,
      level TEXT,
      category TEXT,
      estimatedHours INTEGER
    );
  `,

  // UserCourseProgress Table
  `
    CREATE TABLE IF NOT EXISTS userCourseProgress (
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
  `,

  // UserTestScores Table
  `
    CREATE TABLE IF NOT EXISTS userTestScores (
      scoreId TEXT PRIMARY KEY,
      userId TEXT,
      courseId TEXT,
      unitId TEXT,
      score REAL,
      completedAt TEXT,
      FOREIGN KEY(userId) REFERENCES users(userId),
      FOREIGN KEY(courseId) REFERENCES courses(courseId)
    );
  `,
];

// Database initialization function
export async function initializeDatabase(): Promise<SQLite.SQLiteDatabase> {
  try {
    // Open or create the database
    const db = await SQLite.openDatabase({
      name: DATABASE_NAME,
      version: DATABASE_VERSION,
      displayName: DATABASE_DISPLAY_NAME,
      size: DATABASE_SIZE,
    });

    // Create tables
    for (const script of TABLE_CREATION_SCRIPTS) {
      await db.executeSql(script);
    }

    console.log('Database initialized successfully');
    return db;
  } catch (error) {
    console.error('Error initializing database:', error);
    throw new Error(`Failed to initialize database: ${error}`);
  }
}

// Database close function
export async function closeDatabase(db: SQLite.SQLiteDatabase): Promise<void> {
  try {
    await db.close();
    console.log('Database closed successfully');
  } catch (error) {
    console.error('Error closing database:', error);
    throw new Error(`Failed to close database: ${error}`);
  }
}