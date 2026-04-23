import { Component, computed, inject, signal } from '@angular/core';
import { HousingLocation } from "../housing-location/housing-location";
import { HousingService } from '../housing.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { of, startWith, switchMap } from 'rxjs';

@Component({
    selector: 'app-favourites',
    imports: [HousingLocation, RouterLink, ReactiveFormsModule],
    templateUrl: './favourites.html',
    styleUrl: './favourites.scss',
})
export class Favourites {
    private housingService: HousingService = inject(HousingService);

    private route: ActivatedRoute = inject(ActivatedRoute);
    protected title = signal(this.route.snapshot.title);

    private favoriteIds$ = toObservable(this.housingService.favoriteIds);
    protected searchControl = new FormControl('', { nonNullable: true });
    protected sortControl = new FormControl('name-asc', { nonNullable: true });

    protected housingList = toSignal(
        this.favoriteIds$.pipe(
            switchMap((ids) => ids.length ? this.housingService.getManyHousingLocationsByIds() : of([]))
        ),
        { initialValue: [] }
    );

    private searchTerm = toSignal(
        this.searchControl.valueChanges.pipe(startWith(this.searchControl.value)),
        { initialValue: '' }
    );

    private sortKey = toSignal(
        this.sortControl.valueChanges.pipe(startWith(this.sortControl.value)),
        { initialValue: 'name-asc' }
    );

    protected filteredHousingList = computed(() => {
        const list = this.housingList();
        const term = this.searchTerm().trim().toLowerCase();
        const sortKey = this.sortKey();

        const filtered = term
            ? list.filter((item) => {
                const haystack = `${item.name} ${item.city} ${item.state}`.toLowerCase();
                return haystack.includes(term);
            })
            : list;

        const sorted = [...filtered];
        switch (sortKey) {
            case 'name-desc':
                sorted.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case 'city-asc':
                sorted.sort((a, b) => a.city.localeCompare(b.city));
                break;
            case 'units-desc':
                sorted.sort((a, b) => b.availableUnits - a.availableUnits);
                break;
            case 'units-asc':
                sorted.sort((a, b) => a.availableUnits - b.availableUnits);
                break;
            case 'name-asc':
            default:
                sorted.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        return sorted;
    });
}
