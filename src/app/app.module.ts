import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MostrarComponent } from './Componentes/mostrar/mostrar.component';
import { GuardarComponent } from './Componentes/guardar/guardar.component';
import { EditarComponent } from './Componentes/editar/editar.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
//Esta importtacion es para hacer las peticiones http y se agrego manualmente
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    MostrarComponent,
    GuardarComponent,
    EditarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,//Para poder consumir los servicios utilizando el protocolo http
    FormsModule,//Es para realizar formularios y ser dinamicos
    ReactiveFormsModule//Es para realizar formularios y ser dinamicos y agregar validaciones
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
