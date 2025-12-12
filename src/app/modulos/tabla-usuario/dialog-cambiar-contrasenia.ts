// import { SiapHttpService } from 'src/app/libs/service/siap-http.service';
import { OnInit, Inject, ViewChild, Component, ViewChildren, QueryList } from '@angular/core';

// import { ObjectSistema } from 'src/app/libs/tools/siap-model';
//import { SiapGridSelection } from 'src/app/libs/components/siap-grid-selection/siap-grid-selection.component';
//import { SiapValidator } from 'src/app/libs/tools/siap.validator';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from  '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { ToastrService } from 'ngx-toastr';


export interface DatosContrasenia {
    idUsuario: string,
    contrasenia: string   
}
@Component({
  // tslint:disable-next-line:component-selector
  selector: 'dialog-cambiar-contrasenia',
  templateUrl: './dialog-cambiar-contrasenia.html',
  styleUrls: ['./dialog-cambiar-contrasenia.css']
  //providers: [SiapHttpService]
})
// tslint:disable-next-line:component-class-suffix
export class DialogCambiarContrasenia implements OnInit {
  public loading = false;
  
  public columnaUnidad: any;
  public arrayUnidad: any;
  public ci = "";
    /* Eliminar de arriba*/

  public datosContrasenia : DatosContrasenia = { idUsuario:  "", contrasenia: ""};

  public maxLenghtTxtCodigo = 6;
  public maxLenghtTxtDescrip = 30;
  // public maxLenghtTxtRestric = 15;
  public formUsuario: FormGroup;

  @ViewChildren(MatInput) arrTxt: QueryList<MatInput>;
// @ViewChild(SiapGridSelection) dgImpuestos: SiapGridSelection;
  constructor(public dialogRef: MatDialogRef<DialogCambiarContrasenia>,
              @Inject(MAT_DIALOG_DATA) public data: any,
             // private service: SiapHttpService,
              public snbMensaje: MatSnackBar,
              private fb: FormBuilder,
              private servicio: ConeccionServicioService,
              private toastr: ToastrService)
               {
    this.formUsuario = this.fb.group({
      idUsuario: new FormControl(''),
      paterno: new FormControl({value: '', disabled: true}),
      materno: new FormControl({value: '', disabled: true}),
      nombre: new FormControl({value: '', disabled: true}),
      idUnidad: new FormControl({value:'', disabled: true}),
      login: new FormControl({value:'', disabled: true}),
      ci: new FormControl(""),
      contraseniaNueva: new FormControl('', [Validators.required])
    });
  }

  ngOnInit(): void {
    
    /*paterno: this.dgTablaKardexUsuario.getSelectedItem()[0].ap_paterno,
    materno: this.dgTablaKardexUsuario.getSelectedItem()[0].ap_materno,
    nombre: this.dgTablaKardexUsuario.getSelectedItem()[0].nombre,
    ci: this.dgTablaKardexUsuario.getSelectedItem()[0].ci,
    exp: this.dgTablaKardexUsuario.getSelectedItem()[0].expedido,
    login: this.dgTablaKardexUsuario.getSelectedItem()[0].login
    */
    // this.formUsuario.get('idUsuario').setValue(this.data.idUsuario);
    this.formUsuario.get('paterno').setValue(this.data.paterno);
    //this.formUsuario.get('paterno').disable;
    this.formUsuario.get('materno').setValue(this.data.materno);
    this.formUsuario.get('nombre').setValue(this.data.nombre);
    this.formUsuario.get('login').setValue(this.data.login);
    this.formUsuario.get("ci").setValue(this.data.ci);
  }
  public cargarDatos(): void {
    //  this.service.callService(this, 'datosformUsuario', [this.data.id], this.cargarDatosFn);
  }
 /* public cargarDatosFn(self: this, re) {
    if (re) {
      self.formUsuario.get('codigo').setValue(re.codigo);
      self.formUsuario.get('descrip').setValue(re.descrip);
    }
  }*/
 public grabar(): void {
    console.log(this.formUsuario.value);
    if (this.formUsuario.invalid) {
        this.toastr.warning('No escribio la nueva contraseña', 'Error');
      return;
    }

    /*console.log("Estos son os datos recibidos del otro lado");

    this.datosContrasenia.idUsuario =  this.formUsuario.get('idUsuario').value;
    this.datosContrasenia.contrasenia = this.formUsuario.get('contraseniaNueva').value;

    console.log("Datos de la nueva contrasenia ");
    console.log(this.datosContrasenia );

    console.log(this.data.idUsuario);*/

    this.servicio.actualizarContrasenia(this.formUsuario.value).subscribe((userFromApi: any)=>
    {
        console.log("Entra en la respuesta del Update");
        console.log(userFromApi);
      this.onCancelarClick(userFromApi = 1 ? 1 : 2, userFromApi);

    }, error =>console.error(error));
  }

  
  /*public grabarFn(self: this, re) {
    if (re) {
      self.onCancelarClick(self.data.id ? 2 : 1, re.id);
    }
  }*/

  /**
   * Acción al cerrar el diálogo
   * @param opcAction 1: Adicionar, 2: Modificar
   * @param id
   */
  public onCancelarClick(opcAction: number, id?: number): void {
    this.dialogRef.close({opcAction: opcAction, id: id});
  }

  public getErrorMessages(campo: string) {
    let message = '';
    if (this.formUsuario.get(campo).hasError('required')) {
      message = 'Éste es un campo obligatorio';
    }
    return message;
  }
}
