import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

interface AchievementsScreenProps {
  navigation: any;
}

const AchievementsScreen: React.FC<AchievementsScreenProps> = ({ navigation }) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  // Mock achievements data
  const achievements = [
    {
      id: '1',
      title: 'First Lesson',
      description: 'Complete your first lesson',
      icon: '🎓',
      unlocked: true,
      dateUnlocked: '2023-05-15',
      xp: 50,
    },
    {
      id: '2',
      title: '7-Day Streak',
      description: 'Practice for 7 days in a row',
      icon: '🔥',
      unlocked: true,
      dateUnlocked: '2023-05-20',
      xp: 100,
    },
    {
      id: '3',
      title: 'Vocabulary Master',
      description: 'Learn 100 words',
      icon: '📚',
      unlocked: false,
      xp: 200,
    },
    {
      id: '4',
      title: 'Grammar Guru',
      description: 'Complete 10 grammar lessons',
      icon: '✍️',
      unlocked: false,
      xp: 150,
    },
    {
      id: '5',
      title: 'Early Bird',
      description: 'Practice before 8 AM',
      icon: '🌅',
      unlocked: true,
      dateUnlocked: '2023-05-18',
      xp: 75,
    },
    {
      id: '6',
      title: 'Night Owl',
      description: 'Practice after 10 PM',
      icon: '🦉',
      unlocked: false,
      xp: 75,
    },
    {
      id: '7',
      title: 'Perfectionist',
      description: 'Get 100% accuracy on 5 exercises',
      icon: '💯',
      unlocked: false,
      xp: 250,
    },
    {
      id: '8',
      title: 'Social Butterfly',
      description: 'Share progress 3 times',
      icon: '🦋',
      unlocked: false,
      xp: 100,
    },
  ];

  const filterAchievements = () => {
    switch (filter) {
      case 'unlocked':
        return achievements.filter(achievement => achievement.unlocked);
      case 'locked':
        return achievements.filter(achievement => !achievement.unlocked);
      default:
        return achievements;
    }
  };

  const filteredAchievements = filterAchievements();

  const handleShareAchievement = (achievement: any) => {
    if (!achievement.unlocked) {
      Alert.alert('Locked', 'Unlock this achievement first!');
      return;
    }
    
    Alert.alert(
      'Share Achievement',
      `Share your "${achievement.title}" achievement with friends?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Share', onPress: () => Alert.alert('Shared!', 'Achievement shared successfully') }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Achievements</Text>
        <Text style={styles.subtitle}>Celebrate your learning milestones</Text>
      </View>

      {/* Stats summary */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{achievements.filter(a => a.unlocked).length}</Text>
          <Text style={styles.statLabel}>Unlocked</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{achievements.filter(a => !a.unlocked).length}</Text>
          <Text style={styles.statLabel}>Locked</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {achievements
              .filter(a => a.unlocked)
              .reduce((sum, achievement) => sum + achievement.xp, 0)}
          </Text>
          <Text style={styles.statLabel}>Total XP</Text>
        </View>
      </View>

      {/* Filter tabs */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterButton, filter === 'all' && styles.activeFilterButton]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.filterText, filter === 'all' && styles.activeFilterText]}>
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, filter === 'unlocked' && styles.activeFilterButton]}
          onPress={() => setFilter('unlocked')}
        >
          <Text style={[styles.filterText, filter === 'unlocked' && styles.activeFilterText]}>
            Unlocked
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, filter === 'locked' && styles.activeFilterButton]}
          onPress={() => setFilter('locked')}
        >
          <Text style={[styles.filterText, filter === 'locked' && styles.activeFilterText]}>
            Locked
          </Text>
        </TouchableOpacity>
      </View>

      {/* Achievements list */}
      <View style={styles.achievementsContainer}>
        {filteredAchievements.map((achievement) => (
          <View
            key={achievement.id}
            style={[
              styles.achievementCard,
              !achievement.unlocked && styles.lockedAchievementCard,
            ]}
          >
            <View style={styles.achievementHeader}>
              <Text style={styles.achievementIcon}>{achievement.icon}</Text>
              <View style={styles.achievementInfo}>
                <Text style={styles.achievementTitle}>{achievement.title}</Text>
                <Text style={styles.achievementDescription}>
                  {achievement.description}
                </Text>
              </View>
              {!achievement.unlocked && (
                <Text style={styles.lockIcon}>🔒</Text>
              )}
            </View>
            
            <View style={styles.achievementFooter}>
              <Text style={styles.xpText}>+{achievement.xp} XP</Text>
              {achievement.unlocked ? (
                <Text style={styles.dateText}>
                  Unlocked: {achievement.dateUnlocked}
                </Text>
              ) : (
                <Text style={styles.lockedText}>Locked</Text>
              )}
            </View>
            
            <TouchableOpacity
              style={styles.shareButton}
              onPress={() => handleShareAchievement(achievement)}
              disabled={!achievement.unlocked}
            >
              <Text style={[
                styles.shareButtonText,
                !achievement.unlocked && styles.shareButtonDisabled
              ]}>
                Share
              </Text>
            </TouchableOpacity>
          </View>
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
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    width: '30%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4e65f0',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  activeFilterButton: {
    borderBottomWidth: 2,
    borderBottomColor: '#4e65f0',
  },
  filterText: {
    color: '#666',
    fontSize: 14,
  },
  activeFilterText: {
    color: '#4e65f0',
    fontWeight: '600',
  },
  achievementsContainer: {
    padding: 20,
  },
  achievementCard: {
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
  lockedAchievementCard: {
    opacity: 0.7,
  },
  achievementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  achievementIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  achievementDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 3,
  },
  lockIcon: {
    fontSize: 20,
  },
  achievementFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  xpText: {
    fontSize: 14,
    color: '#FF9800',
    fontWeight: '600',
  },
  dateText: {
    fontSize: 12,
    color: '#4CAF50',
  },
  lockedText: {
    fontSize: 12,
    color: '#999',
  },
  shareButton: {
    alignSelf: 'flex-start',
  },
  shareButtonText: {
    color: '#4e65f0',
    fontSize: 14,
    fontWeight: '600',
  },
  shareButtonDisabled: {
    color: '#ccc',
  },
});

export default AchievementsScreen;