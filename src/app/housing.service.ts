import { inject, Injectable, OnDestroy, signal } from '@angular/core';
import { HousingLocationInfo } from './models/housing-location';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HousingService implements OnDestroy {
  private readonly http = inject(HttpClient);
  readonly baseUrl = 'https://angular.dev/assets/images/tutorials/common';
  readonly url = 'http://localhost:3000/locations';
  readonly favoritesStorageKey = 'favorite-locations-ids-array';

  readonly favoriteIds = signal<number[]>(this.readFavoriteIds());
  private readonly storageListener = (event: StorageEvent) => {
    if (event.key !== this.favoritesStorageKey) return;
    this.favoriteIds.set(this.readFavoriteIds());
  };

  constructor() { // constructor runs exactly once for services/singletons. In components it runs every time the component instance is created and destroyed.
    window.addEventListener('storage', this.storageListener);
  }

  ngOnDestroy(): void {
    window.removeEventListener('storage', this.storageListener);
  }

  getAllHousingLocations(): Observable<HousingLocationInfo[]> {
    // async getAllHousingLocations(): Promise<HousingLocationInfo[]> {
    return this.http.get<HousingLocationInfo[]>(this.url);

    // const data = await fetch(this.url);
    // if (!data.ok) return [];
    // return await data.json() ?? [];

  }

  getHouseLocationById(id: number): Observable<HousingLocationInfo[]> {
    // const data = await fetch(`${this.url}?id=${id}`);
    // if (!data.ok) return undefined;
    // const locationJson = await data.json();
    // return locationJson[0] ?? undefined;

    return this.http.get<HousingLocationInfo[]>(`${this.url}?id=${id}`);
  }

  getFilteredLocations(input: string): Observable<HousingLocationInfo[]> {
    return this.http.get<HousingLocationInfo[]>(`${this.url}?q=${input}`)
  }

  submitApplication(firstName: string, lastName: string, email: string) {
    console.log(
      `Home application received: 
      First name: ${firstName}
      Last name: ${lastName}
      Email: ${email}`
    )
  }

  // Favorites feature

  private readFavoriteIds(): number[] {
    const raw = localStorage.getItem(this.favoritesStorageKey);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map(Number)
        .filter(Number.isFinite); // validate numeric values
    } catch {
      return [];
    }
  }

  getManyHousingLocationsByIds(): Observable<HousingLocationInfo[]> {
    const housingIds: number[] = this.getFavoriteIds();
    if (housingIds.length <= 0) return of([]);
    const query = 'id=' + housingIds.join('&id=');
    return this.http.get<HousingLocationInfo[]>(`${this.url}?${query}`);
  }

  getFavoriteIds(): number[] {
    return this.favoriteIds();
  }

  addToFavorites(housingId: number) {
    const currentIds: number[] = this.getFavoriteIds();
    const alreadySaved = currentIds.includes(housingId);
    if (alreadySaved) return;
    const next = [...currentIds, housingId];
    this.favoriteIds.set(next);
    localStorage.setItem(this.favoritesStorageKey, JSON.stringify(next));
  }

  removeFromFavorites(id: number) {
    const currentIds = this.getFavoriteIds();
    const next = currentIds.filter(x => x !== id);
    this.favoriteIds.set(next);
    localStorage.setItem(this.favoritesStorageKey, JSON.stringify(next));
  }

  checkIfFavorite(id: number): boolean {
    const currentIds = this.getFavoriteIds();
    return currentIds.includes(id);
  }
}
