import { Injectable } from '@angular/core';
import { HousingLocationInfo } from './housing-location';

@Injectable({
  providedIn: 'root',
})
export class HousingService {
  readonly baseUrl = 'https://angular.dev/assets/images/tutorials/common';
  readonly url = 'http://localhost:3000/locations'

  async getAllHousingLocations(): Promise<HousingLocationInfo[]> {
    const data = await fetch(this.url);
    if (!data.ok) return [];
    return await data.json() ?? [];
  }

  async getHouseLocationById(id: number): Promise<HousingLocationInfo | undefined> {
    const data = await fetch(`${this.url}?id=${id}`);
    if (!data.ok) return undefined;
    const locationJson = await data.json();
    return locationJson[0] ?? undefined;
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
