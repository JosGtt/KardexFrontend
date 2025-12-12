import { Component, OnInit, ElementRef, ViewChild, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, FormControl, Validators, FormArray } from '@angular/forms';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service'
import { Observable } from 'rxjs';
import { startWith, map } from 'rxjs/operators';
import { SiapAnimationPushAndRemove } from '../../tool/siap.animation';
import { Repetido } from 'src/app/interfaces/repetido';
import * as moment from 'moment';
import { ObjFecha } from 'src/app/interfaces/obj-fecha';
import { trigger, style, transition, animate, state } from '@angular/animations';
import { Unidad } from 'src/app/interfaces/unidad';
// import { Cargo } from 'src/app/interfaces/cargo';
export interface CAS {
  id: number,
  gestionNumeral: string,
}
/* TODO sergio Cambiar una el filtro del combo Box Cargo */ 
export interface Cargo1 {
  id: number
  nombre: string
  id_unidad: number
  id_detalle_kardex: number
}

export interface Cargo {
  id: number;
  nom_cargo: string;
}
export interface DetalleKardex{
  id: number,
  ap_paterno: string,
  ap_materno: string,
  nombres: string,
  ci: number,
  fecha_ingreso: string; 
  cas: number,
  cargo: string,
  item: number  
}
export interface Gestion{
  id: number,
  gestion: number,
  gestion_com: string
}
export class arrGestion{
  id = null;
  gestion = null;
  corresponde = null;
  aCuenta = null;
  queda = null;
}
export interface expedido {
  id: number,
  exp: string
}

export interface ObjFechaPHP {
  date: string,
  timezone: string,
  timezone_type:Number
}

// Trigger, el nombre que se le da sirve para representar en el HTML 
// void el elemento no se a colocado sobre la vista
// Prueba  
// El estado void es cuando se puso sobre el void
// Para que aparesca por fuera de nuestra vista
@Component({
  selector: 'app-crear-archivo-kardex',
  templateUrl: './crear-archivo-kardex.component.html',
  styleUrls: ['./crear-archivo-kardex.component.css'],
  animations: [ SiapAnimationPushAndRemove, 
   trigger('enterState',[
      state('void', style({
        transform: 'translateX(-100%)',
        opacity: 0
      })),
      transition(':enter', [
        animate(300, style({
          transform:'translateX(0)',
          opacity:1
        }))       
      ])
   ]) 
  ]
})
export class CrearArchivoKardexComponent implements OnInit {

  public objFechaPHP: ObjFechaPHP;
  public arrCAS = new Array<CAS>();
  public formKardex: FormGroup;
  public arrObjFecha = new Array<ObjFecha>();
  public fechaActual: any;
  public fechaDiferencia: any;
  public inicioFechaRangoInicio = "";
  public inicioFechaRangoFinal = ""; 
  public swListadoFechas = false;
  public swLongitudArraVacacion = false;
  public arrayFechaDiferencias = [];
  public strDiasTrabajado = "";
  public cumplioUnAnio = "";
  // public arrCargo =  new Array<Cargo>();
  // public arrCargo1 = new Array<Cargo1>();
  public arrGestion = new Array<Gestion>();
  /* TODO Sergio Variables Auxiliares para el calculo de ACuenta y queda que pertenecen a la vacación */
  public guardarCas = null;
  public guardarCorresponde = null;
  public quedateUpdate = null;

  /*TODO Sergio para el Array unidad*/
  public arrUnidad = new Array<Unidad>();
  public selectUnidad = new Array<Unidad>();
  /* Dos array para el MatSelect con Filtro  */
  public arrCargo1 = new Array<Cargo1>();
  public selectCargo = new Array<Cargo1>();

  public repetido: Repetido = {ci: '', item: ''};

  public filteredOptions: Observable<Cargo1[]>;
  public arrExpedido = new Array<expedido>();
  
        /* Prueba de matSelect con filter */
        areas: string[] = ['Tokyo','NewYork','Portland'];
        selectedAreas: string[] = this.areas;

        /* Prueba final de mat Select */ 
  // public filteredOptions: Observable<Cargo[]>;
  
  @Input() itemHabilitar: number; // Tiene que ser 3 para que vaya directamente a la tabla
  @Input() nombreUsuario: string; // nombre del Usuario logeado
  @Input() swAdmin:number; // Super Administrador / Usuario Estandar
  @ViewChild('txtVacacionCorresponde') txtVacacionCorresponde: ElementRef;

