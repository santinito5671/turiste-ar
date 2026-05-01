import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CatastroService {

  private baseUrl = 'https://datosabiertos-catastro-apis.buenosaires.gob.ar';

  constructor(private http: HttpClient) { }

  // Método para obtener categorías
  /**
   * @function getCategorias
   * @description Obtiene las categorías disponibles desde el servicio de catastro.
   * @return {Observable<any>} - Un observable que emite las categorías obtenidas.
   */
  getCategorias(): Observable<any> {
    return this.http.get(`${this.baseUrl}/getCategorias`);
  }

  // Método para buscar por texto
  /**
   * @function buscar
   * @description Busca lugares o información relevante según el texto proporcionado.
   * @param {string} texto - El texto para realizar la búsqueda.
   * @return {Observable<any>} - Un observable que emite los resultados de la búsqueda.
   */
  buscar(texto: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/buscar?texto=${texto}`);
  }

  // Método para geolocalización inversa
  /**
   * @function reverseGeocoderLugares
   * @description Realiza una geolocalización inversa para obtener información de lugares.
   * @return {Observable<any>} - Un observable que emite los resultados de la geolocalización inversa.
   */
  reverseGeocoderLugares(): Observable<any> {
    return this.http.get(`${this.baseUrl}/reverseGeocoderLugares`);
  }

  // Método para obtener el contenido del objeto
  /**
   * @function getObjectContent
   * @description Obtiene el contenido del objeto según el ID proporcionado.
   * @param {string} id - El ID del objeto cuyo contenido se desea obtener.
   * @return {Observable<any>} - Un observable que emite el contenido del objeto.
   */
  getObjectContent(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/getObjectContent?id=${id}`);
  }
}

