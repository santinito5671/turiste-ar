import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { User } from 'src/app/models/user.model';
import { FirebaseService } from 'src/app/services/firebase.service';
import { UtilsService } from 'src/app/services/utils.service';


@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
})
export class ForgotPasswordPage implements OnInit {

  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
  })

  firebaseSvc = inject(FirebaseService);
  utilsSvc = inject(UtilsService)

 /**
   * @function ngOnInit
   * @description Método de ciclo de vida que se ejecuta al inicializar el componente.
   */
 ngOnInit() {
}

/**
 * @function submit
 * @description Envía un correo de recuperación de contraseña si el formulario es válido. Muestra un mensaje de éxito o error según el resultado.
 * @return {Promise<void>} - Una promesa que se resuelve cuando se completa el proceso de envío del correo.
 */
async submit() {
  if (this.form.valid) {
    const loading = await this.utilsSvc.loading();
    await loading.present();

    this.firebaseSvc.sendRecoveryEmail(this.form.value.email).then(res => {
      this.utilsSvc.presentToast({
        message: 'Correo enviado con éxito',
        duration: 1500,
        color: 'primary',
        position: 'middle',
        icon: 'mail-outline'
      });

      this.utilsSvc.routerLink('/auth');
      this.form.reset();
    }).catch(error => {
      console.log(error);

      this.utilsSvc.presentToast({
        message: error.message,
        duration: 2500,
        color: 'primary',
        position: 'middle',
        icon: 'alert-circle-outline'
      });
    }).finally(() => {
      loading.dismiss();
    });
  }
}
}