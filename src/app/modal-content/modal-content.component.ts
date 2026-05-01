import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'modal-content',
  templateUrl: 'modal-content.component.html',
  styleUrls: ['modal-content.component.scss'],
})
export class ModalContentComponent {
  @Input() places: any[] = [];

  constructor(private modalCtrl: ModalController) {}

  dismiss() {
    this.modalCtrl.dismiss();
  }

  selectPlace(place: any) {
    this.modalCtrl.dismiss(place);
  }
}
