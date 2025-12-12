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


export interface Gestion {
    id: number,
    gestion: number
  }
  

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'dialog-actualizar-vacacion',
  templateUrl: './dialog-actualizar-vacacion.html',
  styleUrls: ['./dialog-actualizar-vacacion.css']
  //providers: [SiapHttpService]
})
// tslint:disable-next-line:component-class-suffix
export class DialogActualizarVacacion implements OnInit {
  public loading = false;
  // public objSistema: ObjectSistema;
  // public validator = new SiapValidator();

  public arrGestionesS = new Array<Gestion>();
  public formUpdateGestion: FormGroup;
  public arrGestion = new Array<Gestion>();
  public fecha_ingreso = "";
  public cas = "";
  public gestionFinal = 0;

  @ViewChildren(MatInput) arrTxt: QueryList<MatInput>;
// @ViewChild(SiapGridSelection) dgImpuestos: SiapGridSelection;
  constructor(public dialogRef: MatDialogRef<DialogActualizarVacacion>,
              @Inject(MAT_DIALOG_DATA) public data: any,
             // private service: SiapHttpService,
              public snbMensaje: MatSnackBar,
              private fb: FormBuilder,
              private servicio: ConeccionServicioService,
              private toastr: ToastrService)
            {
                this.formUpdateGestion = this.fb.group({
                    id : new FormControl(''),
                    gestion: new FormControl('', [Validators.required]),
                    corresponde: new FormControl('', [Validators.required]),
                   // aCuenta: new FormControl('', [Validators.required]),
                   // queda: new FormControl(''),
                    ci: new FormControl('')
            });
          }

  ngOnInit(): void {
    //var varGestion = 2015;
    var varGestion = Number(this.data.gestionI) + 1;
    for(let i = 0; i <50; i++ ){
      var SumaGestion = varGestion +i; 
      this.arrGestion.push({id:i, gestion: SumaGestion});
    }
    this.formUpdateGestion.get("corresponde").setValue(this.data.corresponde);
    this.formUpdateGestion.get("ci").setValue(this.data.ci);
    this.cas = this.data.cas;
    this.fecha_ingreso = this.data.fecha_ingreso;
  }

 
 public grabar(){
     // console.log(this.formUpdateGestion.value);
    if (this.formUpdateGestion.invalid) {
        this.toastr.warning('Le falto seleccionar algunos datos', 'Error');
        return;
    } 

    this.servicio.actualizarVacacionNueva(this.formUpdateGestion.value).subscribe((userFromApi: any)=>
    {
      // console.log("Dato recibido del backend");
      // console.log(userFromApi.sw);
      // console.log(userFromApi.idGestion);
      if (userFromApi.sw){
        this.formUpdateGestion.reset();
        this.onCancelarClick(userFromApi.sw = 1 ? 1 : 2, userFromApi.idGestion);
        return;
      }else {
        console.log("NO se grabo ");        
      }
    }, error =>console.error(error));
  }

  public limpiar(){
    this.formUpdateGestion.reset();
  }

  /*public verificarACuentaVacacion(): void{
    if (Number(this.formUpdateGestion.get("aCuenta").value)  <= Number(this.formUpdateGestion.get("corresponde").value)){
      var varQueda =  Number(this.formUpdateGestion.get("corresponde").value - this.formUpdateGestion.get("aCuenta").value);
      this.formUpdateGestion.get("queda").setValue(varQueda);
    }else {
      this.formUpdateGestion.get("queda").setValue(Number(this.formUpdateGestion.get("corresponde").value));
      this.formUpdateGestion.get("aCuenta").setValue(0);
      this.toastr.success('No puede Sobrepasar el limite de la vacacion', 'Mensaje'); 
    }
  }*/
  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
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
    if (this.formUpdateGestion.get(campo).hasError('required')) {
      message = 'Éste es un campo obligatorio';
    }
    return message;
  }
}
