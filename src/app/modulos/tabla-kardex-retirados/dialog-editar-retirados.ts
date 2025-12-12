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
  selector: 'dialog-editar-retirados',
  templateUrl: './dialog-editar-retirados.html',
  styleUrls: ['./dialog-editar-retirados.css']
  //providers: [SiapHttpService]
})
// tslint:disable-next-line:component-class-suffix
export class DialogEditarRetirados implements OnInit {
  public loading = false;
  // public objSistema: ObjectSistema;
  // public validator = new SiapValidator();

  public arrGestion = new Array<Gestion>();
  public arrCAS = new Array<CAS>();
  public nombreCompleto = ""; 
  
  // Array para cargo
  public arrCargo = new Array<Cargo>();
  public selectCargo = new Array<Cargo>();
  public formDatosRetirados: FormGroup;
  @ViewChildren(MatInput) arrTxt: QueryList<MatInput>;
// @ViewChild(SiapGridSelection) dgImpuestos: SiapGridSelection;
  constructor(public dialogRef: MatDialogRef<DialogEditarRetirados>,
              @Inject(MAT_DIALOG_DATA) public data: any,
             // private service: SiapHttpService,
              public snbMensaje: MatSnackBar,
              private fb: FormBuilder,
              private servicio: ConeccionServicioService,
              private toastr: ToastrService)
            {
                this.formDatosRetirados = this.fb.group({
                id : new FormControl(''),
                nombre_completo: new FormControl({value:'', disabled: true}),
                gestion: new FormControl('', [Validators.required]),
                fecha_retiro:new FormControl('', [Validators.required]),
                motivo: new FormControl('', [Validators.required]),
                ci:new FormControl('', [Validators.required])
               });

               console.log("Datos recibidos desde la tabla");
              // console.log(this.data.arrGestion);
    
   /* this.servicio.consultaTablaCargo().subscribe((response:Cargo[])=>{
      if(response){
        this.arrCargo = response;
        this.selectCargo = response;
        console.log("Esto es un Dato del Array dato Cargo " +  this.selectCargo[12].nombre)
        let datoString = String(this.data.idCargo);
        this.formDatosRetirados.get('cargo').setValue(datoString);
      }
    }, error => console.error(error));*/

  
  }

  ngOnInit(): void {
    var varGestion = 2015;
    for(let i = 0; i <50; i++ ){
      var SumaGestion = varGestion +i; 
      this.arrGestion.push({id:i, gestion: SumaGestion});
    }

    this.nombreCompleto = this.data.nombre + " " + this.data.paterno + " " + this.data.materno; 
    this.formDatosRetirados.get('nombre_completo').setValue(this.nombreCompleto);
    this.formDatosRetirados.get('motivo').setValue(this.data.motivo);
    this.formDatosRetirados.get('gestion').setValue(this.data.gestion);
    this.formDatosRetirados.get('fecha_retiro').setValue(this.data.fecha);
    this.formDatosRetirados.get('ci').setValue(this.data.ci);

    console.log("Nombre completo ");
    console.log(this.nombreCompleto);
    console.log("Esta es el gestion");
    console.log(this.data.gestion);


/*
    console.log("Datos de CAS e ID ");
    console.log(this.data.cas);
    console.log(this.data.id);
    console.log("Este es el Id Cargo")
    console.log(this.data.idCargo);  
    console.log("Mostrar cargo con indice");
    console.log(this.arrCargo);
  
    this.formDatosRetirados.get('id').setValue(this.data.id);
    this.formDatosRetirados.get('ap_paterno').setValue(this.data.ap_paterno);
    this.formDatosRetirados.get('ap_materno').setValue(this.data.ap_materno);
    this.formDatosRetirados.get('nombres').setValue(this.data.nombres);
    this.formDatosRetirados.get('ci').setValue(this.data.ci);
    this.formDatosRetirados.get('fecha_ingreso').setValue(this.data.fecha_ingreso);
    this.formDatosRetirados.get('cas').setValue(this.arrCAS[this.data.cas].id);
    this.formDatosRetirados.get('item').setValue(this.data.item);*/
   
  }

  public Actualizar(){
    console.log("Mostrar cargo con indice sasdfas asdfasdfasd");
    console.log(this.arrCargo);
  }

 
 public grabar(): void {
     console.log(this.formDatosRetirados.value);
    if (this.formDatosRetirados.invalid) {
        this.toastr.warning('No selecciono ningun dato', 'Error');
        return;
    }
    //this.onCancelarClick(1,this.formDatosRetirados.get("gestion").value);
    this.servicio.editarRetiroKArdex(this.formDatosRetirados.value).subscribe((userFromApi: any)=>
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
    if (this.formDatosRetirados.get(campo).hasError('required')) {
      message = 'Éste es un campo obligatorio';
    }
    return message;
  }
}
