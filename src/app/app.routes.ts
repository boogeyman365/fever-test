import { Routes } from '@angular/router';
import { HomePageComponent } from './components/home-page/home-page.component';
import { DetailPageComponent } from './components/detail-page/detail-page.component';

export const routes: Routes = [
	{ path: '', component: HomePageComponent },
  { path: 'pets/:id', component: DetailPageComponent },
  { path: '**', redirectTo: '' }
];
