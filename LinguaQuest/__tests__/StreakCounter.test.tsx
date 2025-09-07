import React from 'react';
import { render } from '@testing-library/react-native';
import StreakCounter from '../src/components/ui/StreakCounter';

describe('StreakCounter', () => {
  it('renders correctly with default props', () => {
    const { getByText } = render(<StreakCounter streakCount={5} />);
    
    // Check if the streak count is displayed
    expect(getByText('5')).toBeTruthy();
  });

  it('displays the correct streak count', () => {
    const streakCount = 12;
    const { getByText } = render(<StreakCounter streakCount={streakCount} />);
    
    // Check if the correct streak count is displayed
    expect(getByText(streakCount.toString())).toBeTruthy();
  });

  it('applies different styles based on size prop', () => {
    // Test small size
    const { getByTestId: getByTestIdSmall } = render(
      <StreakCounter streakCount={5} size="small" />
    );
    
    // Test medium size (default)
    const { getByTestId: getByTestIdMedium } = render(
      <StreakCounter streakCount={5} size="medium" />
    );
    
    // Test large size
    const { getByTestId: getByTestIdLarge } = render(
      <StreakCounter streakCount={5} size="large" />
    );
    
    // All should render without errors
    expect(getByTestIdSmall('streak-counter')).toBeTruthy();
    expect(getByTestIdMedium('streak-counter')).toBeTruthy();
    expect(getByTestIdLarge('streak-counter')).toBeTruthy();
  });

  it('handles zero streak count', () => {
    const { getByText } = render(<StreakCounter streakCount={0} />);
    
    // Check if zero is displayed correctly
    expect(getByText('0')).toBeTruthy();
  });

  it('handles large streak count', () => {
    const largeStreak = 999;
    const { getByText } = render(<StreakCounter streakCount={largeStreak} />);
    
    // Check if large numbers are displayed correctly
    expect(getByText(largeStreak.toString())).toBeTruthy();
  });
});