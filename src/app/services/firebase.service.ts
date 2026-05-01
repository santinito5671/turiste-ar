import { Injectable, inject } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, sendPasswordResetEmail } from 'firebase/auth';
import { User } from '../models/user.model';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { getFirestore, setDoc, doc, getDoc } from '@angular/fire/firestore';
import { UtilsService } from './utils.service';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  auth = inject(AngularFireAuth);
  firestore = inject(AngularFirestore);
  utilsSvc = inject(UtilsService);

  //===================== Autenticación ======================
  /**
   * @function getAuth
   * @description Obtiene la instancia de autenticación de Firebase.
   * @return {Auth} - La instancia de autenticación de Firebase.
   */
  getAuth() {
    return getAuth();
  }

  //===================== Acceder ======================
  /**
   * @function signIn
   * @description Inicia sesión con el usuario proporcionado.
   * @param {User} user - El objeto de usuario que contiene email y password.
   * @return {Promise<UserCredential>} - Promesa que resuelve en las credenciales del usuario.
   */
  signIn(user: User) {
    return signInWithEmailAndPassword(getAuth(), user.email, user.password);
  }

  //===================== Crear Usuario ======================
  /**
   * @function sihnUp
   * @description Crea un nuevo usuario con el email y password proporcionados.
   * @param {User} user - El objeto de usuario que contiene email y password.
   * @return {Promise<UserCredential>} - Promesa que resuelve en las credenciales del nuevo usuario.
   */
  sihnUp(user: User) {
    return createUserWithEmailAndPassword(getAuth(), user.email, user.password);
  }

  //===================== Actualizar Usuario ======================
  /**
   * @function updateUser
   * @description Actualiza el perfil del usuario actual.
   * @param {string} displayName - El nuevo nombre para mostrar del usuario.
   * @return {Promise<void>} - Promesa que se resuelve cuando se actualiza el perfil.
   */
  updateUser(displayName: string) {
    return updateProfile(getAuth().currentUser, { displayName });
  }

  //===================== Enviar email para restablecer contraseña ======================
  /**
   * @function sendRecoveryEmail
   * @description Envía un correo electrónico para restablecer la contraseña.
   * @param {string} email - El correo electrónico del usuario para el que se enviará el correo.
   * @return {Promise<void>} - Promesa que se resuelve cuando se envía el correo.
   */
  sendRecoveryEmail(email: string) {
    return sendPasswordResetEmail(getAuth(), email);
  }

  //===================== Cerrar Sesión ======================
  /**
   * @function signOut
   * @description Cierra la sesión del usuario actual y redirige a la página de autenticación.
   * @return {void}
   */
  signOut() {
    getAuth().signOut();
    localStorage.removeItem('user');
    this.utilsSvc.routerLink('/auth');
  }

  //===================== Base de Datos ======================

  //===================== Setear un documento ======================
  /**
   * @function setDocument
   * @description Establece un documento en la colección especificada.
   * @param {string} path - La ruta del documento en la base de datos.
   * @param {any} data - Los datos a almacenar en el documento.
   * @return {Promise<void>} - Promesa que se resuelve cuando el documento se establece.
   */
  setDocument(path: string, data: any) {
    return setDoc(doc(getFirestore(), path), data);
  }

  //===================== Obtener un documento ======================
  /**
   * @function getDocument
   * @description Obtiene un documento de la colección especificada.
   * @param {string} path - La ruta del documento a obtener.
   * @return {Promise<any>} - Promesa que resuelve en los datos del documento.
   */
  async getDocument(path: string) {
    return (await getDoc(doc(getFirestore(), path))).data();
  }
}
