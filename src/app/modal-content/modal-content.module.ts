import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ModalContentComponent } from './modal-content.component';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule],
  declarations: [ModalContentComponent],
  exports: [ModalContentComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ModalContentComponentModule {}
