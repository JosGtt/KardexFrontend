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
//import { TablaUnidad } from '../../interfaces/tabla-unidad'
import { ToastrService } from 'ngx-toastr';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { CrearUsuario } from 'src/app/interfaces/crear-usuario';


export interface expedido {
  id: number,
  exp: string
}
@Component({
  // tslint:disable-next-line:component-selector
  selector: 'dialog-editar-usuario',
  templateUrl: './dialog-editar-usuario.html',
  styleUrls: ['./dialog-editar-usuario.css']
  //providers: [SiapHttpService]
})
// tslint:disable-next-line:component-class-suffix
export class DialogEditarUsuario implements OnInit {
  public loading = false;
  // public objSistema: ObjectSistema;
  // public validator = new SiapValidator();

  
  public arrExpedido = new Array<expedido>();
  public arrTipoUsuario = [{id: 1, tipo: "Estandar"}, {id: 2, tipo: "Administrador"}];
  public datosUsuario : CrearUsuario = {nombre: "", paterno:"", materno:"", usuario:"", password: "", tipoUsuario:"", exp:"", ci:""};
  // El 1 es de tipo Estandar y el 2 es Administrador
  public sw_admin = 1;
  public cedula = "";
  /* Eliminar*/
  public columnaUnidad: any;
  public arrayUnidad: any;
    /* Eliminar de arriba*/

  public maxLenghtTxtCodigo = 6;
  public maxLenghtTxtDescrip = 30;
  // public maxLenghtTxtRestric = 15;
  public formUsuario: FormGroup;

  @ViewChildren(MatInput) arrTxt: QueryList<MatInput>;
// @ViewChild(SiapGridSelection) dgImpuestos: SiapGridSelection;
  constructor(public dialogRef: MatDialogRef<DialogEditarUsuario>,
              @Inject(MAT_DIALOG_DATA) public data: any,
             // private service: SiapHttpService,
              public snbMensaje: MatSnackBar,
              private fb: FormBuilder,
              private servicio: ConeccionServicioService,
              private toastr: ToastrService)
               {
    this.formUsuario = this.fb.group({
      nombre: new FormControl("", Validators.required),
      paterno: new  FormControl("", Validators.required),
      materno: new FormControl("", Validators.required),
      //usuario: new FormControl("", Validators.required),
      //password: new FormControl("", Validators.required),
      tipoUsuario: new FormControl("", Validators.required),
      exp: new FormControl("", Validators.required),
      ci:new FormControl("", Validators.required)
    });
  }

  ngOnInit(): void {     
    
    this.arrExpedido.push({id:1, exp:'LP'});
    this.arrExpedido.push({id:2, exp:'CH'});
    this.arrExpedido.push({id:3, exp:'OR'});
    this.arrExpedido.push({id:4, exp:'PT'});
    this.arrExpedido.push({id:5, exp:'TJ'});
    this.arrExpedido.push({id:6, exp:'SC'});
    this.arrExpedido.push({id:7, exp:'BE'});
    this.arrExpedido.push({id:8, exp:'PN'});
    this.arrExpedido.push({id:9, exp:'CB'});

    //  this.formUsuario.get('idUsuario').setValue(this.data.idUsuario);
    this.formUsuario.get('paterno').setValue(this.data.paterno);
    this.formUsuario.get('materno').setValue(this.data.materno);
    this.formUsuario.get('nombre').setValue(this.data.nombre);
    this.formUsuario.get('ci').setValue(this.data.ci);
    this.cedula = this.formUsuario.get('ci').value;
    this.formUsuario.get('ci').disable();
    
    this.formUsuario.get('exp').setValue(this.data.exp);

    if (this.data.tipoUsuario == "Estandar"){
      this.sw_admin = 1;
      this.formUsuario.get('tipoUsuario').setValue(this.sw_admin);
    } else {
      this.sw_admin = 2;
      this.formUsuario.get('tipoUsuario').setValue(this.sw_admin);
    }
  }
  public cargarDatos(): void {
    //  this.service.callService(this, 'datosformUsuario', [this.data.id], this.cargarDatosFn);
  }

 public grabar(): void {
    console.log(this.formUsuario.value);
    if (this.formUsuario.invalid) {
        this.toastr.warning('No selecciono ningun dato', 'Error');
      return;
    }
    this.datosUsuario.paterno = this.formUsuario.get('paterno').value;
    this.datosUsuario.materno =  this.formUsuario.get('materno').value;
    this.datosUsuario.nombre =  this.formUsuario.get('nombre').value;
    this.datosUsuario.ci = this.cedula;
    this.datosUsuario.tipoUsuario = this.formUsuario.get('tipoUsuario').value;
    this.datosUsuario.exp = this.formUsuario.get('exp').value;

    //this.toastr.show('Falta completar el API... en proceso de desarrollo', 'Mensaje');
    this.servicio.actualizarUsuario(this.datosUsuario).subscribe((userFromApi: any)=>
    {
        console.log("Entra en la respuesta del Update");
        console.log(userFromApi);
        this.onCancelarClick(userFromApi = 1 ? 1 : 2, userFromApi);

    }, error =>console.error(error));
  }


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
