import { OnInit, Inject, ViewChild, Component, ViewChildren, QueryList } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from  '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { Cargo } from 'src/app/interfaces/cargo';
/*import { TablaUnidad } from '../../interfaces/tabla-unidad'*/
import { ToastrService } from 'ngx-toastr';
import { Tools } from '../../tool/tools';
import * as moment from 'moment';


export interface Gestion {
    id: number,
    gestion: number
  }
  export interface CAS {
    id: number,
    gestionNumeral: string,
  }
  

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'dialog-editar-unidad',
  templateUrl: './dialog-editar-unidad.html',
  styleUrls: ['./dialog-editar-unidad.css']
  //providers: [SiapHttpService]
})
// tslint:disable-next-line:component-class-suffix
export class DialogEditarUnidad implements OnInit {
  public loading = false;
  // public objSistema: ObjectSistema;
  // public validator = new SiapValidator();

  public arrGestion = new Array<Gestion>();
  public arrCAS = new Array<CAS>();
  public nombreCompleto = ""; 
  
  // Array para cargo
  public arrCargo = new Array<Cargo>();
  public selectCargo = new Array<Cargo>();
  public formUnidad: FormGroup;
  @ViewChildren(MatInput) arrTxt: QueryList<MatInput>;
// @ViewChild(SiapGridSelection) dgImpuestos: SiapGridSelection;
  constructor(public dialogRef: MatDialogRef<DialogEditarUnidad>,
              @Inject(MAT_DIALOG_DATA) public data: any,
             // private service: SiapHttpService,
              public snbMensaje: MatSnackBar,
              private fb: FormBuilder,
              private servicio: ConeccionServicioService,
              private toastr: ToastrService)
            {
                this.formUnidad = this.fb.group({
                id : new FormControl(''),
                nombre_unidad: new FormControl('', [Validators.required])
                //ci:new FormControl('', [Validators.required])
               });

               console.log("Datos recibidos desde la tabla");
              // console.log(this.data.arrGestion);
    
        /* this.servicio.consultaTablaCargo().subscribe((response:Cargo[])=>{
            if(response){
                this.arrCargo = response;
                this.selectCargo = response;
                console.log("Esto es un Dato del Array dato Cargo " +  this.selectCargo[12].nombre)
                let datoString = String(this.data.idCargo);
                this.formUnidad.get('cargo').setValue(datoString);
            }
            }, error => console.error(error));*/

  
  }

  ngOnInit(): void {
     var varGestion = 2015;
    for(let i = 0; i <50; i++ ){
      var SumaGestion = varGestion +i; 
      this.arrGestion.push({id:i, gestion: SumaGestion});
    }

    this.formUnidad.get('id').setValue(this.data.id);
    this.formUnidad.get('nombre_unidad').setValue(this.data.nombre_unidad);   
  }

  public Actualizar(){
    console.log("Mostrar cargo con indice sasdfas asdfasdfasd");
    console.log(this.arrCargo);
  }

 
 public grabar(): void {
     console.log(this.formUnidad.value);
    if (this.formUnidad.invalid) {
        this.toastr.warning('No selecciono ningun dato', 'Error');
        return;
    }
    //this.onCancelarClick(1,this.formUnidad.get("gestion").value);
    this.servicio.editarNombreUnidad(this.formUnidad.value).subscribe((userFromApi: any)=>
        {
      this.onCancelarClick(userFromApi = 1 ? 1 : 2, userFromApi);

    }, error =>console.error(error));
  }

  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }
  
  /*public grabarFn(self: this, re) {
    if (re) {
      self.onCancelarClick(self.data.id ? 2 : 1, re.id);
    }
  }*/


  public consultaTablaCargo() {
    this.servicio.consultaTablaCargoApi(1).subscribe((response:Cargo[])=>{
      if(response){
        this.arrCargo = response;
        // Select cargo es para el respaldo
        this.selectCargo = response;
        console.log("Array Cargo");
        console.log(this.arrCargo);
      }
    }, error => console.error(error));
  }
  /* Funciones para filtro de busqueda cargo*/
  search(query: string){
    let result = this.select(query);
    this.selectCargo = result; 
  }

  select(query: string): Cargo[]{
    let result: Cargo[] = [];
    for(let row of this.arrCargo){
      if(row.nombre.toLowerCase().indexOf(query) > -1){
        result.push(row);
      }
    }
    return result;
  } 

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
    if (this.formUnidad.get(campo).hasError('required')) {
      message = 'Éste es un campo obligatorio';
    }
    return message;
  }
}
