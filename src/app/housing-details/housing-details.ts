import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HousingLocationInfo } from '../housing-location';
import { HousingService } from '../housing';

@Component({
  selector: 'app-housing-details',
  imports: [],
  templateUrl: './housing-details.html',
  styleUrl: './housing-details.scss',
})
export class HousingDetails {

  // getHouseLocationById
  route: ActivatedRoute = inject(ActivatedRoute);
  housingService: HousingService = inject(HousingService);

  housingLocationId: number;
  housing: HousingLocationInfo | undefined;
  
  constructor() {
    this.housingLocationId = Number(this.route.snapshot.params['id']);
    this.housing = this.housingService.getHouseLocationById(this.housingLocationId);
  }
}