  constructor(private router: Router, private servicio: ConeccionServicioService, private toastr: ToastrService, public fb: FormBuilder) 
  { 
    this.formKardex = this.fb.group({
      paterno: new FormControl(''),
      materno: new FormControl(''),
      nombres: new FormControl('', [Validators.required]),
      item: new FormControl('', [Validators.required]),
      unidad: new FormControl('', [Validators.required]),
      ci: new FormControl('', [Validators.required]),
      FechaIngreso: new FormControl('', [Validators.required]),
      // El CAS =  Certificado de Calificacion Unica 
      cas: new FormControl('', [Validators.required]),
      cargo: new FormControl('', [Validators.required]),
      exp: new FormControl('', [Validators.required]),
      arrGestion: new FormArray([]),
    });

    // Parametros Recibidos


    this.servicio.obtenerFecha().subscribe((response:ObjFecha[])=>{
      // console.log("Datos de la libreria Fecha");
      // console.log(response);
      //this.objFechaPHP = response[1].fechaActualHorario; 
      // console.log(response[1].fechaActualHorario);
      this.fechaActual = response[0].fechaActual;
    }, error => console.error(error));


  }

  /* TODO Sergio Funciones para MatSelect con filtro  */ 
  search(query: string){
    // console.log('query', query);
    let result = this.select(query);
    this.selectCargo = result;
  }
  select(query: string):Cargo1[]{
    let result: Cargo1[] = [];
    for(let row of this.arrCargo1){
      if(row.nombre.toLowerCase().indexOf(query) > -1){
        result.push(row);
      }
    }
    return result
  }
  // TODO Sergio Funsiones para MatSelect con filtro para la Unidad
  searchUnidad(query: string){
    // console.log('query', query);
    let result = this.selectUnidadFun(query);
    this.selectUnidad = result;

    //console.log("este es el dato de la unidad ------------------- sergio");
    //console.log(this.formKardex.get("unidad").value);
    //this.formKardex.get("unidad").value;
  }
  selectUnidadFun(query: string):Unidad[]{
    let result: Unidad[] = [];
    for(let row of this.arrUnidad){
      if(row.nombre.toLowerCase().indexOf(query) > -1){
        result.push(row);
      }
    }
    //console.log("este es el dato de la unidad ------------------- sergio");
    //console.log(this.formKardex.get("unidad").value);
    return result;
  }

  /* Borrar Recordate Papichulo */
  public funcionPrueba(){
    var fecha1 = moment('2020-04-24');
    var fecha2 = moment('2022-04-24');
    // console.log("Fecha 1: " + fecha1 + " Fecha 2: " +  fecha2 );
    // console.log("Esta es la fecha ya con la diferencia");
    // console.log(fecha2.diff(fecha1, 'years'), ' dias de diferencia');
  }

  public validarfecha(){
      // console.log("Entra papi");
  }

  ngOnInit(): void {
    /* Servicio para consultar la tabla de los cargos cargos */
    // Cargando las gestiones en un Array.

        // TODO Sergio Cambio de Acuerdo a las Vacaciones obtenidas desde el Back
        /*var varGestion = 2015;
        for(let i = 0; i <50; i++ ){
          var SumaGestion = varGestion +i; 
          var strGestion = String(Number(SumaGestion - 1) + " - " + SumaGestion);

          this.arrGestion.push({id:i, gestion: SumaGestion, gestion_com: strGestion});
        }*/
        // TODO Sergio Cambio fin
        /* Este es el Array Expedido */
        this.arrExpedido.push({id:1, exp:'LP'});
        this.arrExpedido.push({id:2, exp:'CH'});
        this.arrExpedido.push({id:3, exp:'OR'});
        this.arrExpedido.push({id:4, exp:'PT'});
        this.arrExpedido.push({id:5, exp:'TJ'});
        this.arrExpedido.push({id:6, exp:'SC'});
        this.arrExpedido.push({id:7, exp:'BE'});
        this.arrExpedido.push({id:8, exp:'PN'});
        this.arrExpedido.push({id:9, exp:'CB'});
        /* Fin del array Expedidp*/
      
        // TODO Sergio esto consulta el cargo  
        // this.consultaTablaCargo();

        this.consultaTablaUnidad();
        /* TODO Morga Control de personal de  */ 
      /* Para el Auto Complete*/ 
      /* this.filteredOptions = this.formKardex.get('cargo').valueChanges
      .pipe(
        startWith(''),
        map(value => typeof value === 'string' ? value : value.nombre),
        map(nombre => nombre ? this._filter(nombre) : this.arrCargo1.slice())
      );*/

    for (let i = 0; i < 50; i++){
      if (i == 0){
        this.arrCAS.push({id:i,  gestionNumeral: ' Sin cas'});
      } else {
        this.arrCAS.push({id:i,  gestionNumeral: i+' años'});
      }
    }
  }

