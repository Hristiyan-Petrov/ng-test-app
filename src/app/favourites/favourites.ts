import { Component, inject, input, OnInit, signal } from '@angular/core';
import { HousingLocation } from "../housing-location/housing-location";
import { HousingLocationInfo } from '../models/housing-location';
import { HousingService } from '../housing.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { of, switchMap } from 'rxjs';

@Component({
    selector: 'app-favourites',
    imports: [HousingLocation, RouterLink],
    templateUrl: './favourites.html',
    styleUrl: './favourites.scss',
})
export class Favourites {
    private housingService: HousingService = inject(HousingService);
    // protected housingList = signal<HousingLocationInfo[]>([]);

    private route: ActivatedRoute = inject(ActivatedRoute);
    protected title = signal(this.route.snapshot.title);

    private favoriteIds$ = toObservable(this.housingService.favoriteIds);

    protected housingList = toSignal(
        this.favoriteIds$.pipe(
            switchMap((ids) => ids.length ? this.housingService.getManyHousingLocationsByIds() : of([]))
        ),
        { initialValue: [] }
    );

    // ngOnInit() {
    //     this.housingService
    //         .getManyHousingLocationsByIds()
    //         .subscribe({
    //             next: (data: HousingLocationInfo[]) => this.housingList.set(data),
    //             error: (err) => console.log('ERROR from subscription in housing-favorites: ', err),
    //             complete: () => console.log('COMPLETE from subscription in housing-favorites'),
    //         });
    // }
}
