import { OnInit, Inject, ViewChild, Component, ViewChildren, QueryList } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from  '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { Cargo } from 'src/app/interfaces/cargo';
import { Unidad } from 'src/app/interfaces/unidad';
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

  export interface CargoUnidad {
    idUnidad: number,
    idCargo:number
  }
  

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'dialog-editar-kardex',
  templateUrl: './dialog-editar-kardex.html',
  styleUrls: ['./dialog-editar-kardex.css']
  //providers: [SiapHttpService]
})
// tslint:disable-next-line:component-class-suffix
export class DialogEditarKardex implements OnInit {
  public loading = false;
  // public objSistema: ObjectSistema;
  // public validator = new SiapValidator();

  public arrGestionesS = new Array<Gestion>();
  public arrCAS = new Array<CAS>();
  public formDatosKardex: FormGroup;
  // Array para cargo
  public arrCargo = new Array<Cargo>();
  public selectCargo = new Array<Cargo>();
  // Array Unidad mas Su array Filtro 
  public arrUnidad = new Array<Unidad>();
  public selectUnidad = new Array<Unidad>();
  public objCargoUnidad: CargoUnidad = {idUnidad:null, idCargo:null};

  @ViewChildren(MatInput) arrTxt: QueryList<MatInput>;
// @ViewChild(SiapGridSelection) dgImpuestos: SiapGridSelection;
  constructor(public dialogRef: MatDialogRef<DialogEditarKardex>,
              @Inject(MAT_DIALOG_DATA) public data: any,
             // private service: SiapHttpService,
              public snbMensaje: MatSnackBar,
              private fb: FormBuilder,
              private servicio: ConeccionServicioService,
              private toastr: ToastrService)
  {
        this.formDatosKardex = this.fb.group({
        id : new FormControl('', [Validators.required]),
        ap_paterno: new FormControl(''),
        ap_materno: new FormControl(''),
        nombres: new FormControl('', [Validators.required]),
        ci: new FormControl('', [Validators.required]),
        fecha_ingreso: new FormControl('', [Validators.required]),
        cas: new FormControl('', [Validators.required]),
        cargo: new FormControl('', [Validators.required]),
        item: new FormControl('', [Validators.required]),
        unidad:new FormControl('', [Validators.required])
        });
  
        /*this.servicio.consultaTablaUnidad().subscribe((response:any)=>{
          if(response){
            this.arrUnidad = response;
            this.selectUnidad = response;
            this.formDatosKardex.get('unidad').setValue(this.data.id_unidad);
          }
        }, error => console.log(error));*/

        

        this.consultaFuncionUnidad();
        var idUnidad =  Number(this.data.id_unidad);
        this.objCargoUnidad.idUnidad = idUnidad;
        this.objCargoUnidad.idCargo = this.data.idCargo;
        this.consultaTablaCargo(this.objCargoUnidad)
       /* var idCargoNum =  Number(this.data.id_unidad); 
        this.servicio.consultaTablaCargoApi(idCargoNum).subscribe((response:Cargo[])=>{
          if(response){
            this.arrCargo = response;
            // TODO Sergio Es para el filtro del cargo 
            this.selectCargo = response;
            let idCargoNum = String(this.data.idCargo);
            this.formDatosKardex.get('cargo').setValue(idCargoNum);
          }
        }, error => console.error(error));*/
  }

  ngOnInit(): void {
    for (let i = 0; i < 50; i++){
      if (i == 0){
        this.arrCAS.push({id:i,  gestionNumeral: ' Sin cas'});
      } else {
        this.arrCAS.push({id:i,  gestionNumeral: i+' años'});
      }
     
    }
    /*console.log("Datos de CAS e ID ");
    console.log(this.data.cas);
    console.log(this.data.id);
    console.log("Este es el Id Cargo")
    console.log(this.data.idCargo);  
    console.log("Mostrar cargo con indice");
    console.log(this.arrCargo);*/
    //this.Actualizar();
    this.formDatosKardex.get('id').setValue(this.data.id);
    this.formDatosKardex.get('ap_paterno').setValue(this.data.ap_paterno);
    this.formDatosKardex.get('ap_materno').setValue(this.data.ap_materno);
    this.formDatosKardex.get('nombres').setValue(this.data.nombres);
    this.formDatosKardex.get('ci').setValue(this.data.ci);
    this.formDatosKardex.get('fecha_ingreso').setValue(this.data.fecha_ingreso);
    this.formDatosKardex.get('cas').setValue(this.arrCAS[this.data.cas].id);
    //this.formDatosKardex.get('cargo').setValue(this.data.cargo);
    //this.formDatosKardex.get('unidad').setValue(this.data.id_unidad);
    this.formDatosKardex.get('item').setValue(this.data.item);
    //this.formDatosKardex.get('cargoPrueba').setValue(12);
   // this.formDatosKardex.get('cargoPrueba').setValue(this.arrCargo[this.data.idCargo].nombre);
  }

  public Actualizar(){
    // console.log("Mostrar cargo con indice sasdfas asdfasdfasd");
    console.log(this.arrCargo);
  }

 
 public grabar(): void {
     // console.log(this.formDatosKardex.value);
    if (this.formDatosKardex.invalid) {
        this.toastr.warning('No selecciono ningun dato', 'Error');
      return;
    }
    this.servicio.editarKardex(this.formDatosKardex.value).subscribe((userFromApi: any)=>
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

  public funcionCargo(){
    //console.log("Entra ----- Sergio este es el id de la Unidad" ); 
    //console.log(this.formDatosKardex.get("unidad").value);
    var idUnidad =  Number(this.formDatosKardex.get("unidad").value);
    this.objCargoUnidad.idUnidad = idUnidad;
    this.objCargoUnidad.idCargo = this.data.idCargo;
    this.consultaTablaCargo(this.objCargoUnidad);
  }


  public consultaFuncionUnidad(){
    this.servicio.consultaTablaUnidad().subscribe((response:any)=>{
      if(response){
        this.arrUnidad = response;
        this.selectUnidad = response;
        this.formDatosKardex.get('unidad').setValue(this.data.id_unidad);
      }
    }, error => console.log(error));
  }
  public consultaTablaCargo(objCargoUni: CargoUnidad) {
    // TODO Sergio Arreglar
    this.servicio.consultaTablaCargoApiEditar(objCargoUni).subscribe((response:Cargo[])=>{
      if(response){
        this.arrCargo = response;
        // Select cargo es para el respaldo
        this.selectCargo = response;
        let idCargoNum = String(this.data.idCargo);
        // console.log("Este es el cargo de la unidad Sergio ");
        // console.log(idCargoNum);
        this.formDatosKardex.get('cargo').setValue(idCargoNum);
        //console.log("Array Cargo");
        //console.log(this.arrCargo);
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
  /* Funciones para filtro de busqueda Unidad*/
  
  searchUnidad(query: string){
    let result = this.FuncSelectUnidad(query);
    this.selectUnidad = result;
  }
  FuncSelectUnidad(query: string):Unidad[]{
    let result: Unidad[] = [];
    for(let row of this.arrUnidad){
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
    if (this.formDatosKardex.get(campo).hasError('required')) {
      message = 'Éste es un campo obligatorio';
    }
    return message;
  }
}
