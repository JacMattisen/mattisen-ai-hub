import { Routes } from '@angular/router';
import { KpiCardsComponent } from './features/dashboard/kpi-cards/kpi-cards.component';

export const routes: Routes = [
  { path: '', component: KpiCardsComponent },
  { path: 'solutions', component: KpiCardsComponent },
  { path: 'demos', component: KpiCardsComponent },
  { path: '**', redirectTo: '' },
];
