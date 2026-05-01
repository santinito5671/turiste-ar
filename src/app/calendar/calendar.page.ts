import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, AlertController } from '@ionic/angular';
import { AgendaService } from '../services/agenda.service';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.page.html',
  styleUrls: ['./calendar.page.scss'],
})
export class CalendarPage implements OnInit {
  selectedDate: string;
  lugar: string;
  userId: string = 'defaultUserId'; // Cambiar por el ID del usuario actual si usas autenticación

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private agendaService: AgendaService,
    private location: Location  // Añadimos Location para la lógica de "volver"
  ) {}
/**
 * @function ngOnInit
 * @description Se ejecuta al inicializar el componente, suscribiéndose a los parámetros de la consulta para obtener el 'lugar'.
 * @return {void}
 */
ngOnInit() {
  this.route.queryParams.subscribe(params => {
    if (params['lugar']) {
      this.lugar = params['lugar'];
      console.log('Lugar recibido:', this.lugar);
    }
  });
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
 * @function onDateChange
 * @description Maneja el cambio de fecha al seleccionar una nueva fecha.
 * @param {any} event - El evento que contiene la nueva fecha seleccionada.
 * @return {void}
 */
onDateChange(event: any) {
  this.selectedDate = event.detail.value;
}

/**
 * @function confirmDate
 * @description Confirma la fecha seleccionada y guarda la información en la agenda.
 * Si no hay fecha seleccionada, muestra un mensaje de error.
 * @async
 * @return {Promise<void>}
 */
async confirmDate() {
  if (this.selectedDate) {
    try {
      await this.agendaService.addAgendaItem(this.userId, this.lugar, this.selectedDate);
      const alert = await this.alertCtrl.create({
        header: 'Fecha Confirmada',
        message: 'Listo,se guardo en tu agenda. Que la pases bien!',
        buttons: ['OK']
      });
      await alert.present();
      this.navCtrl.navigateBack('/home'); // Redirecciona de vuelta al inicio
    } catch (error) {
      console.error('Error al guardar en la agenda:', error);
    }
  } else {
    const alert = await this.alertCtrl.create({
      header: 'Error',
      message: 'Por favor, selecciona una fecha.',
      buttons: ['OK']
    });
    await alert.present();
  }
}
}