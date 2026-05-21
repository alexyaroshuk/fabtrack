import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Wafers } from './pages/wafers/wafers';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'wafers', component: Wafers },
  { path: '**', redirectTo: '' }
];
