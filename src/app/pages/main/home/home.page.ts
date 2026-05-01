import { Component, OnInit, AfterViewInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ModalController, AlertController } from '@ionic/angular';
import * as L from 'leaflet';
import { FirebaseService } from 'src/app/services/firebase.service';
import { UtilsService } from 'src/app/services/utils.service';
import { ModalContentComponent } from 'src/app/modal-content/modal-content.component';
import { firstValueFrom } from 'rxjs';
import { Router } from '@angular/router'; 
import { NavController } from '@ionic/angular';
import { Geolocation } from '@capacitor/geolocation';
// Definiciones de tipos
type APIResponse = {
  instancias: Instancia[];
  totalFull?: string;
};

type Instancia = {
  id: string;
  nombre: string;
  ubicacion?: {
    centroide: string;
  };
};

// Icono por defecto para el mapa
const defaultIcon = L.icon({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = defaultIcon;

// Variables de escala y traslación
const scaleX = 0.000010729920933787871;
const scaleY = 0.000009796089595212652;
const translateX = -59.5350886374424;
const translateY = -35.611596660102975;

/**
 * @function convertToWGS84
 * @description Convierte coordenadas del sistema proyectado local a WGS84.
 * @param {number} x - Coordenada X en el sistema proyectado.
 * @param {number} y - Coordenada Y en el sistema proyectado.
 * @return {Object} - Coordenadas en formato { lat, lon } en WGS84.
 */
function convertToWGS84(x: number, y: number): { lat: number, lon: number } {
  const lon = x * scaleX + translateX;
  const lat = y * scaleY + translateY;
  return { lat, lon };
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit, AfterViewInit {
  map: L.Map;
  markers: L.Marker[] = [];
  idModal = 'modalMapa';
  firebaseSvc = inject(FirebaseService);
  utilsSvc = inject(UtilsService);
  modalCtrl = inject(ModalController);
  alertCtrl = inject(AlertController);
  http = inject(HttpClient);
  api_base_url = 'https://datosabiertos-catastro-apis.buenosaires.gob.ar';
  potentialPlaces: string[] = [];
  selectedPlace: any;

  constructor(private router: Router, private navCtrl: NavController) {}

  /**
   * @function ngOnInit
   * @description Método del ciclo de vida de Angular que se ejecuta al iniciar el componente.
   */
  ngOnInit() {}

  /**
   * @function ngAfterViewInit
   * @description Método del ciclo de vida de Angular que se ejecuta después de la inicialización de la vista. 
   * Carga el mapa.
   */
  ngAfterViewInit() {
    this.loadMap();
  }

  /**
   * @function loadMap
   * @description Inicializa y configura el mapa Leaflet en la aplicación.
   */
  loadMap() {
    this.map = L.map('mapId').setView([-34.6174, -58.3627], 13);
    const tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      minZoom: 5,
      attribution: '© OpenStreetMap contributors'
    });
    tiles.addTo(this.map);
    setTimeout(() => this.map.invalidateSize(), 0);
  }
 /**
 * @function ubicarusuario
 * @description Obtiene la ubicación actual del usuario utilizando la API Geolocation de Capacitor y centra el mapa en esa ubicación.
 * Si la ubicación es obtenida con éxito, coloca un marcador en el mapa y lo desplaza a la vista del usuario.
 * @return {Promise<void>} No tiene valor de retorno, solo realiza acciones de visualización en el mapa.
 */
async ubicarusuario() {
  try {
    const position = await Geolocation.getCurrentPosition();
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    const userMarker = L.marker([latitude, longitude], {
      title: "Tu ubicación",
    }).addTo(this.map)
      .bindPopup("Esta es tu ubicación actual")
      .openPopup();

    this.map.flyTo([latitude, longitude], 14); // Zoom al nivel deseado
  } catch (error) {
    console.error('Error obteniendo la ubicación', error);
    alert('No se pudo obtener la ubicación.');
  }
}

  /**
   * @function callAPI
   * @description Llama a un endpoint específico de la API con parámetros dados.
   * @param {string} endpoint - Nombre del endpoint al que se realizará la llamada.
   * @param {any} params - Parámetros para la llamada a la API.
   * @return {Promise<T | null>} - Respuesta de la API o null en caso de error.
   */
  async callAPI<T>(endpoint: string, params: any): Promise<T | null> {
    try {
      const fullUrl = `${this.api_base_url}/${endpoint}?${new URLSearchParams(params).toString()}`;
      console.log('URL solicitada:', fullUrl);
      const response = await firstValueFrom(this.http.get<T>(fullUrl));
      console.log('Respuesta de API recibida:', response);
      return response;
    } catch (error) {
      console.error('Error al llamar a la API:', error);
      return null;
    }
  }

  /**
   * @function getCoordintesFromID
   * @description Obtiene las coordenadas de un lugar específico según su ID.
   * @param {string} id - Identificador del lugar.
   * @return {Promise<{ lat: number; lon: number } | null>} - Coordenadas o null si no se encuentran.
   */
  async getCoordintesFromID(id: string): Promise<{ lat: number; lon: number } | null> {
    const response = await this.callAPI<any>('getObjectContent', { id });
    console.log('Respuesta de getObjectContent:', response);

    if (response && response.ubicacion && response.ubicacion.centroide) {
      const coordString = response.ubicacion.centroide;
      const coordValues = coordString.replace('POINT (', '').replace(')', '').split(' ');
      const x = parseFloat(coordValues[0]);
      const y = parseFloat(coordValues[1]);

      const { lat, lon } = convertToWGS84(x, y);
      console.log(`Coordenadas convertidas: Lat ${lat}, Long ${lon}`);

      return { lat, lon };
    } else {
      console.error('Centroide no encontrado en la respuesta.');
      return null;
    }
  }
  /**
   * @function getMatchingPlaces
   * @description Llama a la API para buscar lugares coincidentes con el texto ingresado.
   * @param {string} place - Texto de búsqueda del lugar.
   * @return {Promise<Instancia[]>} - Lista de lugares coincidentes o lanza un error si no se encuentran.
   */
  async getMatchingPlaces(place: string) {
    const response = await this.callAPI<APIResponse>('buscar', { texto: place });
    console.log('Respuesta de buscar:', response);
    if (response && response.instancias && response.instancias.length > 0) {
      return response.instancias;
    } else {
      throw new Error('No se encontraron instancias.');
    }
  }

  /**
   * @function reverseGeocoderLugares
   * @description Realiza una llamada a la API para obtener lugares cercanos a una coordenada.
   * @param {number} lat - Latitud de la ubicación de búsqueda.
   * @param {number} lng - Longitud de la ubicación de búsqueda.
   * @return {Promise<Instancia[] | null>} - Lista de lugares cercanos o null si no se encuentran resultados.
   */
  async reverseGeocoderLugares(lat: number, lng: number): Promise<Instancia[] | null> {
    const params = {
      x: lng.toString(),
      y: lat.toString(),
      categorias: '',
      srid: '4326',
      radio: '1000'
    };
    const response = await this.callAPI<any>('reverseGeocoderLugares', params);
    console.log('Respuesta de reverseGeocoderLugares:', response);
    if (response && response.instancias && response.instancias.length > 0) {
      return response.instancias;
    } else {
      return null;
    }
  }

  /**
   * @function buscarLugar
   * @description Realiza la búsqueda de un lugar ingresado por el usuario y abre un modal con los resultados.
   * @param {string} lugar - Nombre del lugar a buscar.
   */
  async buscarLugar(lugar: string) {
    try {
      const matchingPlaces = await this.getMatchingPlaces(lugar);
      if (matchingPlaces.length > 0) {
        this.openResultsModal(matchingPlaces);
      } else {
        console.log('No se encontraron instancias.');
      }
    } catch (error) {
      console.error('Error al buscar el lugar:', error.message);
    }
  }

  /**
   * @function agregarMarcador
   * @description Agrega un marcador al mapa en la ubicación especificada y configura un popup.
   * @param {number} lat - Latitud para el marcador.
   * @param {number} long - Longitud para el marcador.
   * @param {string} lugar - Nombre del lugar que se muestra en el popup.
   */
  agregarMarcador(lat: number, long: number, lugar: string) {
    const marker = L.marker([lat, long]).addTo(this.map)
      .bindPopup(lugar).openPopup()
      .on('click', () => {
        this.confirmarVisita(lugar);
      });
    this.markers.push(marker);
  }

  /**
   * @function confirmarVisita
   * @description Muestra una alerta para confirmar si el usuario desea visitar el lugar seleccionado.
   * @param {string} lugar - Nombre del lugar a visitar.
   */
  async confirmarVisita(lugar: string) {
    const alert = await this.alertCtrl.create({
      header: '¿Quieres visitar este lugar?',
      message: `¿Deseas visitar ${lugar}?`,
      buttons: [
        {
          text: 'No',
          role: 'cancel',
        },
        {
          text: 'Sí',
          handler: () => {
            // Al confirmar, navega a la página de calendario
            this.navCtrl.navigateForward('/calendar', {
              queryParams: { lugar }
            });
          }
        }
      ]
    });
    await alert.present();
  }

  /**
   * @function selectPlace
   * @description Selecciona un lugar y confirma la visita a dicho lugar.
   * @param {any} place - Objeto del lugar seleccionado.
   */
  selectPlace(place: any) {
    this.selectedPlace = place;
    this.confirmarVisita(place);
  }

  /**
   * @function navigateToCalendar
   * @description Navega a la página de calendario, pasando como parámetro el lugar seleccionado.
   */
  navigateToCalendar() {
    if (this.selectedPlace) {
      this.router.navigate(['/calendar'], { queryParams: { place: this.selectedPlace.nombre } });
    } else {
      alert('Por favor, selecciona un lugar primero.');
    }
  }

  /**
   * @function openResultsModal
   * @description Abre un modal que muestra los lugares encontrados tras una búsqueda y selecciona un lugar.
   * @param {any[]} places - Lista de lugares encontrados.
   */
  async openResultsModal(places: any[]) {
    const modal = await this.modalCtrl.create({
      component: ModalContentComponent,
      componentProps: { places },
    });
    modal.onDidDismiss().then(async (result) => {
      console.log('Seleccionado:', result);
      const coords_data = await this.getCoordintesFromID(result.data.id);
      if (coords_data) {
        this.agregarMarcador(coords_data.lat, coords_data.lon, result.data.nombre);
        this.map.flyTo([coords_data.lat, coords_data.lon], 14);
      }
    });
    await modal.present();
  }

  /**
   * @function desplegarModal
   * @description Despliega un modal genérico y configura la invalidación de movimiento al cerrarlo.
   */
  async desplegarModal() {
    const modal = await this.modalCtrl.create({
      component: ModalContentComponent,
      id: this.idModal,
    });
    await modal.present();
    modal.onDidDismiss().then(() => this.invalidaMovimiento());
  }

  /**
   * @function invalidaMovimiento
   * @description Fuerza la actualización del tamaño del mapa para asegurar la visualización correcta.
   */
  invalidaMovimiento() {
    if (this.map) {
      this.map.invalidateSize();
    }
  }
  
  /**
   * @function signOut
   * @description Cierra la sesión del usuario utilizando el servicio Firebase.
   */
  signOut() {
    this.firebaseSvc.signOut();
  }
}
