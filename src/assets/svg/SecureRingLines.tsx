import React from 'react';
import Svg, { Circle } from 'react-native-svg';
import { Animated } from 'react-native';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export const SecureRingLines = ({ progressAnim, stroke }: { progressAnim: Animated.Value; stroke: string }) => {
  const radius = 82;
  const circumference = 2 * Math.PI * radius;

  const strokeDashoffset = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  return (
    <Svg width={185} height={185} viewBox="0 0 185 185" fill="none">
      <AnimatedCircle
        cx={92.5}
        cy={92.5}
        r={radius}
        stroke={stroke}
        strokeWidth={6}
        // strokeDasharray={`${circumference}`}
        strokeDashoffset={strokeDashoffset as unknown as number}
        fill="none"
        transform="rotate(-90 92.5 92.5)"
         strokeDasharray="3 3"
  
      />
    </Svg>
  );
};
