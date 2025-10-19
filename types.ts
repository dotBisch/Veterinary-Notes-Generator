
export interface ClinicalNote {
  text: string;
  label: string;
  body_part: string;
  name: string;
  breed: string;
  age: string;
  gender: string;
  conditions: string;
  diet: string;
  medications: string;
}

export interface BodyPartDistribution {
  high: string[];
  medium: string[];
  low: string[];
}

export interface DiseaseProfile {
  label: string;
  distribution: BodyPartDistribution;
}
