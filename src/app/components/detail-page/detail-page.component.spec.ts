import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailPageComponent } from './detail-page.component';
import { PetService } from '../../core/services/pet.service';
import { Pet, PetKind } from '../../core/models/pet.model';
import { HealthStatus } from '../../core/models/pet.model';
import { calculateHealth } from '../../core/utils/pet-utils';
import { ActivatedRoute } from '@angular/router';
import { of, throwError } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('DetailPageComponent', () => {
  let component: DetailPageComponent;
  let fixture: ComponentFixture<DetailPageComponent>;
  let petService: jasmine.SpyObj<PetService>;

  const mockPet: Pet = {
    id: 1,
    name: 'Fluffy',
    kind: PetKind.CAT,
    weight: 10,
    height: 5,
    length: 2,
    number_of_lives: 9,
    photo_url: '',
    description: ''
  };

  beforeEach(() => {
    const petServiceSpy = jasmine.createSpyObj('PetService', ['getPetById']);

    TestBed.configureTestingModule({
      providers: [
        { provide: PetService, useValue: petServiceSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: new Map([['id', '1']]) }
          }
        }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(DetailPageComponent);
    component = fixture.componentInstance;
    petService = TestBed.inject(PetService) as jasmine.SpyObj<PetService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('loadInitialData', () => {
    it('should load pet, set showLives and health using calculateHealth', () => {
      petService.getPetById.and.returnValue(of(mockPet));

      component.loadInitialData();

      expect(component.pet).toEqual(mockPet);
      expect(component.showLives).toBeTrue();
      expect(component.health).toBe(calculateHealth(mockPet));
      expect(component.loading).toBeFalse();
    });

    it('should handle null pet', () => {
      petService.getPetById.and.returnValue(of(null as any));

      component.loadInitialData();

      expect(component.pet).toBeUndefined();
      expect(component.loading).toBeFalse();
    });

    it('should handle error', () => {
      petService.getPetById.and.returnValue(throwError(() => new Error('404')));

      component.loadInitialData();

      expect(component.loading).toBeFalse();
    });
  });

  describe('getHealthClass', () => {
    it('should return class for HEALTHY', () => {
      expect(component.getHealthClass(HealthStatus.HEALTHY)).toBe('healthy fw-bold');
    });

    it('should return class for VERY_HEALTHY', () => {
      expect(component.getHealthClass(HealthStatus.VERY_HEALTHY)).toBe('very-healthy fw-bold');
    });

    it('should return class for UNHEALTHY', () => {
      expect(component.getHealthClass(HealthStatus.UNHEALTHY)).toBe('unhealthy fw-bold');
    });

    it('should return empty for undefined', () => {
      expect(component.getHealthClass(undefined)).toBe('');
    });
  });

  describe('getKindIcon', () => {
    it('should return cat icon', () => {
      expect(component.getKindIcon('cat')).toBe('/images/cat.png');
    });

    it('should return dog icon', () => {
      expect(component.getKindIcon('dog')).toBe('/images/dog.png');
    });

    it('should return empty for unknown kind', () => {
      expect(component.getKindIcon('bird')).toBe('');
    });

    it('should return empty for undefined', () => {
      expect(component.getKindIcon(undefined)).toBe('');
    });
  });

  describe('onImageError', () => {
    it('should set default image on error', () => {
      const img = document.createElement('img');
      const event = new Event('error');
      Object.defineProperty(event, 'target', { value: img });

      component.onImageError(event);

      expect(img.src).toContain('/images/not-found.jpg');
    });
  });

  describe('goBack', () => {
    it('should call window.history.back', () => {
      spyOn(window.history, 'back');
      component.goBack();
      expect(window.history.back).toHaveBeenCalled();
    });
  });
});
