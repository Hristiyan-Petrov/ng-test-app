import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HousingLocationInfo } from '../models/housing-location';
import { HousingService } from '../housing.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { BehaviorSubject, catchError, map, of, startWith, switchMap } from 'rxjs';
import { LoadableState } from '../models/loadableState';
import { NgTemplateOutlet } from '@angular/common';

@Component({
    selector: 'app-housing-details',
    imports: [
        ReactiveFormsModule,
        NgTemplateOutlet
    ],
    templateUrl: './housing-details.html',
    styleUrl: './housing-details.scss',
})
export class HousingDetails {

    private route: ActivatedRoute = inject(ActivatedRoute);
    private housingService: HousingService = inject(HousingService);
    // private housingLocationId = Number(this.route.snapshot.params['id']);

    // protected id = input();
    // private housingLocationId: number = Number(this.id());

    private routeParams = toSignal(
        this.route.paramMap,
        { requireSync: true } // this Observable must emit synchronously during subscription
    );
    protected id = computed(() => Number(this.routeParams().get('id')))

    protected isSaved = computed(() => {
        const id = this.id();
        if (!Number.isFinite(id) || id < 0) return false;
        return this.housingService.checkIfFavorite(id);
    });

    protected toggleFavorite() {
        const id = this.id();
        if (!Number.isFinite(id) || id < 0) return;

        if (!this.isSaved()) {
            this.housingService.addToFavorites(id);
        } else {
            this.housingService.removeFromFavorites(id);
        }
    }

    private retryTrigger$ = new BehaviorSubject<void>(undefined);

    // protected housing = signal<HousingLocationInfo | undefined>(undefined);
    private housingState$ = this.retryTrigger$.pipe(
        switchMap(() => {
            const id = this.id();
            if (!Number.isFinite(id) || id < 0) {
                return of({
                    value: null,
                    loading: false,
                    error: 'invalid-id'
                });
            }

            return this.housingService.getHouseLocationById(id)
                .pipe(
                    map((data) => ({
                        value: data[0],
                        loading: false,
                        error: null
                    })),
                    startWith({
                        value: null,
                        loading: true,
                        error: null
                    }),
                    catchError((err) => of({
                        value: null,
                        loading: false,
                        error: err.status
                    }))
                );
        })
    );


    protected housingState = toSignal<LoadableState<HousingLocationInfo>>(
        this.housingState$,
        { requireSync: true }
    );

    // protected housingState = toSignal(this.housingState$, { requireSync: true });

    private formBuilder = inject(FormBuilder);
    // applyForm = this.formBuilder.group({
    //   firstName: [''],
    //   lastName: [''],
    //   email: ['', Validators.email],
    // });
    protected applyForm = new FormGroup({
        firstName: new FormControl('', [
            Validators.required,
            Validators.minLength(4)
        ]),
        lastName: new FormControl(''),
        email: new FormControl('', [
            Validators.required,
            Validators.email
        ]),
    },
        { updateOn: 'submit' }
    );

    protected get firstName() {
        return this.applyForm.get('firstName');
    }



    // ngOnInit(): void {
    // this.housing = this.housingService.getHouseLocationById(this.housingLocationId);
    // this.housingService
    //   .getHouseLocationById(this.housingLocationId)
    //   .then((data: HousingLocationInfo | undefined) => this.housing.set(data));


    //   this.housingService.getHouseLocationById(this.housingLocationId).subscribe({
    //     next: (data: HousingLocationInfo[]) => this.housing.set(data[0]),
    //     error: (err) => console.log('Error from subscription in housing-details: ', err),
    //     complete: () => console.log('getHouseLocationById subcription completed!')
    //   });
    // }

    // housingResource = rxResource({
    //     params: () => ({ id: this.housingLocationId }),
    //     stream: ({ params }) => this.housingService
    //         .getHouseLocationById(params.id)
    //         .pipe(map(arr => arr[0]))
    // });


    submitApplicationDetails(e: SubmitEvent) {
        console.log(e);

        if (this.applyForm.invalid) {
            this.applyForm.markAllAsTouched();
            return;
        }

        if (this.applyForm.valid) {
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

    shiftClicked(e: Event) {
        console.log('shift clicked!');
    }

    reloadDetails(): void {
        this.retryTrigger$.next();
    }
}
