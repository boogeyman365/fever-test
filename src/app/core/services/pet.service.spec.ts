import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PetService } from './pet.service';
import { Pet, PetKind } from '../models/pet.model';
import { provideHttpClient } from '@angular/common/http';

describe('PetService', () => {
  let service: PetService;
  let httpMock: HttpTestingController;

  const mockPets: Pet[] = [
    { id: 1, name: 'Fluffy', kind: PetKind.CAT, weight: 100, height: 20, length: 30, photo_url: '', description: '',number_of_lives: 2 },
    { id: 2, name: 'Bobby', kind: PetKind.DOG, weight: 100, height: 100, length: 100, photo_url: '', description: '' },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PetService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(PetService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getPets', () => {
    it('should return pets and cache totalPages', (done) => {
      service.getPets().subscribe((res) => {
        expect(res.pets.length).toBe(2);
        expect(res.totalPages).toBe(Math.ceil(mockPets.length / 15));
        done();
      });

      const req = httpMock.expectOne('https://my-json-server.typicode.com/Feverup/fever_pets_data/pets');
      expect(req.request.method).toBe('GET');
      req.flush(mockPets);
    });

    it('should return cached pets if called again', (done) => {
      service['petsCache'] = mockPets;
      service['totalPagesCache'] = Math.ceil(mockPets.length / 15);

      service.getPets().subscribe((res) => {
        expect(res.pets).toEqual(mockPets);
        expect(res.totalPages).toBe(Math.ceil(mockPets.length / 15));
        done();
      });

      httpMock.expectNone('https://my-json-server.typicode.com/Feverup/fever_pets_data/pets');
    });
  });

  describe('getPetById', () => {
    it('should return a single pet by id', (done) => {
      const petId = 1;
      const pet = mockPets[0];

      service.getPetById(petId).subscribe((res) => {
        expect(res).toEqual(pet);
        done();
      });

      const req = httpMock.expectOne(`https://my-json-server.typicode.com/Feverup/fever_pets_data/pets/${petId}`);
      expect(req.request.method).toBe('GET');
      req.flush(pet);
    });
  });
});
