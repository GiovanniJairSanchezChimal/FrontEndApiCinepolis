import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Peliculas } from '../Modelos/Peliculas';
@Injectable({
  providedIn: 'root'
})
export class WebserviceService {
  //Inyeccion de dependencias a la importacion de HttpClient
  //porque estamos utilizando una web service de tipo rest utilizan protocolo http
  constructor(private http: HttpClient) { }
  //Declarar la variable para la url (uri, recurso, endpoint) del servicio rest
  private urlMostrar = "http://localhost:9000/api/show";

  //funcion para invocar ese recurso
  mostrarregistros() {
    //Ajax--metodologia de desarrollo asincrono---para realizar la comunicacion entre el cliente y el servidor
    return this.http.get<Peliculas[]>(this.urlMostrar);
  }


}