  public consultaTablaUnidad() {
    this.servicio.consultaTablaUnidad().subscribe((response:any)=>{
      // console.log("Datos recibidos del array unidad");
      // console.log(response);
      if (response){
        this.arrUnidad = response;
        this.selectUnidad = response;
      }
      
    }, error => console.error(error));
  }
  public consultaTablaCargo(idUnidad:number) {
    // console.log("Entra aqui Nuevo");
    this.servicio.consultaTablaCargoApi(idUnidad).subscribe((response:Cargo1[])=>{
      if(response){
        this.arrCargo1 = response;
        this.selectCargo = response;
      }
    }, error => console.error(error));
  }

  /* TODO Sergio Visualiza la vista de la busqueda */
  displayFn(cargo: Cargo1): string {
    return cargo && cargo.nombre ? cargo.nombre : '';
  }

  private _filter(name: string):Cargo1[]{
    const filterValue = name.toLowerCase();
    return this.arrCargo1.filter(option => option.nombre.toLowerCase().indexOf(filterValue) > -1);
  }


  public anadirArchivoKardex()
  {
    // console.log("Datos de los Archivos de Kardex Sergio");
    // console.log(this.formKardex.value);  
    if(this.formKardex.invalid){
      this.toastr.warning('No ingreso algunos Datos', 'Error');
      return;
    }
    /* TODO Verificacion de que no se repitan item y tampoco ci*/
    this.repetido.ci = this.formKardex.get('ci').value;
    this.repetido.item = this.formKardex.get('item').value;
    this.servicio.verificarRepetido(this.repetido).subscribe((response: any)=>{
      // Si ha encontrado  falso es por que ha encontrado coincidencias de CI e Item = repetido
      // Si es verdadero no hay coincidencias y pasa a grabar
      if(response){
        this.servicio.anadirArchivoKardex(this.formKardex.value).subscribe((response:DetalleKardex)=>{          
          if(response){
            this.toastr.success('Los datos se añadieron correctamente', 'Mensaje');
            // TODO Sergio Limpieza de datos del formulario
            this.ClearFormulario();
            this.router.navigate(['/menu',3,this.nombreUsuario,this.swAdmin]);
          }
      }, error => console.error(error));
      }else {
        this.toastr.warning('La CI o el Item no pueden ser repetidos por favor verifique!', 'Mensaje'); 
      }
    }, error => console.error(error));
  }

  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }

  public getErrorMensaje(campo: string){
    let mensaje = '';
    if (this.formKardex.get(campo).hasError('required')){
        mensaje = 'Este es un campo Obligatorio';
    }
    return mensaje;
  }
  
  /* 
    TODO Sergio Añade Array de Gestiones  
  */
  public addGestion(): void {
    // console.log("Fecha de diferencia ");
    // console.log(this.fechaDiferencia);
    // console.log(this.formKardex.get('cas').value);
    if (!isNaN(this.fechaDiferencia)){
      // console.log("entra");
      // console.log(this.fechaDiferencia);
    }
    //0 != ""
    if (this.formKardex.get('cas').value  !== ""){
      // console.log("entra");
      // console.log(this.formKardex.get('cas').value);
    }
    
    if ((this.fechaDiferencia != undefined &&  !isNaN(this.fechaDiferencia))  && (this.formKardex.get('cas').value !== "" && this.formKardex.get('cas').value != undefined)) {
      (<FormArray>this.formKardex.controls['arrGestion']).push(new FormGroup({
        id: new FormControl(this.formKardex.get('ci').value),
        gestion: new FormControl('', [Validators.required]),
        corresponde: new FormControl(this.guardarCorresponde, [Validators.required]),
        aCuenta: new FormControl('', [Validators.required]),
        queda: new FormControl('', [Validators.required])
      }));
    }else {
      this.toastr.warning('Ingrese un fecha de ingreso  y el cas', 'Advertencia');
    }
    // {value:'',disabled:true}
  }  

  public get formArrGestion() {
    return <FormArray>this.formKardex.controls['arrGestion'];
  }

  public deleteGestion(index) {
    (<FormArray>this.formKardex.controls['arrGestion']).removeAt(index);
  }

  public actualizarDatosGestion(index) {
    (<FormArray>this.formKardex.controls['arrGestion']).removeAt(index);
  }

  /* @description para calcular vacaciones*/ 
  public calcularVacacionCorresponde(): void {

    var fechaInicial  =  moment(this.formKardex.get('FechaIngreso').value);
    var fechaActual = moment(this.fechaActual);

    this.fechaDiferencia = Number(fechaActual.diff(fechaInicial, 'years')); 
    
    if (this.fechaDiferencia >= 1 && this.fechaDiferencia <=4){
      console.log("Esta es su fecha de diferencia");
      console.log(this.fechaDiferencia);
      console.log("Si trabajo almenos un año");
      console.log(this.cumplioUnAnio);
      this.guardarCorresponde =  this.validarCAS(Number(this.formKardex.get("cas").value), this.fechaDiferencia);
      // console.log("corresponde");
      // console.log(this.guardarCorresponde);
    }else {
      if(this.fechaDiferencia >= 5 && this.fechaDiferencia <10){
        // console.log("Valor del cas");
        // console.log(this.formKardex.get("cas").value);
        this.guardarCorresponde =  this.validarCAS(Number(this.formKardex.get("cas").value), this.fechaDiferencia); 
      }else {
        if(this.fechaDiferencia >= 10){
          this.guardarCorresponde =  this.validarCAS(Number(this.formKardex.get("cas").value), this.fechaDiferencia);
        }else {
            // console.log("Entra cuando el año de diferencia es 0")
            /*console.log("Esta es su fecha de diferencia");
            console.log(this.fechaDiferencia);
            console.log("Si trabajo almenos un año");
            console.log(this.cumplioUnAnio);*/
            // TODO Sergio Falta realizar un Script
            if (Number(this.cumplioUnAnio) == 0 ){
              this.guardarCorresponde = 0;
            }else {
              this.guardarCorresponde =  this.validarCAS(Number(this.formKardex.get("cas").value), this.fechaDiferencia);
            }
          
        }
      }
    } 
  }

  public calcularFechaCASGestion() {
      this.calcularDiferenciaDeGEstiones();
      this.calcularVacacionCorresponde();
  }
  public calcularDiferenciaDeGEstiones(){

    // TODO Sergio reseteo de variables y arrays
    this.arrGestion = new Array<Gestion>();
    this.arrayFechaDiferencias = [];
    this.swLongitudArraVacacion = false;
    this.servicio.obtenerFechaDiferencia(this.formKardex.get("FechaIngreso").value).subscribe((response:any)=> {
      console.log("Datos de llegada de fecha");
      console.log(response);
          var longitudAnio = Number(response.finalAnio) - Number(response.inicioAnio);
          var inicioAnio = Number(response.inicioAnio);
          var finAnio = Number(response.finalAnio);

          this.swListadoFechas = true;
          this.inicioFechaRangoInicio = response.inicioFechaRangoInicio;
          this.inicioFechaRangoFinal = response.inicioFechaRangoFinal; 
          console.log("Fecha Diferencias"); 
          console.log(response.arrFechasCorrespondientes);
          console.log("LOngitud del array");
          console.log(response.arrFechasCorrespondientes.length);
          // TODO Sergio este es el array para las fechas correspondientes
          //Number(response.arrFechasCorrespondientes.length) == 0 ? this.swLongitudArraVacacion = true : this.swLongitudArraVacacion = false;
          this.swLongitudArraVacacion = response.noCorrespondeVacacion;
          this.strDiasTrabajado =  response.diferenciaAnio + " Años " + response.diferenciaMes +" Meses "+  response.diferenciaDias + " Dias";
          this.cumplioUnAnio = response.diferenciaAnio;
          this.arrayFechaDiferencias = response.arrFechasCorrespondientes;
          console.log(longitudAnio)
          var varGestion = inicioAnio;

            for(let i = inicioAnio; i <finAnio; i++ ){
              //var SumaGestion = varGestion; 
              var strGestion = String(Number(i) + " - " + (i + 1));
              this.arrGestion.push({id:i, gestion: (i+1), gestion_com: strGestion});
              //var SumaGestion = varGestion + 1;  
            }
            console.log("Este es el Array gestion");
            console.log(this.arrGestion);

    }, error => console.error(error));


  }

  public cambiarCAS(cas: number){
    this.formKardex.get("cas").setValue(cas -1);
  } 
  public validarCAS(cas: number, diferencia:number){
      // console.log("cas")
      // console.log(cas);
      if(cas >=  1 && cas <= 4 ){
        return 15;
      }else {
        if(cas >=  5 && cas <= 9 ){
          return 20;
        }else {
          if (cas >=  10){
            return 30;
          }else{
            if (diferencia === 0){
              if (cas == 0){
                return 0;
              }else {
                return 15;
              }
            }else {
              if (diferencia >=1){
                return 15;
              }else {
                return 0;
              }
            }
          }
        } 
      }
    
  }
  public funcionCargo(){
    // console.log("Entra ----- Sergio este es el id de la Unidad" ); 
    // console.log(this.formKardex.get("unidad").value);
    var idUnidad =  Number(this.formKardex.get("unidad").value);
    this.consultaTablaCargo(idUnidad);
  }


  public pruebass(i) {
    // console.log("entras    presiona aqui presiona");
    if (this.formArrGestion.value[i].aCuenta <= this.guardarCorresponde){
      const quedaUpdate = this.formArrGestion.value[i].corresponde - this.formArrGestion.value[i].aCuenta;
      // console.log("actualizar queda: ");
      ((this.formKardex.get('arrGestion') as FormArray).at(i) as FormGroup).get('queda').patchValue(quedaUpdate);
    }else {
      ((this.formKardex.get('arrGestion') as FormArray).at(i) as FormGroup).get('queda').patchValue(0);
      this.toastr.success('no puede Sobrepasar el limite de la vacacion', 'Mensaje'); 
    }
  }


  public validarQueda(i) {
    //console.log("entras presiona aqui presiona");
    if (this.formArrGestion.value[i].queda > this.formArrGestion.value[i].aCuenta) {
      this.toastr.success('Sobrepaso la cantidad de vacaciones', 'Mensaje'); 
      // this.formArrGestion.value[i].queda = this.formArrGestion.value[i].corresponde - this.formArrGestion.value[i].aCuenta;

      //const quedaUpdate = this.formArrGestion.value[i].corresponde - this.formArrGestion.value[i].aCuenta;
      //this.quedateUpdate = this.formArrGestion.value[i].corresponde - this.formArrGestion.value[i].aCuenta;
    }else {
      
    }
  }

  public ClearFormulario() {
    // Entra a formulario
    // console.log("Entra aqui");
    this.formKardex.get('paterno').setValue('');
    this.formKardex.get('materno').setValue('');
    this.formKardex.get('nombres').setValue('');
    this.formKardex.get('item').setValue('');
    this.formKardex.get('cargo').setValue(''),
    this.formKardex.get('FechaIngreso').setValue('');
    this.formKardex.get('cas').setValue('');
    this.formKardex.get('ci').setValue('');
    this.formKardex.get('exp').setValue('');
    this.formKardex.get('unidad').setValue('');
    this.guardarCorresponde = null;
    this.guardarCas = null;
    this.quedateUpdate = null;
    
    var ie = (<FormArray>this.formKardex.controls['arrGestion']).length;

    for (let index = ie; index >0 ; index--) {
      this.deleteGestion(index-1);
    }
    
    /*this.servicio.consultaTablaCargo().subscribe((response:Cargo1[])=>{
      if(response){
        this.arrCargo1 = response;
      }
    }, error => console.error(error));*/

    /* Funcion para otra funcion PIPE */       
      this.filteredOptions = this.formKardex.get('cargo').valueChanges
      .pipe(
        startWith(''),
        map(value => typeof value === 'string' ? value : value.nombre),
        map(nombre => nombre ? this._filter(nombre) : this.arrCargo1.slice())
      );
    
  }

}


