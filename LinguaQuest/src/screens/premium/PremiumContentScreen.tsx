import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

interface PremiumContentScreenProps {
  navigation: any;
}

const PremiumContentScreen: React.FC<PremiumContentScreenProps> = ({ navigation }) => {
  const premiumFeatures = [
    {
      id: 'offline',
      title: 'Offline Mode',
      description: 'Download lessons and practice without an internet connection',
      icon: '📱',
      locked: false,
    },
    {
      id: 'personalized',
      title: 'Personalized Coaching',
      description: 'AI-powered personalized learning paths based on your progress',
      icon: '🤖',
      locked: true,
    },
    {
      id: 'advanced',
      title: 'Advanced Exercises',
      description: 'Specialized exercises for business English, academic writing, and more',
      icon: '💼',
      locked: true,
    },
    {
      id: 'pronunciation',
      title: 'Pronunciation Assessment',
      description: 'Get feedback on your pronunciation with speech recognition',
      icon: '🎤',
      locked: true,
    },
    {
      id: 'stories',
      title: 'Interactive Stories',
      description: 'Engaging stories with comprehension questions and vocabulary',
      icon: '📖',
      locked: true,
    },
    {
      id: 'culture',
      title: 'Cultural Insights',
      description: 'Learn about English-speaking cultures and customs',
      icon: '🌍',
      locked: true,
    },
  ];

  const handleFeaturePress = (feature: any) => {
    if (feature.locked) {
      Alert.alert(
        'Premium Feature',
        `Unlock ${feature.title} with LinguaQuest Premium`,
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Upgrade', 
            onPress: () => navigation.navigate('SubscriptionPlans') 
          }
        ]
      );
      return;
    }
    
    Alert.alert('Feature', `Accessing ${feature.title}`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Premium Features</Text>
        <Text style={styles.subtitle}>Enhance your learning experience</Text>
      </View>

      {/* Premium badge */}
      <View style={styles.premiumBadge}>
        <Text style={styles.premiumText}>PREMIUM</Text>
      </View>

      {/* Features grid */}
      <View style={styles.featuresContainer}>
        {premiumFeatures.map((feature) => (
          <TouchableOpacity
            key={feature.id}
            style={[
              styles.featureCard,
              feature.locked && styles.lockedFeature
            ]}
            onPress={() => handleFeaturePress(feature)}
            disabled={feature.locked}
          >
            <Text style={styles.featureIcon}>{feature.icon}</Text>
            <Text style={styles.featureTitle}>{feature.title}</Text>
            <Text style={styles.featureDescription}>{feature.description}</Text>
            {feature.locked && (
              <View style={styles.lockOverlay}>
                <Text style={styles.lockIcon}>🔒</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Upgrade CTA */}
      <View style={styles.upgradeContainer}>
        <Text style={styles.upgradeTitle}>Unlock All Premium Features</Text>
        <Text style={styles.upgradeDescription}>
          Get unlimited access to all premium content, offline mode, personalized coaching, 
          and much more with LinguaQuest Premium.
        </Text>
        <TouchableOpacity 
          style={styles.upgradeButton} 
          onPress={() => navigation.navigate('SubscriptionPlans')}
        >
          <Text style={styles.upgradeButtonText}>Upgrade to Premium</Text>
        </TouchableOpacity>
      </View>

      {/* Trial offer */}
      <View style={styles.trialContainer}>
        <Text style={styles.trialTitle}>Try Premium Free for 7 Days</Text>
        <Text style={styles.trialDescription}>
          Experience all premium features risk-free. Cancel anytime.
        </Text>
        <TouchableOpacity 
          style={styles.trialButton} 
          onPress={() => navigation.navigate('SubscriptionPlans')}
        >
          <Text style={styles.trialButtonText}>Start Free Trial</Text>
        </TouchableOpacity>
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
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  premiumBadge: {
    backgroundColor: '#FFC107',
    padding: 10,
    borderRadius: 20,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  premiumText: {
    color: '#333',
    fontSize: 14,
    fontWeight: 'bold',
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 20,
  },
  featureCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '48%',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  lockedFeature: {
    opacity: 0.7,
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 15,
    textAlign: 'center',
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockIcon: {
    fontSize: 32,
    color: 'white',
  },
  upgradeContainer: {
    backgroundColor: '#4e65f0',
    margin: 20,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  upgradeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    textAlign: 'center',
  },
  upgradeDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  upgradeButton: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    width: '100%',
    alignItems: 'center',
  },
  upgradeButtonText: {
    color: '#4e65f0',
    fontSize: 16,
    fontWeight: 'bold',
  },
  trialContainer: {
    backgroundColor: '#FFF3E0',
    margin: 20,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  trialTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  trialDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  trialButton: {
    backgroundColor: '#FF9800',
    borderRadius: 8,
    padding: 15,
    width: '100%',
    alignItems: 'center',
  },
  trialButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PremiumContentScreen;