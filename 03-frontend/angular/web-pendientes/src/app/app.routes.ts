import { Routes } from '@angular/router';
import { ListaPendientes } from './features/lista-pendientes/lista-pendientes';

export const routes: Routes = [
  { path: '', redirectTo: 'pendientes', pathMatch: 'full' },
  { path: 'pendientes', component: ListaPendientes },
  { path: '**', redirectTo: 'pendientes' },
];