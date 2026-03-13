import { Routes } from '@angular/router';
import { Home } from './home/home';
import { HousingDetails } from './housing-details/housing-details';
import { Favourites } from './favourites/favourites';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        title: 'Homepage'
    },
    {
        path: 'details/:id',
        component: HousingDetails,
        title: 'Home details'
    },
    {
        path: 'favorites',
        component: Favourites,
        title: 'Saved housings'
    }
];
