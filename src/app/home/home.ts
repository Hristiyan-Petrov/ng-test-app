import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { HousingLocation } from "../housing-location/housing-location";
import { HousingLocationInfo } from '../models/housing-location';
import { HousingService } from '../housing.service';
import { finalize } from 'rxjs';
import { LoadingDots } from "../shared/ui/loading-dots/loading-dots";

@Component({
    selector: 'app-home',
    imports: [HousingLocation, LoadingDots],
    templateUrl: './home.html',
    styleUrl: './home.scss',
})
export class Home implements OnInit {
    private housingService: HousingService = inject(HousingService);
    private changeDetectorRef = inject(ChangeDetectorRef);
    protected housingLocationList = signal<HousingLocationInfo[]>([]);
    protected filteredLocationsList = signal<HousingLocationInfo[]>([]);

    protected isFiltering = signal(false);
    protected lastFilteringValue: string = '';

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

    filterResults(e: SubmitEvent, filteringValue: string) {
        e.preventDefault();

        this.isFiltering.set(true);

        if (filteringValue === this.lastFilteringValue) {
            this.isFiltering.set(false);
            return;
        } else if (!filteringValue) {
            this.filteredLocationsList.set(this.housingLocationList());
            this.isFiltering.set(false);
            return;
        }

        this.housingService
            .getFilteredLocations(filteringValue)
            .pipe(finalize(() => this.isFiltering.set(false)))
            .subscribe({
                next: (data: HousingLocationInfo[]) => this.filteredLocationsList.set(data),
                error: (err) => console.log('Error from subscription in home filter: ', err),
            });

        this.lastFilteringValue = filteringValue;
        // .then((data: HousingLocationInfo[]) => {
        //     this.filteredLocationsList.set(data);
        // });
    }


    // readonly baseUrl = 'https://angular.dev/assets/images/tutorials/common';
    // housingLocationList: HousingLocationInfo[] = ;
}
