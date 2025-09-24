import { calculateHealth, getPetOfTheDay } from './pet-utils';
import { Pet, PetKind, HealthStatus } from '../models/pet.model';

describe('pet-utils', () => {

  describe('calculateHealth', () => {
    it('should return UNHEALTHY for a cat with 1 life', () => {
      const pet: Pet = { id: 1, name: 'Whiskers', kind: PetKind.CAT, weight: 100, height: 10, length: 10, number_of_lives: 1, photo_url: '', description: '' };
      expect(calculateHealth(pet)).toBe(HealthStatus.UNHEALTHY);
    });

    it('should return UNHEALTHY if healthValue < 2', () => {
      const pet: Pet = { id: 2, name: 'Tiny', kind: PetKind.DOG, weight: 10, height: 10, length: 10, photo_url: '', description: '' };
      expect(calculateHealth(pet)).toBe(HealthStatus.UNHEALTHY);
    });

    it('should return VERY_HEALTHY if 2 <= healthValue < 3', () => {
      const pet: Pet = { id: 3, name: 'HealthyDog', kind: PetKind.DOG, weight: 1572, height: 20, length: 35, photo_url: '', description: '' };
      expect(calculateHealth(pet)).toBe(HealthStatus.VERY_HEALTHY);
    });

    it('should return HEALTHY if 3 <= healthValue <= 5', () => {
      const pet: Pet = { id: 4, name: 'FitDog', kind: PetKind.DOG, weight: 2741, height: 20, length: 35, photo_url: '', description: '' };
      expect(calculateHealth(pet)).toBe(HealthStatus.HEALTHY);
    });

    it('should return UNHEALTHY if healthValue > 5', () => {
      const pet: Pet = { id: 5, name: 'Overweight', kind: PetKind.DOG, weight: 200, height: 5, length: 5, photo_url: '', description: '' };
      expect(calculateHealth(pet)).toBe(HealthStatus.UNHEALTHY);
    });
  });

  describe('getPetOfTheDay', () => {
    const todayString = new Date().toDateString();

    beforeEach(() => {
      localStorage.clear();
      jasmine.clock().install();
      jasmine.clock().mockDate(new Date());
    });

    afterEach(() => {
      jasmine.clock().uninstall();
      localStorage.clear();
    });

    it('should return null if pets array is empty', async () => {
      const result = await getPetOfTheDay([]);
      expect(result).toBeNull();
    });

    it('should return stored pet if date matches today', async () => {
      const storedPet: Pet = { id: 1, name: 'Fluffy', kind: PetKind.CAT, weight: 100, height: 20, length: 30, photo_url: '', description: '', number_of_lives: 2 };
      localStorage.setItem('petOfTheDay', JSON.stringify({ pet: storedPet, date: todayString }));

      const result = await getPetOfTheDay([{ id: 1, name: 'Fluffy' } as any]);
      expect(result).toEqual(storedPet);
    });

    it('should select a random pet if localStorage is empty and store it', async () => {
      const pets = [{ id: 1, name: 'Fluffy' } as any, { id: 2, name: 'Bobby' } as any];

      // Controlamos Math.random para que siempre devuelva 0.5
      spyOn(Math, 'random').and.returnValue(0.5);

      const result = await getPetOfTheDay(pets);
      expect(result).toEqual(pets[1]); // index 0.5*2 = 1
      const stored = JSON.parse(localStorage.getItem('petOfTheDay')!);
      expect(stored.pet).toEqual(pets[1]);
      expect(stored.date).toBe(todayString);
    });

    it('should select a new pet if stored date is not today', async () => {
      const pets = [{ id: 1, name: 'Fluffy' } as any, { id: 2, name: 'Bobby' } as any];
      localStorage.setItem('petOfTheDay', JSON.stringify({ pet: pets[0], date: '2020-01-01' }));

      spyOn(Math, 'random').and.returnValue(0); // selecciona index 0

      const result = await getPetOfTheDay(pets);
      expect(result).toEqual(pets[0]);
      const stored = JSON.parse(localStorage.getItem('petOfTheDay')!);
      expect(stored.date).toBe(todayString);
    });
  });
});
