import { inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, CanActivate, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { FirebaseService } from '../services/firebase.service';
import { UtilsService } from '../services/utils.service';

@Injectable({
  providedIn: 'root'
})
/**
 * @class AuthGuard
 * @description Guarda que controla el acceso a las rutas basándose en la autenticación del usuario.
 */
export class AuthGuard implements CanActivate {

  firebaseSvc = inject(FirebaseService);
  utilsSvc = inject(UtilsService);

  /**
   * @function canActivate
   * @description Verifica si el usuario está autenticado. Si el token de autenticación es válido, permite el acceso a la ruta; de lo contrario, redirige a la página de autenticación.
   * @param {ActivatedRouteSnapshot} route - La ruta que se intenta activar.
   * @param {RouterStateSnapshot} state - El estado de la ruta que se intenta activar.
   * @return {Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree} - Devuelve un valor booleano o un árbol de URL para determinar si se puede activar la ruta.
   */
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    let user = localStorage.getItem('user');

    return new Promise((resolve) => {
      this.firebaseSvc.getAuth().onIdTokenChanged((auth) => {
        if (auth) {
          if (user) resolve(true);
        } else {
          this.utilsSvc.routerLink('/auth');
          resolve(false);
        }
      });
    });
  }
}
