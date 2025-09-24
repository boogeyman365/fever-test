import { TestBed, ComponentFixture } from '@angular/core/testing';
import { HomePageComponent } from './home-page.component';
import { PetService } from '../../core/services/pet.service';
import { Pet, PetKind } from '../../core/models/pet.model';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('HomePageComponent', () => {
  let component: HomePageComponent;
  let fixture: ComponentFixture<HomePageComponent>;
  let petService: PetService;
  let httpMock: HttpTestingController;
  let router: Router;
  let route: ActivatedRoute;

  const mockPets: Pet[] = [
    { id: 1, name: 'Fluffy', kind: PetKind.CAT, weight: 100, height: 20, length: 30, photo_url: '', description: '', number_of_lives: 2 },
    { id: 2, name: 'Bobby', kind: PetKind.DOG, weight: 100, height: 100, length: 100, photo_url: '', description: '' },
  ];

  const mockRouter = { navigate: jasmine.createSpy('navigate') };
  const mockActivatedRoute = {
    snapshot: {
      queryParamMap: {
        get: (key: string) => {
          if (key === 'page') return '1';
          if (key === 'sort') return null;
          return null;
        }
      }
    }
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        HomePageComponent,
        PetService,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });

    fixture = TestBed.createComponent(HomePageComponent);
    component = fixture.componentInstance;
    petService = TestBed.inject(PetService);
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    route = TestBed.inject(ActivatedRoute);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize page from query params', () => {
    component.initializePageFromQueryParams();
    component.currentPage$.subscribe(page => expect(page).toBe(1));
  });

  it('should load pets and set rowData and totalPages', (done) => {
    component.loadPets();
    const req = httpMock.expectOne('https://my-json-server.typicode.com/Feverup/fever_pets_data/pets');
    req.flush(mockPets);

    setTimeout(() => {
      expect(component.rowData).toEqual(mockPets);
      component.totalPages$.subscribe(total => expect(total).toBe(Math.ceil(mockPets.length / 15)));
      done();
    });
  });

  it('should navigate to pet detail on row click', () => {
    const rowEvent = { data: { id: 2 } } as any;
    component.onRowClicked(rowEvent);
    expect(router.navigate).toHaveBeenCalledWith(['/pets', 2]);
  });

  it('should update sort param in router on sort change', () => {
    const event: any = {
      api: {
        getColumnState: () => [
          { colId: 'name', sort: 'asc', sortIndex: 0 },
          { colId: 'kind', sort: null, sortIndex: null }
        ]
      }
    };
    component.onSortChanged(event);
    expect(router.navigate).toHaveBeenCalledWith([], {
      queryParams: { sort: JSON.stringify([{ colId: 'name', sort: 'asc', sortIndex: 0 }]) },
      queryParamsHandling: 'merge'
    });
  });

  it('should go to next and previous page', () => {
    const fakeGridApi: any = {
      paginationGetTotalPages: () => 5,
      paginationGoToPage: jasmine.createSpy('paginationGoToPage')
    };
    (component as any).gridApi = fakeGridApi;

    component.goToNextPage();
    expect(fakeGridApi.paginationGoToPage).toHaveBeenCalled();

    component.goToPreviousPage();
    expect(fakeGridApi.paginationGoToPage).toHaveBeenCalled();
  });
});
