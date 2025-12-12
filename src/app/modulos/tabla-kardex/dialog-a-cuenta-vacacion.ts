import { OnInit, Inject, ViewChild, Component, ViewChildren, QueryList } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from  '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
/*import { TablaUnidad } from '../../interfaces/tabla-unidad'*/
import { ToastrService } from 'ngx-toastr';
import { Tools } from '../../tool/tools';
import { MsgSiapComponent } from 'src/app/lib/msg-siap/msg-siap.component';

export interface Gestion {
    id: number,
    gestion: number
}

export interface dialogData{
  corresponde: number;
  a_cuenta_queda: number;
}
  

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'dialog-a-cuenta-vacacion',
  templateUrl: './dialog-a-cuenta-vacacion.html',
  styleUrls: ['./dialog-a-cuenta-vacacion.css']
  //providers: [SiapHttpService]
})
// tslint:disable-next-line:component-class-suffix
export class DialogACuentaVacacion implements OnInit {
  public loading = false;
  // public objSistema: ObjectSistema;
  // public validator = new SiapValidator();
  public arrGestionesS = new Array<Gestion>();
  public arrGestion = new Array<Number>();
  public formDatosVacacion: FormGroup;
  public ngCorresponde = 0;

  @ViewChildren(MatInput) arrTxt: QueryList<MatInput>;
// @ViewChild(SiapGridSelection) dgImpuestos: SiapGridSelection;
  constructor(public dialogRef: MatDialogRef<DialogACuentaVacacion >,
              @Inject(MAT_DIALOG_DATA) public data: any,
             // private service: SiapHttpService,
              public snbMensaje: MatSnackBar,
              private fb: FormBuilder,
              private servicio: ConeccionServicioService,
              private toastr: ToastrService,
              public dialog: MatDialog)
            {
                this.formDatosVacacion = this.fb.group({
                //id : new FormControl('', [Validators.required]),
                fecha_solicitud: new FormControl('', [Validators.required]),
                total_dias: new FormControl('', [Validators.required]),
                gestion: new FormControl(this.data.gestionEscoger, [Validators.required]),
                fecha_del: new FormControl('', [Validators.required]),
                fecha_hasta: new FormControl('', [Validators.required]),
                fecha_incorporacion: new FormControl('', [Validators.required]),
                ci: new FormControl(this.data.ci, [Validators.required])
                //item: new FormControl('')
                });

                this.validarTotalDias();
  }
  /** 
   * 
   * 
      item: 
      id: 
      corresponde: 
      ci: 
      queda_f: 
      queda_i: 
      a_cuenta_i: 
      a_cuenta_f: 

      // Recordatorio 
      // Total dias no puede ser mayor a a_cuenta inicial o a_cuenta final
   * 
  */

  ngOnInit(): void {    
    /*this.formDatosVacacion.get('item').setValue(this.data.item);
    this.formDatosVacacion.get('id').setValue(this.data.id);*/
    this.arrGestion.push(this.data.gestion_i);
    this.arrGestion.push(this.data.gestion_f);

    this.arrGestionesS.push({id:1, gestion:this.data.gestion_i});
    this.arrGestionesS.push({id:2, gestion:this.data.gestion_f});
    
    /*console.log("Dato de la ci " + this.data.ci);
    console.log("Array gestiones");
    console.log(this.arrGestion);*/
    
    this.dialog.open(DialogACuentaVacacionValidacion);
    

    //this.formDatosVacacion.get('fecha_solicitud').setValue(Tools.stringToDate((this.formDatosVacacion.get('fecha_solicitud'), 1)));

    /*new MsgSiapComponent(this.dialog).msgDialog({message: '¿Seleccione una gestion en el cuadro de dialogo?'}, 'si', action => {
      if (action) {
        // this.anular(this.dgDeudaPersona.getSelectedItem()[0].id);
        console.log("Escogio si");
      }
    });*/
    // console.log(this.formDatosVacacion.value);

   /*  for (let i = 1; i <= 50; i++){  
       this.arrGestionesS.push({id:i, gestion:i});
    }*/
    /* this.formDatosVacacion.get('nroCarpeta').setValue(this.data.idCarpeta); */

   /* console.log("Datos Fecha");
    console.log(this.data.fecha_ingreso);
    console.log(this.data.cas);

    this.formDatosVacacion.get('id').setValue(this.data.id);
    this.formDatosVacacion.get('ap_paterno').setValue(this.data.ap_paterno);
    this.formDatosVacacion.get('ap_materno').setValue(this.data.ap_materno);
    this.formDatosVacacion.get('nombres').setValue(this.data.nombres);
    this.formDatosVacacion.get('ci').setValue(this.data.ci);
    this.formDatosVacacion.get('fecha_ingreso').setValue(Tools.stringToDate(this.data.fecha_ingreso));
    this.formDatosVacacion.get('cas').setValue(this.arrGestionesS[this.data.cas-1].id);
    this.formDatosVacacion.get('cargo').setValue(this.data.cargo);
    this.formDatosVacacion.get('item').setValue(this.data.item);*/
  }

