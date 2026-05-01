import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, ToastController, ToastOptions } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class UtilsService {

  loadingCtrl = inject(LoadingController);
  toasCtrl = inject(ToastController);
  router = inject(Router);

  //============ Loading ==============
  /**
   * @function loading
   * @description Crea y devuelve un controlador de loading con un spinner 'crescent'.
   * @return {Promise<HTMLIonLoadingElement>} - Promesa que resuelve en el controlador de loading.
   */
  loading() {
    return this.loadingCtrl.create({ spinner: 'crescent' });
  }

  //============ Toast ================
  /**
   * @function presentToast
   * @description Muestra un toast con las opciones proporcionadas.
   * @param {ToastOptions} [opts] - Opciones para configurar el toast.
   * @return {Promise<void>} - Una promesa que se resuelve cuando se presenta el toast.
   */
  async presentToast(opts?: ToastOptions) {
    const toast = await this.toasCtrl.create(opts);
    toast.present();
  }

  //============ Enruta a cualquier página disponible ================
  /**
   * @function routerLink
   * @description Navega a la URL especificada.
   * @param {string} url - La URL a la que navegar.
   * @return {Promise<boolean>} - Promesa que resuelve en true si la navegación es exitosa.
   */
  routerLink(url: string) {
    return this.router.navigateByUrl(url);
  }

  //============ Guarda un elemento en localstorage ================
  /**
   * @function saveInLocalStorage
   * @description Guarda un elemento en localStorage.
   * @param {string} key - La clave bajo la cual se almacenará el valor.
   * @param {any} value - El valor a almacenar.
   * @return {void}
   */
  saveInLocalStorage(key: string, value: any) {
    return localStorage.setItem(key, JSON.stringify(value));
  }

  //============ Obtiene un elemento desde localstorage ================
  /**
   * @function getFromLocalStorage
   * @description Obtiene un elemento de localStorage.
   * @param {string} key - La clave del elemento a recuperar.
   * @return {any} - El valor almacenado en localStorage o null si no existe.
   */
  getFromLocalStorage(key: string) {
    return JSON.parse(localStorage.getItem(key));
  }
}
