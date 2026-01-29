import { Routes } from '@angular/router';
import { Home } from './home/home';
import { HousingDetails } from './housing-details/housing-details';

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
    }
];
