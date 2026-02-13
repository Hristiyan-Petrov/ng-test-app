import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { HousingLocation } from "../housing-location/housing-location";
import { HousingLocationInfo } from '../models/housing-location';
import { HousingService } from '../housing.service';

@Component({
  selector: 'app-home',
  imports: [HousingLocation],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private housingService: HousingService = inject(HousingService);
  private changeDetectorRef = inject(ChangeDetectorRef);
  protected housingLocationList = signal<HousingLocationInfo[]>([]);
  protected filteredLocationsList = signal<HousingLocationInfo[]>([]);

  constructor() {

  }

  ngOnInit(): void {
    // this.housingLocationList = this.housingService.getAllHousingLocations();    
    // this.housingService
    //   .getAllHousingLocations()
    //   .then((data: HousingLocationInfo[]) => {
    //     this.housingLocationList.set(data);
    //     this.filteredLocationsList.set(data);
    //     // this.changeDetectorRef.markForCheck();
    //   });

    this.housingService
      .getAllHousingLocations()
      .subscribe({
        next: (data: HousingLocationInfo[]) => {
          this.housingLocationList.set(data)
          this.filteredLocationsList.set(data);
        },
        error: (err) => console.log('Error from subscription in housing-details: ', err),
        complete: () => console.log('getAllHousingLocations subcription completed!')
      });

    // this.filteredLocationsList = this.housingLocationList;
  }

  filterResults(filteringValue: string) {
    if (!filteringValue) {
      this.filteredLocationsList = this.housingLocationList;
      return;
    }

    this.housingService
      .getFilteredLocationsByCity(filteringValue)
      .then((data: HousingLocationInfo[]) => {
        this.filteredLocationsList.set(data);
        // this.changeDetectorRef.markForCheck();
      });


    // this.filteredLocationsList = this.housingService.getFilteredLocationsByCity(filteringValue);
  }


  // readonly baseUrl = 'https://angular.dev/assets/images/tutorials/common';
  // housingLocationList: HousingLocationInfo[] = ;
}
