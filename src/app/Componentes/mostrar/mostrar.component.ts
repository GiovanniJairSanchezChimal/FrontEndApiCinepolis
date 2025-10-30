import { Component } from '@angular/core';
import { WebserviceService } from '../../Servicios/webservice.service';
import { Peliculas } from 'src/app/Modelos/Peliculas';

@Component({
  selector: 'app-mostrar',
  templateUrl: './mostrar.component.html',
  styleUrls: ['./mostrar.component.css']
})
export class MostrarComponent {
  //Aqui va la logica del componente
  constructor(private servicio: WebserviceService) {}

  //Todo lo que se ponga aqui, se ejecutara al cargar el componente
  //Declarar variable de tipo coleccion
  registrosBd:Peliculas[];
  ngOnInit(){
    //consumir el servicio creado
    this.servicio.mostrarregistros().subscribe(data=>{
      this.registrosBd=data;
    })
  }

}
