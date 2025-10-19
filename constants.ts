
import type { DiseaseProfile } from './types';

export const DISEASE_PROFILES: Record<string, DiseaseProfile> = {
  'Atopic Dermatitis': {
    label: 'Atopic Dermatitis',
    distribution: {
      high: ['Ears', 'Paws', 'Paw Pads', 'Carpus', 'Belly', 'Flank', 'Chest', 'Neck', 'Muzzle', 'Eye'],
      medium: ['Withers', 'Shoulders', 'Posternum', 'Forearm', 'Elbow', 'Hock', 'Toes', 'Tail'],
      low: ['Forehead', 'Occiput', 'Nose', 'Flew', 'Crest', 'Nape', 'Loin', 'Rump', 'Upper Arm', 'Upper Thigh', 'Stifle', 'Lower Thigh'],
    },
  },
  'Contact Dermatitis': {
    label: 'Contact Dermatitis',
    distribution: {
      high: ['Belly', 'Flank', 'Chest', 'Elbow', 'Carpus', 'Paw Pads'],
      medium: ['Neck', 'Muzzle', 'Tail', 'Hock'],
      low: ['Ear', 'Forearm', 'Withers', 'Loin', 'Rump'],
    },
  },
  'Demodectic Mange Dermatitis': {
    label: 'Demodectic Mange Dermatitis',
    distribution: {
      high: ['Muzzle', 'Eye', 'Forehead', 'Ear', 'Forearm', 'Elbow'],
      medium: ['Chest', 'Shoulder', 'Carpus'],
      low: ['Belly', 'Hock', 'Tail', 'Neck'],
    },
  },
  'Flea Allergy Dermatitis': {
    label: 'Flea Allergy Dermatitis',
    distribution: {
      high: ['Tail', 'Lower Thigh', 'Upper Thigh', 'Rump', 'Loin'],
      medium: ['Hock', 'Belly', 'Flank'],
      low: ['Shoulder', 'Chest', 'Neck', 'Withers'],
    },
  },
  'Food Allergy Dermatitis': {
    label: 'Food Allergy Dermatitis',
    distribution: {
      high: ['Paws', 'Paw Pads', 'Ear', 'Belly', 'Chest'],
      medium: ['Neck', 'Flank', 'Shoulder'],
      low: ['Tail', 'Forearm', 'Loin', 'Rump'],
    },
  },
  'Pyoderma Dermatitis': {
    label: 'Pyoderma Dermatitis',
    distribution: {
      high: ['Belly', 'Flank', 'Chest', 'Neck', 'Paws', 'Paw Pads'],
      medium: ['Shoulder', 'Loin', 'Tail'],
      low: ['Ear', 'Hock', 'Muzzle', 'Forearm'],
    },
  },
  'Yeast Dermatitis': {
    label: 'Yeast Dermatitis',
    distribution: {
      high: ['Ear', 'Paws', 'Paw Pads', 'Neck', 'Belly'],
      medium: ['Chest', 'Shoulder', 'Flank', 'Elbow'],
      low: ['Tail', 'Hock', 'Muzzle', 'Rump'],
    },
  },
};

export const CSV_HEADERS: (keyof import('./types').ClinicalNote)[] = [
  'text', 'label', 'body_part', 'name', 'breed', 'age', 'gender', 'conditions', 'diet', 'medications'
];
