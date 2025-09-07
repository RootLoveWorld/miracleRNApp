import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface NavigationMenuProps {
  navigation: any;
  activeTab: string;
}

const NavigationMenu: React.FC<NavigationMenuProps> = ({ navigation, activeTab }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'courses', label: 'Courses', icon: '📚' },
    { id: 'vocabulary', label: 'Vocabulary', icon: '📖' },
    { id: 'grammar', label: 'Grammar', icon: '✍️' },
    { id: 'progress', label: 'Progress', icon: '📊' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  const handleNavigation = (screen: string) => {
    switch (screen) {
      case 'home':
        navigation.navigate('HomeTab');
        break;
      case 'courses':
        navigation.navigate('CoursesTab');
        break;
      case 'vocabulary':
        navigation.navigate('VocabularyTab');
        break;
      case 'grammar':
        navigation.navigate('GrammarTab');
        break;
      case 'progress':
        navigation.navigate('ProgressTab');
        break;
      case 'profile':
        navigation.navigate('ProfileTab');
        break;
      default:
        console.log(`Unknown screen: ${screen}`);
    }
  };

  return (
    <View style={styles.container}>
      {menuItems.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={[
            styles.menuItem,
            activeTab === item.id && styles.activeMenuItem,
          ]}
          onPress={() => handleNavigation(item.id)}
        >
          <Text style={styles.menuIcon}>{item.icon}</Text>
          <Text
            style={[
              styles.menuLabel,
              activeTab === item.id && styles.activeMenuLabel,
            ]}
          >
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  menuItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 5,
  },
  activeMenuItem: {
    borderTopWidth: 2,
    borderTopColor: '#4e65f0',
  },
  menuIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  menuLabel: {
    fontSize: 12,
    color: '#666',
  },
  activeMenuLabel: {
    color: '#4e65f0',
    fontWeight: '600',
  },
});

export default NavigationMenu;