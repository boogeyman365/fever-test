import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable, of, tap } from 'rxjs';
import { Pet } from '../models/pet.model';

@Injectable({
  providedIn: 'root'
})
export class PetService {

  private readonly API_URL = 'https://my-json-server.typicode.com/Feverup/fever_pets_data/pets';
  private readonly limitPerPage = 15;
  private petsCache: Pet[] | null = null;
  private totalPagesCache: number | null = null;


  constructor(private http: HttpClient) {}

  /**
   * Get all pets from API with pagination and sorting
   * @returns {Observable<Pet[]>} Observable with the list of pets
   */
  getPets(): Observable<{ pets: Pet[]; totalPages: number }> {
  if (this.petsCache)  return of({ pets: this.petsCache, totalPages: this.totalPagesCache ?? 0 });

  return this.http
    .get<Pet[]>(this.API_URL)
    .pipe(
      map((response) => {
        const totalPages = Math.ceil(response.length / this.limitPerPage);
        this.petsCache = response;
        this.totalPagesCache = totalPages;
        return { pets: response ?? [], totalPages };
      })
    );
}

  /**
   * Get pet by id
   * @param {number} id - The ID of the pet
   * @returns {Observable<Pet>} The pet object
   */
  getPetById(id: number): Observable<Pet> {
    return this.http.get<Pet>(`${this.API_URL}/${id}`);
  }
}