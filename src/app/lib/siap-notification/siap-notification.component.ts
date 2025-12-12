import { Component, OnInit, Input } from '@angular/core';
import { SiapAnimationNotification } from './siap.animations';
import { SiapAnimationNotificationCentro } from './siap.animations';

@Component({
  selector: 'app-siap-notification',
  templateUrl: './siap-notification.component.html',
  styleUrls: ['./siap-notification.component.css'],
  animations: [SiapAnimationNotification]
})
export class SiapNotificationComponent implements OnInit {
  @Input() title = 'Notificación';
  @Input() message = '';
  @Input() time = 5000;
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
