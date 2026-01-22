import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { routing } from './app.routing';
import { Providers } from './app.routing';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UsuarioComponent } from './components/usuario/usuario.component';
import { NavComponent } from './components/nav/nav.component';
import { BuscadorComponent } from './components/buscador/buscador.component';

@NgModule({
  declarations: [AppComponent, HomeComponent, UsuarioComponent, NavComponent, BuscadorComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    FormsModule,
    RouterOutlet,
    RouterLink,
    routing,
  ],
  providers: [Providers],
  bootstrap: [AppComponent],
})
export class AppModule {}
