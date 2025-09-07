import React from 'react';
import { render } from '@testing-library/react-native';
import ProgressBar from '../src/components/ui/ProgressBar';

describe('ProgressBar', () => {
  it('renders correctly with default props', () => {
    const { getByTestId } = render(<ProgressBar progress={50} />);
    
    // Check if the progress bar is rendered
    expect(getByTestId('progress-bar')).toBeTruthy();
  });

  it('displays the correct percentage when showPercentage is true', () => {
    const { getByText } = render(
      <ProgressBar progress={75} showPercentage={true} />
    );
    
    // Check if the percentage text is displayed
    expect(getByText('75%')).toBeTruthy();
  });

  it('applies the correct width based on progress value', () => {
    const { getByTestId } = render(<ProgressBar progress={30} />);
    
    // Check if the fill width is set correctly (30% of the track)
    const fill = getByTestId('progress-fill');
    expect(fill.props.style.width).toBe('30%');
  });

  it('clamps progress value between 0 and 100', () => {
    const { getByTestId } = render(<ProgressBar progress={150} />);
    
    // Check that values above 100 are clamped to 100%
    const fill = getByTestId('progress-fill');
    expect(fill.props.style.width).toBe('100%');
    
    // Test negative values are clamped to 0%
    const { getByTestId: getByTestId2 } = render(<ProgressBar progress={-20} />);
    const fill2 = getByTestId2('progress-fill');
    expect(fill2.props.style.width).toBe('0%');
  });

  it('applies custom color when provided', () => {
    const customColor = '#FF0000';
    const { getByTestId } = render(
      <ProgressBar progress={50} color={customColor} />
    );
    
    // Check if the custom color is applied
    const fill = getByTestId('progress-fill');
    expect(fill.props.style.backgroundColor).toBe(customColor);
  });
});