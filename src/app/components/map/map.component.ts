import { Component, OnInit } from '@angular/core';
import * as L from 'leaflet';
import { CatastroService } from 'src/app/services/catastro.service';

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss']
})
export class MapComponent implements OnInit {
  map!: L.Map;

  constructor(private catastroService: CatastroService) {}

 /**
 * @function ngOnInit
 * @description Se ejecuta al inicializar el componente, inicializando el mapa y cargando las categorías.
 * @return {void}
 */
ngOnInit(): void {
  this.initMap();
  this.loadCategories();
}

/**
 * @function initMap
 * @description Inicializa el mapa centrado en Buenos Aires y agrega la capa de OpenStreetMap.
 * @private
 * @return {void}
 */
private initMap(): void {
  this.map = L.map('map').setView([-34.6037, -58.3816], 12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(this.map);
}

/**
 * @function loadCategories
 * @description Carga las categorías desde el servicio de Catastro y agrega marcadores al mapa según la respuesta de la API.
 * @private
 * @return {void}
 */
private loadCategories(): void {
  this.catastroService.getCategorias().subscribe(categories => {
    categories.forEach(category => {
      // Aquí agregas los marcadores basados en la respuesta de la API
      L.marker([category.lat, category.lng])
        .addTo(this.map)
        .bindPopup(`<b>${category.nombre}</b><br>${category.descripcion}`);
    });
  });
}
}