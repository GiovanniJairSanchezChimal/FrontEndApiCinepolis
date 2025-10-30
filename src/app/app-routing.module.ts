import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MostrarComponent } from './Componentes/mostrar/mostrar.component';
import { GuardarComponent } from './Componentes/guardar/guardar.component';
import { EditarComponent } from './Componentes/editar/editar.component';
//Arreglo de rutas para navegar de un componente a otro
const routes: Routes = [
  { path: 'mostrar', component: MostrarComponent },
  { path: 'guardar', component: GuardarComponent },
  { path: 'editar', component: EditarComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
