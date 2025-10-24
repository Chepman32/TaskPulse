/**
 * Animation configurations for TaskPulse
 */

export const animationDurations = {
  instant: 100,
  fast: 200,
  normal: 300,
  slow: 500,
  verySlow: 800,
};

export const springConfigs = {
  gentle: {
    damping: 20,
    stiffness: 120,
    mass: 1,
  },
  bouncy: {
    damping: 15,
    stiffness: 150,
    mass: 1,
  },
  snappy: {
    damping: 25,
    stiffness: 200,
    mass: 0.8,
  },
};

export const easings = {
  easeOut: [0.25, 0.1, 0.25, 1] as const,
  easeIn: [0.42, 0, 1, 1] as const,
  easeInOut: [0.42, 0, 0.58, 1] as const,
};

export default { animationDurations, springConfigs, easings };
