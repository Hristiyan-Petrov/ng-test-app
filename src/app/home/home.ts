import { ChangeDetectorRef, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { HousingLocation } from "../housing-location/housing-location";
import { HousingLocationInfo } from '../models/housing-location';
import { HousingService } from '../housing.service';
import { debounceTime, distinctUntilChanged, finalize, of, switchMap, tap } from 'rxjs';
import { LoadingDots } from "../shared/ui/loading-dots/loading-dots";
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
    selector: 'app-home',
    imports: [HousingLocation, LoadingDots, ReactiveFormsModule, RouterLink],
    templateUrl: './home.html',
    styleUrl: './home.scss',
})
export class Home implements OnInit {
    private housingService: HousingService = inject(HousingService);
    // private changeDetectorRef = inject(ChangeDetectorRef);
    protected housingLocationList = signal<HousingLocationInfo[]>([]);
    protected filteredLocationsList = signal<HousingLocationInfo[]>([]);

    protected isFiltering = signal(false);
    protected lastFilteringValue: string = '';

    protected filterControl = new FormControl('');

    private destroyRef: DestroyRef = inject(DestroyRef);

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
        // this.filteredLocationsList = this.housingLocationList;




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


        this.filterControl.valueChanges.pipe(
            debounceTime(700),
            distinctUntilChanged(),
            tap(() => this.isFiltering.set(true)),
            switchMap((value) => {
                if (!value?.trim()) {
                    return of(this.housingLocationList());
                }
                return this.housingService
                    .getFilteredLocations(value)
                    .pipe(
                        finalize(() => this.isFiltering.set(false))
                    )
            }),
            takeUntilDestroyed(this.destroyRef)
        )
            .subscribe({
                next: (data) => {
                    this.filteredLocationsList.set(data)
                    this.isFiltering.set(false);
                },
                error: (err) => {
                    console.log('Error from home filter: ', err);
                    this.isFiltering.set(false);
                }
            });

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
