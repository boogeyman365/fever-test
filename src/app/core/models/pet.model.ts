export interface Pet {
  id: number;
  name: string;
  kind: PetKind;
  weight: number;
  height: number;
  length: number;
  photo_url: string;
  description: string;
  number_of_lives?: number;
}

export enum PetKind {
  CAT = 'cat',
  DOG = 'dog'
}

export enum HealthStatus {
  UNHEALTHY = 'Unhealthy',
  HEALTHY = 'Healthy',
  VERY_HEALTHY = 'Very Healthy'
}