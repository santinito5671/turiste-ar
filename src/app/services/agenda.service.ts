import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable } from 'rxjs';
import { AgendaItem } from '../models/agenda-item.model';

@Injectable({
  providedIn: 'root'
})
export class AgendaService {
  constructor(private firestore: AngularFirestore) {}

  // Método para agregar un elemento a la agenda
  /**
   * @function addAgendaItem
   * @description Agrega un nuevo elemento a la agenda para un usuario específico.
   * @param {string} userId - El ID del usuario que agrega la cita.
   * @param {string} lugar - El lugar de la cita.
   * @param {string} fecha - La fecha de la cita.
   * @return {Promise<void>} - Una promesa que se resuelve cuando el elemento ha sido agregado.
   */
  addAgendaItem(userId: string, lugar: string, fecha: string): Promise<void> {
    const id = this.firestore.createId(); // Genera un ID único
    return this.firestore.collection('agenda').doc(id).set({ id, userId, lugar, fecha });
  }

  // Método para obtener los elementos de la agenda
  /**
   * @function getAgendaItems
   * @description Obtiene los elementos de la agenda para un usuario específico.
   * @param {string} userId - El ID del usuario cuyos elementos de la agenda se desean obtener.
   * @return {Observable<AgendaItem[]>} - Un observable que emite los elementos de la agenda.
   */
  getAgendaItems(userId: string): Observable<AgendaItem[]> {
    return this.firestore.collection<AgendaItem>('agenda', ref => ref.where('userId', '==', userId)).valueChanges();
  }

  // Método para eliminar un elemento de la agenda
  /**
   * @function deleteAgendaItem
   * @description Elimina un elemento de la agenda según su ID.
   * @param {string} id - El ID del elemento que se desea eliminar.
   * @return {Promise<void>} - Una promesa que se resuelve cuando el elemento ha sido eliminado.
   */
  deleteAgendaItem(id: string): Promise<void> {
    return this.firestore.collection('agenda').doc(id).delete();
  }
}
