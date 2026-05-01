import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AgendaService } from '../services/agenda.service';
import { Observable } from 'rxjs';
import { AgendaItem } from '../models/agenda-item.model';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-citas',
  templateUrl: './citas.page.html',
  styleUrls: ['./citas.page.scss'],
})
export class CitasPage implements OnInit {
  agendaItems: Observable<AgendaItem[]>;

  constructor(
    private agendaService: AgendaService,
    private alertCtrl: AlertController,
    private location: Location 
  ) {}

  /**
   * @function ngOnInit
   * @description Se ejecuta al inicializar el componente, obteniendo los elementos de la agenda para un usuario por defecto.
   * @return {void}
   */
  ngOnInit() {
    this.agendaItems = this.agendaService.getAgendaItems('defaultUserId'); // Cambiar según autenticación
  }

  /**
   * @function Volver
   * @description Regresa a la página anterior utilizando la ubicación.
   * @return {void}
   */
  Volver() {
    this.location.back();
  }

  /**
   * @function deleteAgendaItem
   * @description Muestra un alerta de confirmación para borrar un ítem de la agenda. Si el usuario confirma, se procede a borrar el ítem.
   * @param {string} id - El identificador del ítem de la agenda a borrar.
   * @async
   * @return {Promise<void>}
   */
  async deleteAgendaItem(id: string) {
    const alert = await this.alertCtrl.create({
      header: 'Borrar cita',
      message: '¿Borrar cita?',
      buttons: [
        {
          text: 'No',
          role: 'cancel',
        },
        {
          text: 'Sí',
          handler: () => {
            this.agendaService.deleteAgendaItem(id).then(() => {
              console.log('Cita borrada');
            });
          },
        },
      ],
    });
    await alert.present();
  }
}