 public grabar(): void {
    // console.log(this.formDatosVacacion.value);
    // console.log(this.formDatosVacacion.value);
    if (this.formDatosVacacion.invalid) {
      // console.log(this.formDatosVacacion.value);
      this.toastr.warning('Algunos datos no fueron seleccionados', 'Error');
      return;
    }
    // console.log(this.formDatosVacacion.value);


    /*if (this.data.queda < this.formDatosVacacion.get('total_dias').value){
      this.toastr.warning('Sobrepaso el limite de vacaciones', 'Error');
      return;
    }*/

    this.formDatosVacacion.get('fecha_solicitud').setValue(Tools.dateToString(this.formDatosVacacion.get('fecha_solicitud').value,2));
    this.formDatosVacacion.get('fecha_del').setValue(Tools.dateToString(this.formDatosVacacion.get('fecha_del').value,2));
    this.formDatosVacacion.get('fecha_hasta').setValue(Tools.dateToString(this.formDatosVacacion.get('fecha_hasta').value,2));
    this.formDatosVacacion.get('fecha_incorporacion').setValue(Tools.dateToString(this.formDatosVacacion.get('fecha_incorporacion').value,2));
    // console.log(this.formDatosVacacion.value);
    this.servicio.takeHoliday(this.formDatosVacacion.value).subscribe((userFromApi: any)=>
    {
      this.onCancelarClick(userFromApi = 1 ? 1 : 2, userFromApi);
    }, error =>console.error(error));

  }

  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }
  
  public validarTotalDias(){
      const total_dias = Number(this.formDatosVacacion.get("total_dias").value);
      /*console.log("Este es el Array de la gestion que viene de la tabla Kardex"); 
      console.log(this.arrGestion)
      console.log("Queda Inicial ");
      console.log(this.data.queda_i);
      console.log("Queda Final ");
      console.log(this.data.queda_f);*/

      // TODO Sergio el ngCorresponde es lo que queda de vacaciones de la gestion escogida
      if (this.formDatosVacacion.get("gestion").value === this.data.gestion_i){
        this.ngCorresponde = Number(this.data.queda_i);
        // console.log("El ngCorresponde es de la gestion " + this.data.gestion_i + " es: " + this.ngCorresponde);
      }else {
        if(this.formDatosVacacion.get("gestion").value === this.data.gestion_f){
          this.ngCorresponde = Number(this.data.queda_f);
          // console.log("El ngCorresponde es de la gestion " + this.data.gestion_f + " es: " + this.ngCorresponde);
        }
      } 
    // this.ngCorresponde = Number(this.data.a_cuenta_i);  // Queda es el que va rebajando 
    
    // console.log("Datos total dias " + total_dias +  " corresponde " + this.ngCorresponde); 
    // ngCorresponde es lo que queda 
    //  El total_dias Es lo escogido en el TexBox
    // 6 <= 5    = V  total  taipeo  5 > 5 esto es primordial
    // 5 >= 4    = V    5 <= 4  F    
    // 4 > 5 
    if (total_dias > this.ngCorresponde){
      this.opendialogValidacionCuenta(total_dias, this.ngCorresponde);
      // console.log("Entra cuando no corresponde");
    }//else {
      //this.dialog.open(DialogACuentaVacacionValidacionTotalDias);
      
      //this.opendialogValidacionCuenta(total_dias, this.ngCorresponde);
      /* Dialogo con Si y con No */
      /*new MsgSiapComponent(this.dialog).msgDialog({message: '¿Total dias no puede ser mayor a ? '+ this.ngCorresponde}, 'si', action => {
        if (action) {
          this.formDatosVacacion.get("total_dias").setValue(0);
        }
      });*/
    //}
  }

  opendialogValidacionCuenta(total_dias: number, correspondeF: number): void {
    // console.log("Entra a la Validacion de la cuenta");
    // console.log(correspondeF);
    const dialogRef = this.dialog.open(DialogACuentaVacacionValidacionTotalDias, 
      {data: {corresponde:correspondeF, a_cuenta_queda: total_dias}}
    );

    dialogRef.afterClosed().subscribe(result =>{
      this.formDatosVacacion.get("total_dias").setValue(0);
    });
    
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

  public getErrorMensaje(campo: string) {
    let message = '';
    if (this.formDatosVacacion.get(campo).hasError('required')) {
      message = 'Éste es un campo obligatorio';
    }
    return message;
  }

  public openDialog(){
    this.dialog.open(DialogACuentaVacacionValidacion);
  }
  
}

@Component({
  selector: 'dialog-a-cuenta-vacacion-validacion',
  templateUrl: 'dialog-a-cuenta-vacacion-validacion.html',
})
export class DialogACuentaVacacionValidacion {
  
  constructor(
    public dialogRef: MatDialogRef<DialogACuentaVacacionValidacion>) {}

  onNoClick(): void {
    this.dialogRef.close();
  }
}

@Component({
  selector: 'dialog-a-cuenta-vacacion-validacion-total-dias',
  templateUrl: 'dialog-a-cuenta-vacacion-validacion-total-dias.html',
})
export class DialogACuentaVacacionValidacionTotalDias {
  
  //public ngCorresponde = 17;
  constructor(
    public dialogRef: MatDialogRef<DialogACuentaVacacionValidacionTotalDias>,
    @Inject(MAT_DIALOG_DATA) public data:dialogData) {
      // console.log("Estos son los datos del data  " + this.data.corresponde);
    }

  onNoClick(): void {
    this.dialogRef.close(false);
  }
}
