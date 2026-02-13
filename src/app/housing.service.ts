import { inject, Injectable } from '@angular/core';
import { HousingLocationInfo } from './models/housing-location';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HousingService {
  private readonly http = inject(HttpClient);
  readonly baseUrl = 'https://angular.dev/assets/images/tutorials/common';
  readonly url = 'http://localhost:3000/locations'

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

  async getFilteredLocationsByCity(input: string): Promise<HousingLocationInfo[]> {
    const data = await fetch(`${this.url}?q=${input}`);
    if (!data.ok) return [];
    return await data.json() ?? [];



    // return this.housingLocationList.filter(x => x.name.toLowerCase().includes(input.toLowerCase()));
  }

  submitApplication(firstName: string, lastName: string, email: string) {
    console.log(
      `Home application received: 
      First name: ${firstName}
      Last name: ${lastName}
      Email: ${email}`
    )
  }
  
}
