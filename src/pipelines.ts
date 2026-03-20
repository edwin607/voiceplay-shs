export interface Pipeline {
  id: string;
  name: string;
  description: string;
  tagline: string;
  color: string;
}

export const PIPELINES: Pipeline[] = [
  {
    id: 'honest-execution',
    name: 'Honest Execution',
    description: 'Absolute clarity, transparency, and raw truth.',
    tagline: 'We say exactly what the cards are thinking.',
    color: '#ff4d4d' // Neon Red
  },
  {
    id: 'surprise-engineering',
    name: 'Surprise Engineering',
    description: 'Crafting the unexpected, the twist, and the delight.',
    tagline: 'You never saw this coming, and that is the point.',
    color: '#ffff00' // Neon Yellow
  },
  {
    id: 'operational-integrity',
    name: 'Operational Integrity',
    description: 'Precision, reliability, and the backbone of Spite House.',
    tagline: 'The machine runs on spite and perfect logic.',
    color: '#00ffff' // Neon Cyan
  },
  {
    id: 'connection-infrastructure',
    name: 'Connection Infrastructure',
    description: 'The bridges between people, cards, and moments.',
    tagline: 'We build the wires that spark the fire between friends.',
    color: '#ff00ff' // Neon Magenta
  }
];
