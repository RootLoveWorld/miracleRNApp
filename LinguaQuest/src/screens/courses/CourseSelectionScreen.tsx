import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { CourseProgress } from '../../storage/models';
import { DataAccessLayer } from '../../storage/DataAccessLayer';

interface CourseSelectionScreenProps {
  navigation: any;
}

const CourseSelectionScreen: React.FC<CourseSelectionScreenProps> = ({ navigation }) => {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      // In a real app, this would come from an API
      // For now, we'll use mock data
      const mockCourses = [
        {
          id: 'basics-1',
          title: 'Basics 1',
          description: 'Greetings, introductions, and basic phrases',
          level: 'A1',
          lessons: 10,
          completed: 3,
          icon: '👋',
        },
        {
          id: 'basics-2',
          title: 'Basics 2',
          description: 'Everyday activities and simple conversations',
          level: 'A1',
          lessons: 12,
          completed: 0,
          icon: '🏠',
          locked: true,
        },
        {
          id: 'food-drink',
          title: 'Food & Drink',
          description: 'Ordering food, talking about meals',
          level: 'A2',
          lessons: 8,
          completed: 0,
          icon: '🍕',
          locked: true,
        },
        {
          id: 'travel',
          title: 'Travel',
          description: 'Directions, transportation, and travel vocabulary',
          level: 'A2',
          lessons: 10,
          completed: 0,
          icon: '✈️',
          locked: true,
        },
        {
          id: 'shopping',
          title: 'Shopping',
          description: 'Buying items, prices, and shopping vocabulary',
          level: 'A2',
          lessons: 8,
          completed: 0,
          icon: '🛍️',
          locked: true,
        },
      ];

      setCourses(mockCourses);
    } catch (error) {
      Alert.alert('Error', 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const handleCoursePress = (course: any) => {
    if (course.locked) {
      Alert.alert('Course Locked', 'Complete previous courses to unlock this one');
      return;
    }
    
    navigation.navigate('Lesson', { courseId: course.id });
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading courses...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Courses</Text>
      <Text style={styles.subheader}>Select a course to begin learning</Text>

      <View style={styles.coursesContainer}>
        {courses.map((course) => (
          <TouchableOpacity
            key={course.id}
            style={[
              styles.courseCard,
              course.locked && styles.lockedCourseCard,
            ]}
            onPress={() => handleCoursePress(course)}
            disabled={course.locked}
          >
            <View style={styles.courseHeader}>
              <Text style={styles.courseIcon}>{course.icon}</Text>
              <View style={styles.courseInfo}>
                <Text style={styles.courseTitle}>{course.title}</Text>
                <Text style={styles.courseLevel}>{course.level}</Text>
              </View>
              {course.locked && (
                <Text style={styles.lockIcon}>🔒</Text>
              )}
            </View>
            
            <Text style={styles.courseDescription}>{course.description}</Text>
            
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${(course.completed / course.lessons) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.progressText}>
                {course.completed}/{course.lessons} lessons
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    padding: 20,
    paddingBottom: 5,
    color: '#333',
  },
  subheader: {
    fontSize: 16,
    paddingHorizontal: 20,
    paddingBottom: 20,
    color: '#666',
  },
  coursesContainer: {
    padding: 20,
  },
  courseCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lockedCourseCard: {
    opacity: 0.7,
  },
  courseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  courseIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  courseInfo: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  courseLevel: {
    fontSize: 14,
    color: '#4e65f0',
    fontWeight: '600',
  },
  lockIcon: {
    fontSize: 20,
  },
  courseDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    marginRight: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4e65f0',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    minWidth: 60,
  },
});

export default CourseSelectionScreen;