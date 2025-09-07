import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

interface SubscriptionPlansScreenProps {
  navigation: any;
}

const SubscriptionPlansScreen: React.FC<SubscriptionPlansScreenProps> = ({ navigation }) => {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Basic lessons',
        'Limited vocabulary',
        'Community access',
        'Basic progress tracking',
      ],
      limitedFeatures: [
        'No offline mode',
        'Limited grammar topics',
        'No personalized coaching',
      ],
      cta: 'Current Plan',
      isCurrent: true,
    },
    {
      id: 'premium-monthly',
      name: 'Premium',
      price: '$9.99',
      period: 'per month',
      features: [
        'All lessons',
        'Unlimited vocabulary',
        'Offline mode',
        'Advanced grammar topics',
        'Personalized coaching',
        'Ad-free experience',
        'Priority support',
      ],
      cta: 'Get Premium',
      isCurrent: false,
      popular: true,
    },
    {
      id: 'premium-yearly',
      name: 'Premium Annual',
      price: '$79.99',
      period: 'per year',
      features: [
        'All premium features',
        '2 months free',
        'Save 33% vs monthly',
        'All lessons',
        'Unlimited vocabulary',
        'Offline mode',
        'Advanced grammar topics',
        'Personalized coaching',
        'Ad-free experience',
        'Priority support',
      ],
      cta: 'Get Premium',
      isCurrent: false,
    },
  ];

  const handleSelectPlan = (planId: string) => {
    if (planId === 'free') {
      Alert.alert('Current Plan', 'You are already on the free plan');
      return;
    }
    
    Alert.alert(
      'Subscribe',
      'This would take you to the payment screen',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Continue', 
          onPress: () => {
            Alert.alert('Success', 'Subscription purchased successfully!');
            navigation.goBack();
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Plan</Text>
        <Text style={styles.subtitle}>Unlock all features with LinguaQuest Premium</Text>
      </View>

      {/* Plans */}
      <View style={styles.plansContainer}>
        {plans.map((plan) => (
          <View 
            key={plan.id} 
            style={[
              styles.planCard, 
              plan.popular && styles.popularPlan,
              plan.isCurrent && styles.currentPlan
            ]}
          >
            {plan.popular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularText}>MOST POPULAR</Text>
              </View>
            )}
            
            <Text style={styles.planName}>{plan.name}</Text>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{plan.price}</Text>
              <Text style={styles.period}>{plan.period}</Text>
            </View>
            
            <View style={styles.featuresContainer}>
              {plan.features.map((feature, index) => (
                <View key={index} style={styles.featureRow}>
                  <Text style={styles.checkmark}>✓</Text>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
              
              {plan.limitedFeatures && plan.limitedFeatures.map((feature, index) => (
                <View key={index} style={styles.featureRow}>
                  <Text style={styles.cross}>✗</Text>
                  <Text style={styles.limitedFeatureText}>{feature}</Text>
                </View>
              ))}
            </View>
            
            <TouchableOpacity
              style={[
                styles.ctaButton,
                plan.isCurrent && styles.currentPlanButton,
                plan.popular && styles.popularButton
              ]}
              onPress={() => handleSelectPlan(plan.id)}
              disabled={plan.isCurrent}
            >
              <Text style={[
                styles.ctaText,
                plan.isCurrent && styles.currentPlanText
              ]}>
                {plan.cta}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Money back guarantee */}
      <View style={styles.guaranteeContainer}>
        <Text style={styles.guaranteeText}>✓ 30-Day Money Back Guarantee</Text>
        <Text style={styles.guaranteeSubtext}>
          Not satisfied? Get a full refund within 30 days
        </Text>
      </View>

      {/* FAQ */}
      <View style={styles.faqContainer}>
        <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
        
        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>Can I cancel anytime?</Text>
          <Text style={styles.faqAnswer}>
            Yes, you can cancel your subscription at any time. You'll continue to have access 
            to premium features until the end of your billing period.
          </Text>
        </View>
        
        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>What payment methods do you accept?</Text>
          <Text style={styles.faqAnswer}>
            We accept all major credit cards and PayPal. Apple users can subscribe through 
            the App Store, and Android users through Google Play.
          </Text>
        </View>
        
        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>Do you offer student discounts?</Text>
          <Text style={styles.faqAnswer}>
            Yes, we offer a 30% discount for students with a valid student ID. 
            Contact support with your student ID to receive the discount.
          </Text>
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
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  plansContainer: {
    padding: 20,
  },
  planCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  popularPlan: {
    borderColor: '#FFC107',
    borderWidth: 2,
  },
  currentPlan: {
    opacity: 0.8,
  },
  popularBadge: {
    backgroundColor: '#FFC107',
    padding: 5,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  popularText: {
    color: '#333',
    fontSize: 12,
    fontWeight: 'bold',
  },
  planName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  priceContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  price: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4e65f0',
  },
  period: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  featuresContainer: {
    marginBottom: 20,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  checkmark: {
    color: '#4CAF50',
    fontSize: 18,
    marginRight: 10,
    fontWeight: 'bold',
  },
  cross: {
    color: '#F44336',
    fontSize: 18,
    marginRight: 10,
    fontWeight: 'bold',
  },
  featureText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  limitedFeatureText: {
    fontSize: 16,
    color: '#999',
    flex: 1,
  },
  ctaButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
  },
  popularButton: {
    backgroundColor: '#FFC107',
  },
  currentPlanButton: {
    backgroundColor: '#f0f0f0',
  },
  ctaText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  currentPlanText: {
    color: '#666',
  },
  guaranteeContainer: {
    backgroundColor: '#e8f5e9',
    borderRadius: 12,
    padding: 20,
    margin: 20,
    alignItems: 'center',
  },
  guaranteeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 5,
  },
  guaranteeSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  faqContainer: {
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
  faqTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  faqItem: {
    marginBottom: 20,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default SubscriptionPlansScreen;