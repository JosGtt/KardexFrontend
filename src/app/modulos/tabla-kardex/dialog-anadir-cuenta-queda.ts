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
  selector: 'dialog-anadir-cuenta-queda',
  templateUrl: './dialog-anadir-cuenta-queda.html',
  styleUrls: ['./dialog-anadir-cuenta-queda.css']
  //providers: [SiapHttpService]
})
// tslint:disable-next-line:component-class-suffix
export class DialogAnadirCuentaQueda implements OnInit {
  public loading = false;
  // public objSistema: ObjectSistema;
  // public validator = new SiapValidator();

  public arrGestionesS = new Array<Gestion>();
  public formACuentaQueda: FormGroup;
  public arrGestion = new Array<Gestion>();
  public fecha_ingreso = "";
  public cas = "";
  public gestionFinal = 0;
  public corresponde = 0;

  @ViewChildren(MatInput) arrTxt: QueryList<MatInput>;
// @ViewChild(SiapGridSelection) dgImpuestos: SiapGridSelection;
  constructor(public dialogRef: MatDialogRef<DialogAnadirCuentaQueda>,
              @Inject(MAT_DIALOG_DATA) public data: any,
             // private service: SiapHttpService,
              public snbMensaje: MatSnackBar,
              private fb: FormBuilder,
              private servicio: ConeccionServicioService,
              private toastr: ToastrService)
            {
                this.formACuentaQueda = this.fb.group({
                    idGestion: new FormControl('', [Validators.required]),
                    aCuenta: new FormControl('', [Validators.required]),
                    queda: new FormControl(''),
                    
            });
          }

  ngOnInit(): void {
    
    this.corresponde = Number(this.data.corresponde);
   // this.formACuentaQueda.get("corresponde").setValue(this.data.corresponde);
    //this.formACuentaQueda.get("ci").setValue(this.data.ci);
    //this.cas = this.data.cas;
    //this.fecha_ingreso = this.data.fecha_ingreso;
  }

 
 public grabar(){
     //console.log(this.formACuentaQueda.value);
     this.formACuentaQueda.get("idGestion").setValue(this.data.idGestion);
    if (this.formACuentaQueda.invalid) {
        this.toastr.warning('Le falto seleccionar algunos datos', 'Error');
        return;
    } 

    this.servicio.actualizarACuentaQueda(this.formACuentaQueda.value).subscribe((userFromApi: any)=>
    { 
      if (userFromApi){
        this.formACuentaQueda.reset();
        this.onCancelarClick(userFromApi = 1 ? 1 : 2, userFromApi);
        return;
      }else {
        console.log("NO se grabo ");        
      }
    }, error =>console.error(error));
  }

  public limpiar(){
    this.formACuentaQueda.reset();
  }

  public verificarACuentaVacacion(): void{
    if (Number(this.formACuentaQueda.get("aCuenta").value)  <= Number(this.corresponde)){
      var varQueda =  Number(this.corresponde) - Number(this.formACuentaQueda.get("aCuenta").value);
      this.formACuentaQueda.get("queda").setValue(varQueda);
    }else {
      this.formACuentaQueda.get("queda").setValue(Number(this.corresponde));
      this.formACuentaQueda.get("aCuenta").setValue(0);
      this.toastr.success('No puede Sobrepasar el limite de la vacacion', 'Mensaje'); 
    }
  }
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
    if (this.formACuentaQueda.get(campo).hasError('required')) {
      message = 'Éste es un campo obligatorio';
    }
    return message;
  }
}
