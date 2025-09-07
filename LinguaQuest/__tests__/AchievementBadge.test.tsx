import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import AchievementBadge from '../src/components/ui/AchievementBadge';

describe('AchievementBadge', () => {
  it('renders correctly when unlocked', () => {
    const { getByText } = render(
      <AchievementBadge 
        title="First Lesson" 
        description="Complete your first lesson" 
        isUnlocked={true} 
      />
    );
    
    // Check if title and description are displayed
    expect(getByText('First Lesson')).toBeTruthy();
    expect(getByText('Complete your first lesson')).toBeTruthy();
  });

  it('renders correctly when locked', () => {
    const { getByText } = render(
      <AchievementBadge 
        title="7-Day Streak" 
        description="Maintain a 7-day learning streak" 
        isUnlocked={false} 
      />
    );
    
    // Check if title and description are displayed
    expect(getByText('7-Day Streak')).toBeTruthy();
    expect(getByText('Maintain a 7-day learning streak')).toBeTruthy();
  });

  it('calls onPress when unlocked badge is pressed', () => {
    const onPressMock = jest.fn();
    const { getByTestId } = render(
      <AchievementBadge 
        title="Test Badge" 
        description="Test description" 
        isUnlocked={true} 
        onPress={onPressMock}
      />
    );
    
    // Simulate press event
    fireEvent.press(getByTestId('achievement-badge'));
    
    // Check if onPress was called
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when locked badge is pressed', () => {
    const onPressMock = jest.fn();
    const { getByTestId } = render(
      <AchievementBadge 
        title="Locked Badge" 
        description="Locked description" 
        isUnlocked={false} 
        onPress={onPressMock}
      />
    );
    
    // Simulate press event
    fireEvent.press(getByTestId('achievement-badge'));
    
    // Check if onPress was not called
    expect(onPressMock).toHaveBeenCalledTimes(0);
  });

  it('applies different styles based on size prop', () => {
    // Test small size
    const { getByTestId: getByTestIdSmall } = render(
      <AchievementBadge 
        title="Small Badge" 
        description="Small description" 
        isUnlocked={true} 
        size="small" 
      />
    );
    
    // Test medium size (default)
    const { getByTestId: getByTestIdMedium } = render(
      <AchievementBadge 
        title="Medium Badge" 
        description="Medium description" 
        isUnlocked={true} 
        size="medium" 
      />
    );
    
    // Test large size
    const { getByTestId: getByTestIdLarge } = render(
      <AchievementBadge 
        title="Large Badge" 
        description="Large description" 
        isUnlocked={true} 
        size="large" 
      />
    );
    
    // All should render without errors
    expect(getByTestIdSmall('achievement-badge')).toBeTruthy();
    expect(getByTestIdMedium('achievement-badge')).toBeTruthy();
    expect(getByTestIdLarge('achievement-badge')).toBeTruthy();
  });
});