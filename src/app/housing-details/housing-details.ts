import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HousingLocationInfo } from '../housing-location';
import { HousingService } from '../housing.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-housing-details',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './housing-details.html',
  styleUrl: './housing-details.scss',
})
export class HousingDetails {

  // getHouseLocationById
  private route: ActivatedRoute = inject(ActivatedRoute);
  private housingService: HousingService = inject(HousingService);

  housingLocationId: number;
  protected housing = signal<HousingLocationInfo | undefined>(undefined);

  private formBuilder = inject(FormBuilder);

  // applyForm = this.formBuilder.group({
  //   firstName: [''],
  //   lastName: [''],
  //   email: ['', Validators.email],
  // });

  applyForm = new FormGroup({
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    email: new FormControl(''),
  });

  constructor() {
    this.housingLocationId = Number(this.route.snapshot.params['id']);
    // this.housing = this.housingService.getHouseLocationById(this.housingLocationId);
    this.housingService
      .getHouseLocationById(this.housingLocationId)
      .then((data: HousingLocationInfo | undefined) => this.housing.set(data));
  }

  submitApplicationDetails(e: SubmitEvent) {
    console.log(e);

    if (this.applyForm.status === 'VALID') {
      this.housingService.submitApplication(
        this.applyForm.value.firstName ?? '',
        this.applyForm.value.lastName ?? '',
        this.applyForm.value.email ?? ''
      );
    }

    // const snapshot = this.route.snapshot
    // console.log({
    //   url: snapshot.url, 
    //   params: snapshot.params,
    //   queryParams: snapshot.queryParams, // Query parameters
    // });
  }

  enterClicked(e: Event) {
    console.log('shift clicked!');

  }
}
