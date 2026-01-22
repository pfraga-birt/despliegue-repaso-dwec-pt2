import { Route, Routes } from '@angular/router';
import { RouterModule } from '@angular/router';

import { ModuleWithProviders } from '@angular/core';
import { HomeComponent } from './components/home/home.component';
import { UsuarioComponent } from './components/usuario/usuario.component';
import { BuscadorComponent } from './components/buscador/buscador.component';

const appRoutes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'usuario/:id', component: UsuarioComponent },
  { path: 'buscador', component: BuscadorComponent},
  { path: '', redirectTo: '/home', pathMatch: 'full' },
];

export const Providers: any[] = [];
export const routing: ModuleWithProviders<Route> =
  RouterModule.forRoot(appRoutes);
