import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Wafers } from './pages/wafers/wafers';
import { WaferDetail } from './pages/wafer-detail/wafer-detail';
import { Defects } from './pages/defects/defects';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'wafers', component: Wafers },
  { path: 'wafers/:id', component: WaferDetail },
  { path: 'defects', component: Defects },
  { path: '**', redirectTo: '' }
];
