// Zostel Brand Animals - 4 Illustrations
// Brand Manual Page 33

export { Elephant } from './Elephant';
export { Camel } from './Camel';
export { Birds } from './Birds';
export { Owl } from './Owl';

// Animal registry for dynamic usage
export const animalIllustrations = {
  Elephant: 'Elephant',
  Camel: 'Camel',
  Birds: 'Birds',
  Owl: 'Owl',
} as const;

export type AnimalName = keyof typeof animalIllustrations;
