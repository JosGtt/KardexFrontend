import { Component, OnInit, Inject } from '@angular/core';
import { MatDialog } from  '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBarRef } from '@angular/material/snack-bar'
import { MatBottomSheetRef } from '@angular/material/bottom-sheet'
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet'
import { MatBottomSheet } from '@angular/material/bottom-sheet'
import { MatFormField } from '@angular/material/form-field';
import { MatSnackBar } from '@angular/material/snack-bar';

interface SiapMessage {
  title?: string;
  message: string;
  iconImage?: string;
  icon?: string;
  iconSiap?: string;
}
interface SiapMessageDialog {
  title?: string;
  message: string;
}
@Component({
  selector: 'app-msg-siap',
  templateUrl: './msg-siap.component.html',
  styleUrls: ['./msg-siap.component.css']
})
export class MsgSiapComponent implements OnInit {
  constructor(public dialog?: MatDialog) {}

  ngOnInit() {}

  /**
     * Muestra un mensaje de error debajo del MatInput siempre y cuando este tenga el widget MatFormField
     * @author Josue
     * @param formField MatFormField Widget donde se mostrará el mensaje
     * @param message Mensaje que se mostrará en la parte inferior
     * @example new MsgSiap().setErrorInput(this.ffCodigo, MsgSiapDefault.REQUIRED); => Marca como warning el componente y muestra un mensaje
     * @example new MsgSiap().setErrorInput(this.ffCodigo, ''); => Limpia el warning del componente
     * @example new MsgSiap().setErrorInput(this.ffCodigo); => Marca como warning el componente
     * @deprecated 2018-08-27 El uso de este método ya no es necesario ya que se logró validar de otra forma
     */
    public setErrorInput (formField: MatFormField, message?: string) {
      if (message === undefined || message === null) {
        // message = 'Este campo es obligatorio';
        message = '*';
      }
      if (message) {
        formField.color = 'warn';
        formField.hideRequiredMarker = true;
        formField.hintLabel = message;
      } else {
        formField.color = 'primary';
        formField.hideRequiredMarker = false;
        formField.hintLabel = '';
      }
  }
  /**
   * Equivale a un Toast en Android
   * @param snbMessage Componente MatSnackBar
   * @param message Mensaje a mostrar
   * @param duration Duración en pantalla (Default: 3000)
   * @param textButton Texto que se mostrará en el boton
   * @param actionButtonPress Acción que se ejecutará al presionar el boton
   */
  public msgSnackBar(snbMessage: MatSnackBar, message: string, duration?: number, textButton?: string, actionButtonPress?): void {
    const snbm = snbMessage.open(message, textButton ? textButton : 'OK', {
        duration: duration ? duration : 3000
    });
    if (actionButtonPress) {
      snbm.onAction().subscribe(actionButtonPress);
    }
  }
  public msgSnackBarSelectionOption(snbMessage: MatSnackBar, message: string, duration?: number, action?) {
    // tslint:disable-next-line: no-use-before-declare
    const snackBarRef = snbMessage.openFromComponent(SnackCheckBoxComponent, { duration: 10000 });
    snackBarRef.instance.snackBarRefCheckComponent = snackBarRef;
    // console.log(snackBarRef.afterDismissed().subscribe(action));
    snackBarRef.onAction().subscribe(() => {
      console.log('se cierra');
    });
  }

  /**
   * Mensaje simple
   * @author Josue
   * @param siapMessage
   */
  public msg(siapMessage: SiapMessage): void {
    // tslint:disable-next-line: no-use-before-declare
    const dialogRef = this.dialog.open(DialogMessage, {
      // width: '500px',
      disableClose: false,
      data: siapMessage
    });
  }

  /**
   * Mensage con 2 opciones, si se le envía el parámetro actionButtonPrimary entonces retornará un valor booleano. False cuando se haga click en cancelar y True en caso contrario
   * @author Josue
   * @param title
   * @param message
   * @param textButtonPrimary
   * @param actionButtonPrimary
   */
  public msgDialog(siapMessageDialog: SiapMessageDialog, textButtonPrimary: string, actionButtonPrimary?): void {
    // tslint:disable-next-line: no-use-before-declare
    const dialogRef = this.dialog.open(DialogOptions, {
      // width: '500px',
      disableClose: true,
      data: {
        title: siapMessageDialog.title,
        message: siapMessageDialog.message,
        textButtonPrimary: textButtonPrimary
      }
    });
    if (actionButtonPrimary !== undefined) {
      dialogRef.afterClosed().subscribe(actionButtonPrimary);
    }
  }
  /**
   * Mensaje personalizado
   * @author Josue
   * @param classDialog Componente que se visualizará como diálogo
   * @param data Objeto con los parámetros para el diálogo
   * @param actionDialogClose Método que se ejecutará al cerrar el dialogo
   * @param disableClose Define si es posible cerrar la ventana con un click fuera de ella
   * @param fullWindowRight Define si la pantalla se ira a la derecha ocupando el maximo posible
   * @param fullWindowLeft Define si la pantalla se ira a la izquierda ocupando el maximo posible
   */
  public msgCustom(classDialog, data: Object, actionDialogClose?, disableClose?: boolean, fullWindowRight?: boolean, fullWindowLeft?: boolean): void {
    disableClose = disableClose === undefined;
    const dialogRef = this.dialog.open(classDialog, {
      // width: '500px',
      width: (fullWindowRight === undefined ? (fullWindowLeft === undefined ? '' : '100%') : '99%'),
      height: (fullWindowRight === undefined ? (fullWindowLeft === undefined ? '' : '100%') : '100%'),
      position: (fullWindowRight === undefined ? (fullWindowLeft === undefined ? {} : { top: '0', right: '0', bottom: '0' }) : { top: '0', right: '0', bottom: '0' }),
      disableClose: disableClose,
      data: data
    });
    if (actionDialogClose !== undefined) {
      dialogRef.afterClosed().subscribe(actionDialogClose);
    }
  }

