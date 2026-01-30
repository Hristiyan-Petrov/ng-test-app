import { Component, inject, OnInit } from '@angular/core';
import { HousingLocation } from "../housing-location/housing-location";
import { HousingLocationInfo } from '../housing-location';
import { HousingService } from '../housing';

@Component({
  selector: 'app-home',
  imports: [HousingLocation],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private housingService: HousingService = inject(HousingService);
  housingLocationList: HousingLocationInfo[] = [];
  filteredLocationsList: HousingLocationInfo[] = []; 

  constructor() {

  }

  ngOnInit(): void {
    this.housingLocationList = this.housingService.getAllHousingLocations();    
    this.filteredLocationsList = this.housingLocationList;
  }

  filterResults(filteringValue: string) {
    if (!filteringValue) {
      this.filteredLocationsList = this.housingLocationList;
      return;
    }
    
    this.filteredLocationsList = this.housingService.getFilteredLocationsByCity(filteringValue);
  }
  
  
  // readonly baseUrl = 'https://angular.dev/assets/images/tutorials/common';
  // housingLocationList: HousingLocationInfo[] = ;
}
