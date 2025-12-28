
export type Axis = 'S_I' | 'O_C' | 'D_S' | 'F_R' | 'A_E';

export type QuizScores = Record<Axis, number>;

export interface Question {
  id: number;
  axis: Axis;
  text: string;
  weight: number;
}

export interface FuzzyQuestion {
  id: string;
  axis: Axis;
  text: string;
}

export interface RelationshipDetail {
  typeCode: string;
  name: string;
  reason: string;
}

export interface DetailedTypeDescription {
  typeName: string;
  mbtiCode: string;
  quote: string;
  overview: string;
  core: string;
  swampStructure: string;
  sinkDetails: RelationshipDetail[];
  sourceDetails: RelationshipDetail[];
}

export type Step = 'home' | 'layer1' | 'layer2' | 'loading' | 'result';
