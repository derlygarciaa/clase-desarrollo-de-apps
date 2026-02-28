import { Routes } from '@angular/router';
import { Lista } from './lista/lista';

export const routes: Routes = [
  {
    path: '',
    component: Lista //cuando el path es de cadena vacia abre el componente lista
  },
  {
    path: ':name',
    loadComponent: () => import('./detalles/detalles'),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full' //cada que se ingrese a una ruta que no existe automaticamente lo manda al componente lista
  }
];