/*
    this.arrCargo.push({id:1,nom_cargo:'Diretor Tecnico'});
    this.arrCargo.push({id:2,nom_cargo:'Responsable coordinador de dirección'});
    this.arrCargo.push({id:3,nom_cargo:'Secretario'});
    this.arrCargo.push({id:4,nom_cargo:'PDI'});
    this.arrCargo.push({id:5,nom_cargo:'Programador'});
    this.arrCargo.push({id:6,nom_cargo:'Psicologo'});
    this.arrCargo.push({id:7,nom_cargo:'Cocinera'});
    this.arrCargo.push({id:8,nom_cargo:'Mensajera'});
    this.arrCargo.push({id:9,nom_cargo:'Abogado'});
    this.arrCargo.push({id:11,nom_cargo:'Jefe de Unidad Sumariante'});
    this.arrCargo.push({id:12,nom_cargo:'Procuradora'});
    this.arrCargo.push({id:13,nom_cargo:'Auditora'});*/

    
    /*this.filteredOptions = this.formKardex.get('cargo').valueChanges
    .pipe(
      startWith(''),
      map(value => typeof value === 'string' ? value : value.nom_cargo),
      map(nom_cargo => nom_cargo ? this._filter(nom_cargo) : this.arrCargo.slice())
    );

*/