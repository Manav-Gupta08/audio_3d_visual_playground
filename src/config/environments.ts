export const ENVIRONMENT_IDS = ['void', 'nebula', 'abyss', 'fracture', 'horizon'] as const;

export type EnvironmentId = (typeof ENVIRONMENT_IDS)[number];

export interface EnvironmentDefinition {
  id: EnvironmentId;
  name: string;
  description: string;
}

export const ENVIRONMENTS: Record<EnvironmentId, EnvironmentDefinition> = {
  void: {
    id: 'void',
    name: 'The Void',
    description: 'A sculpture suspended in infinite dark. Bass bends it.',
  },
  nebula: {
    id: 'nebula',
    name: 'Nebula',
    description: 'Clouds of dust around a luminous core. Low notes light it from within.',
  },
  abyss: {
    id: 'abyss',
    name: 'Abyss',
    description: 'Slow organisms beneath the surface light. The water swells with the lows.',
  },
  fracture: {
    id: 'fracture',
    name: 'Fracture',
    description: 'Glass held mid-shatter. Every beat pushes it apart.',
  },
  horizon: {
    id: 'horizon',
    name: 'Horizon',
    description: 'A mirror that never ends. The ridgeline is the spectrum.',
  },
};
