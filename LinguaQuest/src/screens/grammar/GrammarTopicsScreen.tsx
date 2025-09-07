import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

interface GrammarTopicsScreenProps {
  navigation: any;
}

const GrammarTopicsScreen: React.FC<GrammarTopicsScreenProps> = ({ navigation }) => {
  const [topics, setTopics] = useState([
    {
      id: '1',
      title: 'Present Simple',
      level: 'A1',
      description: 'Basic present tense for habits and facts',
      lessons: 5,
      completed: 3,
      icon: '⏰',
      locked: false,
    },
    {
      id: '2',
      title: 'Past Simple',
      level: 'A2',
      description: 'Past tense for completed actions',
      lessons: 6,
      completed: 0,
      icon: '⏪',
      locked: true,
    },
    {
      id: '3',
      title: 'Future Simple',
      level: 'A2',
      description: 'Expressing future actions',
      lessons: 4,
      completed: 0,
      icon: '⏩',
      locked: true,
    },
    {
      id: '4',
      title: 'Present Continuous',
      level: 'A2',
      description: 'Actions happening now',
      lessons: 5,
      completed: 0,
      icon: '🔄',
      locked: true,
    },
    {
      id: '5',
      title: 'Past Continuous',
      level: 'B1',
      description: 'Ongoing actions in the past',
      lessons: 4,
      completed: 0,
      icon: '⏪🔄',
      locked: true,
    },
    {
      id: '6',
      title: 'Future Continuous',
      level: 'B1',
      description: 'Actions in progress in the future',
      lessons: 3,
      completed: 0,
      icon: '⏩🔄',
      locked: true,
    },
  ]);

  const handleTopicPress = (topic: any) => {
    if (topic.locked) {
      Alert.alert('Topic Locked', 'Complete previous topics to unlock this one');
      return;
    }
    
    navigation.navigate('GrammarLesson', { topicId: topic.id });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Grammar Topics</Text>
      <Text style={styles.subheader}>Master English grammar step by step</Text>

      <View style={styles.topicsContainer}>
        {topics.map((topic) => (
          <TouchableOpacity
            key={topic.id}
            style={[
              styles.topicCard,
              topic.locked && styles.lockedTopicCard,
            ]}
            onPress={() => handleTopicPress(topic)}
            disabled={topic.locked}
          >
            <View style={styles.topicHeader}>
              <Text style={styles.topicIcon}>{topic.icon}</Text>
              <View style={styles.topicInfo}>
                <Text style={styles.topicTitle}>{topic.title}</Text>
                <Text style={styles.topicLevel}>{topic.level}</Text>
              </View>
              {topic.locked && (
                <Text style={styles.lockIcon}>🔒</Text>
              )}
            </View>
            
            <Text style={styles.topicDescription}>{topic.description}</Text>
            
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${(topic.completed / topic.lessons) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.progressText}>
                {topic.completed}/{topic.lessons} lessons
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
  topicsContainer: {
    padding: 20,
  },
  topicCard: {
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
  lockedTopicCard: {
    opacity: 0.7,
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  topicIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  topicInfo: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  topicLevel: {
    fontSize: 14,
    color: '#4e65f0',
    fontWeight: '600',
  },
  lockIcon: {
    fontSize: 20,
  },
  topicDescription: {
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

export default GrammarTopicsScreen;