  public  dialogSelectionOption(btsDialogSelect: MatBottomSheet, title: string, arrOptions: Array<any>, actionPressOption?) {
    // tslint:disable-next-line: no-use-before-declare
    const dialog = btsDialogSelect.open(DialogSelectionOptions, {
      data: {title: title, options: arrOptions},
    });
    if (actionPressOption !== undefined) {
      dialog.afterDismissed().subscribe(actionPressOption);
    }
  }
}


@Component({
  // tslint:disable-next-line: component-selector
  selector: 'snack-check-box',
  template: `
    <section style='text-align: center'>
      <span>Debe refrescar la página para aplicar los cambios</span>
      <button style='margin-left: 1em; color: #6c88d6; font-weight: bold;' mat-button (click)="onSubmit()">Refrescar</button>
      <button style='color: #d66c6c; font-weight: bold;' mat-button (click)="onCancel()">Refrescar después</button>
    </section>
  `
})
export class SnackCheckBoxComponent {
  public snackBarRefCheckComponent: MatSnackBarRef<SnackCheckBoxComponent>;
  public onCancel() {
    alert('clicked option 1');
    this.snackBarRefCheckComponent.dismiss();
  }

  public onSubmit() {
    alert('clicked option 2');
    this.snackBarRefCheckComponent.dismiss();
  }
}


/**
 * Dialog para mensajes simples
 * @author Josue
 */
import { ActivatedRoute, Router } from '@angular/router';
// import { SiapConfigDefault } from '../siap.config.default';
import { SiapConfigDefault } from '../../tool/siap.config.default';
import { Tools} from '../../tool/tools';
import { ObjectLinkSiapMessage } from '../../tool/siap-model';
import { EventEmitter } from 'events';
@Component({
  // tslint:disable-next-line:component-selector
  selector: 'dialog-message',
  templateUrl: 'dialog-message.html',
  providers: []
})
// tslint:disable-next-line:component-class-suffix
export class DialogMessage implements OnInit {
  public loading = false;
  public objLink: ObjectLinkSiapMessage;
  constructor(public dialogRef: MatDialogRef<DialogMessage>, @Inject(MAT_DIALOG_DATA) public data: any, private router: Router) { }

  ngOnInit(): void {
    this.objLink = Tools.ngConvertLinkSiapToLinkObject(this.data.message);
    this.data.message = Tools.ngIdentificarCodigoFuente(this.objLink.real_message);
    this.data.messageCopy = this.objLink.real_message;
    this.data.messageLink = this.objLink.link_message;
  }
  onPressLink() {
    // TODO Sergio Ver mas adelante
    // this.router.navigate([SiapConfigDefault.PATH_SERVER_ROUTES + '/' + this.objLink.program, this.objLink.id_session, this.objLink.almacen, this.objLink.tipo]);
    
    this.dialogRef.close();
  }
}


/**
 * Dialog que aparece en el footer (Normalmente se lo utilizará para impresiones)
 * @author Josue
 * @date 2018-08-15
 */
@Component({
  // tslint:disable-next-line:component-selector
  selector: 'dialog-selection-options',
  templateUrl: 'dialog-selection-options.html',
})
// tslint:disable-next-line:component-class-suffix
export class DialogSelectionOptions {
  constructor(private bottomSheetRef: MatBottomSheetRef<DialogSelectionOptions>, @Inject(MAT_BOTTOM_SHEET_DATA) public data: any) {
    this.data.options.forEach(row => {
      if (row.descrip.toLowerCase().indexOf('excel') !== -1) {
        row.iconSiap = 'excel';
      } else if (row.descrip.toLowerCase().indexOf('pdf') !== -1) {
        row.iconSiap = 'pdf';
      } else if (row.descrip.toLowerCase().indexOf('texto') !== -1) {
        row.iconSiap = 'txt';
      } else if (row.descrip.toLowerCase().indexOf('word') !== -1) {
        row.iconSiap = 'word';
      } else if (row.descrip.toLowerCase().indexOf('imprimir') !== -1 || row.descrip.toLowerCase().indexOf('impresión') !== -1) {
        row.iconSiap = 'pdf';
      }
    });
  }

  openLink(event: MouseEvent, option): void {
    this.bottomSheetRef.dismiss({optionSelected: option});
    event.preventDefault();
  }
}


/**
 * Dialog para mensajes con dos opciones
 * @author Josue
 */
@Component({
  // tslint:disable-next-line:component-selector
  selector: 'dialog-selection',
  templateUrl: 'dialog-selection.html',
  providers: []
})
// tslint:disable-next-line:component-class-suffix
export class DialogOptions implements OnInit {
  public loading = false;
  public objLink: ObjectLinkSiapMessage;
  constructor(public dialogRef: MatDialogRef<DialogMessage>, @Inject(MAT_DIALOG_DATA) public data: any, private router: Router) { }

  ngOnInit(): void {

  }
  onPressConfirm() {
    this.dialogRef.close(true);
  }
  onPressCancel() {
    this.dialogRef.close(false);
  }
}
export class MsgSiapDefault {
  public static INFO = 'Información';
  public static ERROR = 'Error';
  public static ALERT = 'Alerta';
  public static REQUIRED = 'Este campo es obligatorio';
}
