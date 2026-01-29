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

  ngOnInit(): void {
    this.housingLocationList = this.housingService.getAllHousingLocations();    
  }
  
  
  // readonly baseUrl = 'https://angular.dev/assets/images/tutorials/common';
  // housingLocationList: HousingLocationInfo[] = ;
}
