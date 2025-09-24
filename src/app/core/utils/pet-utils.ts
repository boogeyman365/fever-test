import { Pet, HealthStatus, PetKind } from '../models/pet.model';

const STORAGE_KEY = 'petOfTheDay';

export function calculateHealth(pet: Pet): HealthStatus {
  if (pet.kind === PetKind.CAT && pet.number_of_lives === 1) {
    return HealthStatus.UNHEALTHY;
  }

  const healthValue = pet.weight / (pet.height * pet.length);

  if (healthValue < 2 || healthValue > 5) return HealthStatus.UNHEALTHY;
  if (healthValue >= 2 && healthValue < 3) return HealthStatus.VERY_HEALTHY;
  if (healthValue >= 3 && healthValue <= 5) return HealthStatus.HEALTHY;

  return HealthStatus.UNHEALTHY;
}

export async function getPetOfTheDay(pets: Pet[]): Promise<Pet | null> {
  if (!pets || pets.length === 0) {
    return null;
  }

  const today = new Date().toDateString();
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    const { pet, date } = JSON.parse(stored);
    if (date === today) {
      return pet;
    }
  }

  const randomIndex = Math.floor(Math.random() * pets.length);
  const randomPet = pets[randomIndex];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      pet: randomPet,
      date: today,
    })
  );

  return randomPet;
}
