import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'frontApiRestCinepolis';

  //Aqui va la logica del componente
  //Inyeccion de dependencias para hacer la navegacion entre componentes
  constructor(private routing: Router) {}

  abrirComostrar() {
    this.routing.navigate(['mostrar']);
  }
}
