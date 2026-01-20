import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { Animated } from 'react-native';

const AnimatedPath = Animated.createAnimatedComponent(Path);

export const SecureRingBackground = ({ animatedFill }: { animatedFill: any }) => (
  <Svg width={185} height={185} viewBox="0 0 185 185" fill="none">
    <AnimatedPath
      d="M185 92.5C185 143.586 143.586 185 92.5 185C41.4137 185 0 143.586 0 92.5C0 41.4137 41.4137 0 92.5 0C143.586 0 185 41.4137 185 92.5ZM23.9713 92.5C23.9713 130.347 54.6527 161.029 92.5 161.029C130.347 161.029 161.029 130.347 161.029 92.5C161.029 54.6527 130.347 23.9713 92.5 23.9713C54.6527 23.9713 23.9713 54.6527 23.9713 92.5Z"
      fill={animatedFill}
    />
  </Svg>
);
