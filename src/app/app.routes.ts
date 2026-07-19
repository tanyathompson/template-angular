import { Routes } from '@angular/router';
import { About, Home } from './components';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'about',
        component: About
    }
];
