import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';

export const AnimationProvider = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user">
    {children}
  </MotionConfig>
);
