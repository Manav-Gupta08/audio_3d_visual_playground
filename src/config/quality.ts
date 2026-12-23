export const QUALITY_IDS = ['low', 'medium', 'high'] as const;

export type QualityId = (typeof QUALITY_IDS)[number];

export interface QualityTier {
  name: string;
  /** Upper bound for the device pixel ratio. */
  maxDpr: number;
  /** Share of each particle system's full population. */
  particles: number;
  multisampling: number;
  bloomLevels: number;
  /** Ray-march steps through the nebula. */
  cloudSteps: number;
}

export const QUALITY: Record<QualityId, QualityTier> = {
  low: {
    name: 'Low',
    maxDpr: 1,
    particles: 0.4,
    multisampling: 0,
    bloomLevels: 5,
    cloudSteps: 14,
  },
  medium: {
    name: 'Medium',
    maxDpr: 1.5,
    particles: 0.75,
    multisampling: 2,
    bloomLevels: 7,
    cloudSteps: 24,
  },
  high: {
    name: 'High',
    maxDpr: 2,
    particles: 1,
    multisampling: 4,
    bloomLevels: 8,
    cloudSteps: 40,
  },
};
