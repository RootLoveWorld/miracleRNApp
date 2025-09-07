import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

interface DetailedStatisticsScreenProps {
  navigation: any;
}

const DetailedStatisticsScreen: React.FC<DetailedStatisticsScreenProps> = ({ navigation }) => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Mock data for detailed statistics
  const vocabularyStats = {
    wordsLearned: 124,
    wordsReviewed: 89,
    accuracy: 85,
    streak: 7,
  };

  const grammarStats = {
    topicsCompleted: 3,
    exercisesCompleted: 42,
    accuracy: 78,
  };

  const weeklyData = [
    { day: 'Mon', vocabulary: 15, grammar: 8 },
    { day: 'Tue', vocabulary: 20, grammar: 12 },
    { day: 'Wed', vocabulary: 10, grammar: 5 },
    { day: 'Thu', vocabulary: 25, grammar: 15 },
    { day: 'Fri', vocabulary: 15, grammar: 10 },
    { day: 'Sat', vocabulary: 30, grammar: 20 },
    { day: 'Sun', vocabulary: 20, grammar: 12 },
  ];

  const weakAreas = [
    { area: 'Irregular Verbs', score: 65 },
    { area: 'Prepositions', score: 70 },
    { area: 'Phrasal Verbs', score: 55 },
    { area: 'Conditionals', score: 60 },
  ];

  const renderTimeRangeButtons = () => (
    <View style={styles.timeRangeContainer}>
      <TouchableOpacity
        style={[
          styles.timeRangeButton,
          timeRange === 'week' && styles.activeTimeRangeButton,
        ]}
        onPress={() => setTimeRange('week')}
      >
        <Text
          style={[
            styles.timeRangeText,
            timeRange === 'week' && styles.activeTimeRangeText,
          ]}
        >
          Week
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.timeRangeButton,
          timeRange === 'month' && styles.activeTimeRangeButton,
        ]}
        onPress={() => setTimeRange('month')}
      >
        <Text
          style={[
            styles.timeRangeText,
            timeRange === 'month' && styles.activeTimeRangeText,
          ]}
        >
          Month
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.timeRangeButton,
          timeRange === 'year' && styles.activeTimeRangeButton,
        ]}
        onPress={() => setTimeRange('year')}
      >
        <Text
          style={[
            styles.timeRangeText,
            timeRange === 'year' && styles.activeTimeRangeText,
          ]}
        >
          Year
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Detailed Statistics</Text>
        <Text style={styles.subtitle}>Deep dive into your learning performance</Text>
      </View>

      {/* Time range selector */}
      {renderTimeRangeButtons()}

      {/* Vocabulary stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Vocabulary</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{vocabularyStats.wordsLearned}</Text>
            <Text style={styles.statLabel}>Words Learned</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{vocabularyStats.wordsReviewed}</Text>
            <Text style={styles.statLabel}>Words Reviewed</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{vocabularyStats.accuracy}%</Text>
            <Text style={styles.statLabel}>Accuracy</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{vocabularyStats.streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
        </View>
      </View>

      {/* Grammar stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Grammar</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{grammarStats.topicsCompleted}</Text>
            <Text style={styles.statLabel}>Topics Completed</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{grammarStats.exercisesCompleted}</Text>
            <Text style={styles.statLabel}>Exercises Done</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{grammarStats.accuracy}%</Text>
            <Text style={styles.statLabel}>Accuracy</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>--</Text>
            <Text style={styles.statLabel}>Avg. Time</Text>
          </View>
        </View>
      </View>

      {/* Weekly activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Daily Activity</Text>
        <View style={styles.chartContainer}>
          {weeklyData.map((day, index) => (
            <View key={index} style={styles.chartColumn}>
              <Text style={styles.chartValue}>{day.vocabulary + day.grammar}</Text>
              <View style={styles.chartBarsContainer}>
                <View 
                  style={[
                    styles.chartBar, 
                    styles.vocabularyBar,
                    { height: `${(day.vocabulary / 30) * 100}%` }
                  ]} 
                />
                <View 
                  style={[
                    styles.chartBar, 
                    styles.grammarBar,
                    { height: `${(day.grammar / 30) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.chartLabel}>{day.day}</Text>
            </View>
          ))}
        </View>
        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, styles.vocabularyBar]} />
            <Text style={styles.legendText}>Vocabulary</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, styles.grammarBar]} />
            <Text style={styles.legendText}>Grammar</Text>
          </View>
        </View>
      </View>

      {/* Weak areas */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Areas to Improve</Text>
        {weakAreas.map((area, index) => (
          <View key={index} style={styles.weakAreaRow}>
            <Text style={styles.weakAreaName}>{area.area}</Text>
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${area.score}%` }
                  ]} 
                />
              </View>
              <Text style={styles.progressText}>{area.score}%</Text>
            </View>
          </View>
        ))}
        <TouchableOpacity style={styles.improveButton}>
          <Text style={styles.improveButtonText}>Focus on These Areas</Text>
        </TouchableOpacity>
      </View>

      {/* Comparison with goals */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Goal Comparison</Text>
        <View style={styles.goalContainer}>
          <View style={styles.goalRow}>
            <Text style={styles.goalLabel}>Daily Goal</Text>
            <Text style={styles.goalValue}>15 min</Text>
          </View>
          <View style={styles.goalRow}>
            <Text style={styles.goalLabel}>Average Daily</Text>
            <Text style={styles.goalValue}>18 min</Text>
          </View>
          <View style={styles.goalRow}>
            <Text style={styles.goalLabel}>Goal Completion</Text>
            <Text style={[styles.goalValue, styles.goalPositive]}>120%</Text>
          </View>
        </View>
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
  timeRangeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  timeRangeButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginHorizontal: 5,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  activeTimeRangeButton: {
    backgroundColor: '#4e65f0',
  },
  timeRangeText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
  activeTimeRangeText: {
    color: 'white',
  },
  section: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 15,
    width: '48%',
    marginBottom: 15,
    alignItems: 'center',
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
    textAlign: 'center',
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 150,
    marginBottom: 20,
  },
  chartColumn: {
    alignItems: 'center',
    flex: 1,
  },
  chartValue: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  chartBarsContainer: {
    height: 100,
    justifyContent: 'flex-end',
    width: 30,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  chartBar: {
    width: 12,
    marginRight: 3,
  },
  vocabularyBar: {
    backgroundColor: '#4e65f0',
  },
  grammarBar: {
    backgroundColor: '#8BC34A',
  },
  chartLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  legendColor: {
    width: 12,
    height: 12,
    marginRight: 5,
  },
  legendText: {
    fontSize: 14,
    color: '#666',
  },
  weakAreaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  weakAreaName: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginRight: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF9800',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    minWidth: 35,
  },
  improveButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  improveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  goalContainer: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 15,
  },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  goalLabel: {
    fontSize: 16,
    color: '#333',
  },
  goalValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  goalPositive: {
    color: '#4CAF50',
  },
});

export default DetailedStatisticsScreen;