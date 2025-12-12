import { Component, OnInit, Input } from '@angular/core';
import { SiapAnimationNotificationCentro } from './sedeges.animations';


@Component({
  selector: 'app-sedeges-notificacion-central',
  templateUrl: './sedeges-notificacion-central.component.html',
  styleUrls: ['./sedeges-notificacion-central.component.css'],
  animations: [SiapAnimationNotificationCentro]
})
export class SedegesNotificacionCentralComponent implements OnInit {

  @Input() title = 'Notificación';
  @Input() message = '';
  @Input() time = 8000;
  public visible = false;
  constructor() { }

  public ngOnInit() {
    this.iniciarRetardo();
  }
  public onBackPressed() {
    this.visible = false;
  }
  public async iniciarRetardo() {
    await this.sleep(this.time);
    this.visible = false;
  }
  public sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  public open(title: string, message: string) {
    if (title) {
      this.title = title;
    }
    this.message = message;
    this.visible = true;
    this.iniciarRetardo();
  }

}
