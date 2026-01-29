// Zostel Brand Trees - 11 Unique Styles
// Brand Manual Page 32

export { PalmLeaf } from './PalmLeaf';
export { CurvyBranch } from './CurvyBranch';
export { PineTriangle } from './PineTriangle';
export { HorizontalLineTree } from './HorizontalLineTree';
export { DottedTree } from './DottedTree';
export { ConcentricTree } from './ConcentricTree';
export { TriangleNested } from './TriangleNested';
export { CurvyPlant } from './CurvyPlant';
export { MenorahTree } from './MenorahTree';
export { ConnectedDots } from './ConnectedDots';
export { ZostelStar } from './ZostelStar';

// Tree registry for dynamic usage
export const treeIllustrations = {
  PalmLeaf: 'PalmLeaf',
  CurvyBranch: 'CurvyBranch',
  PineTriangle: 'PineTriangle',
  HorizontalLineTree: 'HorizontalLineTree',
  DottedTree: 'DottedTree',
  ConcentricTree: 'ConcentricTree',
  TriangleNested: 'TriangleNested',
  CurvyPlant: 'CurvyPlant',
  MenorahTree: 'MenorahTree',
  ConnectedDots: 'ConnectedDots',
  ZostelStar: 'ZostelStar',
} as const;

export type TreeName = keyof typeof treeIllustrations;
