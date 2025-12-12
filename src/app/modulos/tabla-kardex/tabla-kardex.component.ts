import { Component, OnInit, ViewChild, ɵConsole, Inject } from '@angular/core';
import { Tools } from '../../tool/tools';
import { SiapGridTemplate, SiapGridTemplateMobile } from 'src/app/tool/siap-model';
import { SdgGridSelectionComponent } from 'src/app/lib/sdg-grid-selection/sdg-grid-selection.component';
import { GridSelectionComponent } from 'src/app/lib/grid-selection/grid-selection.component';
import { TablaKardex } from 'src/app/interfaces/tabla-kardex';
import { Gestion } from 'src/app/interfaces/gestion';
import { ConeccionServicioService } from "src/app/servicio/coneccion-servicio.service"; 
import { ToastrService } from 'ngx-toastr';
import { SiapNotificationComponent } from 'src/app/lib/siap-notification/siap-notification.component'
import * as moment from 'moment';
import { MsgSiapComponent, MsgSiapDefault } from 'src/app/lib/msg-siap/msg-siap.component';
/*Componente Dialogo para Editar  */ 
import { DialogEditarKardex } from 'src/app/modulos/tabla-kardex/dialog-editar-kardex';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { isGeneratedFile } from '@angular/compiler/src/aot/util';
import { DialogACuentaVacacion } from './dialog-a-cuenta-vacacion';
import { DialogItemRetiro } from './dialog-item-retiro';
import { DatosEnvioKardex } from 'src/app/interfaces/datos-envio-kardex';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
// Importacion Para generar PDF

// import { PdfMakeWrapper , Txt, Columns, Table, Cell, Img } from 'pdfmake-wrapper';
import { PdfMakeWrapper , Txt, Columns, Table, Cell, Img } from 'pdfmake-wrapper';
import { arrGestion } from '../crear-archivo-kardex/crear-archivo-kardex.component';
import { DialogQuestionGestion } from './dialog-question-gestion';
import { DialogActualizarVacacion } from './dialog-actualizar-vacacion';
import { DialogAnadirCuentaQueda } from './dialog-anadir-cuenta-queda';
import { SedegesNotificacionCentralComponent } from 'src/app/lib/sedeges-notificacion-central/sedeges-notificacion-central.component';

export interface Kardex {
  indice: number,
  paterno: string,
  materno: string,
  nombre: string,
  ci: number,
  ingreso: string,
  cas: number,
  corresponde: string
}
export interface  Cargo {
  id: number;
  nom_cargo: string;
}

export interface PruebaEster {
  id: number,
  nombre:string,
  curso:string
}

export interface GestionEnviar {
  id:number;
  gestion: string;
  gestion_com:string;
}

export interface CASEnv {
  id:number;
  gestion:string;
}
@Component({
  selector: 'app-tabla-kardex',
  templateUrl: './tabla-kardex.component.html',
  styleUrls: ['./tabla-kardex.component.css']
})
export class TablaKardexComponent implements OnInit {
  public ngPaterno = '';
  public ngMaterno = '';
  public ngNombre = '';
  public ngCI:any;
  public ngFechaIngreso = '';
  public ngFechaIngresoFinal = '';
  public ngCAS = "";  
  public estado: number;
  public auxQueda: number;
  public fechaActual: "";
  public fechaActual1: any;

  public arrCargo =  new Array<Cargo>();
  public datosEnvioKardex: DatosEnvioKardex = {ap_paterno: '', ap_materno: '', nombre: '', ci: 0, estado: 0, fecha_ingreso: '',fecha_ingreso_final: '', cas: ""}; 

  public arrDatosPrueba = [{id:1, nom:'Sergio'}, {id:2, nom:'Gary'},{id:1, nom:'Brenda'}];
  public arrCAS = new Array<CASEnv>();
  public filterPost = '';
  
  public arrKardex = new Array<TablaKardex>();   
  public arrKardexCopia = new Array<TablaKardex>();   
  public arrGestion = new Array<Gestion>();
  public arrGestionEnviar = new Array<GestionEnviar>();
  public copiaArrKardex = new Array<TablaKardex>();
  public arrPrueba:any;
  public idEliminar: any;
  public gestionI = null;
  public gestionF = null;
  public gestionFLiteral = null;
  public gestionILiteral = null;
  public gestionCerradaLiteral = null;
  public gestionCerrada = null;
  // arrKardex.push()

                      /*  1: habilitado, 2: inhabilitado */ 
  public arrEstado = [ {id:1, estado: 'Activo'},{id:2, estado: 'Pasivo'} ];
  /* @ViewChild(SdgGridSelectionComponent) dgTablaArchivo: SdgGridSelectionComponent; */
  @ViewChild(GridSelectionComponent) dgTablaKardex: GridSelectionComponent;
  @ViewChild(SiapNotificationComponent)  sntNotificacion: SiapNotificationComponent;
  @ViewChild(SedegesNotificacionCentralComponent)  sntNotificacionCentral: SedegesNotificacionCentralComponent;

  // @ViewChild(SiapNotificationComponent) sntNotificacion: SiapNotificationComponent;

  public dgTemplate: Array<SiapGridTemplate> = [
    {width: '3%', title: 'Nro', label: 'indice', description: 'Indice', align: 'left'},
    {width: '3%', title: 'Item', label: 'item', description: 'Item', align: 'left'},
    {width: '3%', title: 'Est.', label: 'estado', description: 'Estado', align: 'left'},
    {width: '7%', title: 'Paterno', label: 'ap_paterno', description: 'Paterno', align: 'left'},
    {width: '7%', title: 'Materno', label: 'ap_materno', description: 'Materno', align: 'left'},
    {width: '7%', title: 'Nombres', label: 'nombre', description: 'Nombre', align: 'left'},
    {width: '9%', title: 'Unidad', label: 'nom_unidad', description: 'Unidad', align: 'left'},
    {width: '9%', title: 'Cargo', label: 'cargo', description: 'Cargo', align: 'left'},
    {width: '8%', title: 'CI', label: 'ci', description: 'CI', align: 'left'},
    {width: '7%', title: 'Ingreso', label: 'fecha_ingreso', description: 'Ingreso', align: 'left'},
    {width: '3%', title: 'cas', label: 'cas', description: 'Certificado de Calificación Unica', align: 'left'},
    {width: '5%', title: 'Corr.', label: 'corresponde', description: 'Corresponde dias de Vacación', align: 'left'},
    {width: '4%', title: 'A Cuen.', label: 'a_cuenta_ce', description: 'A cuenta', align: 'left'},
    {width: '4%', title: 'Queda', label: 'queda_ce', description: 'Queda', align: 'left'},
    {width: '4%', title: 'A cuenta', label: 'a_cuenta_i', description: 'A cuenta', align: 'right'},
    {width: '4%', title: 'Queda', label: 'queda_i', description: 'Queda', align: 'right'},
    {width: '6%', title: 'A Cuenta', label: 'a_cuenta_f', description: 'Queda', align: 'right'},
    {width: '2%', title: 'Queda', label: 'queda_f', description: 'Queda', align: 'right'},
  ];

  // 8

  public dgTemplateMobile: SiapGridTemplateMobile = {
    LT: 'indice',
    LTLabel: 'Indice: ',
    LB: 'paterno',
    LBLabel: 'Paterno: ',
    RT: 'materno',
    RTLabel : 'Materno: ',
    RB: 'nombre',
    RBLabel: 'Nombre: ',
    LTBotomI: 'ci',
    LTLabelBotomI: 'CI:',
    RTBotomD: 'ingreso',
    RTLabelBotomD: 'Ingreso:'
  };

  public ver(){
    /* console.log("Fecha"); */
    /* console.log(this.ngFechaIngreso); */
  }


  constructor(private servicio: ConeccionServicioService, 
             private toastr: ToastrService, 
             public dialog: MatDialog, 
             public snbMensaje: MatSnackBar){

              for (let i = 1; i < 50; i++){
                if (i == 1){
                  this.arrCAS.push({id:i,  gestion: ' Sin cas'});
                } else {
                  this.arrCAS.push({id:i,  gestion: (i -1)+' años'});
                }
              }
  }

  ngOnInit(): void {
    //var fecha1 = '2016-07-12';
    //var fecha2 = '2016-08-01';
    this.servicio.libreriaFecha().subscribe((fecha:any)=>{
      this.fechaActual1 = fecha;
    },error=> console.error(error));
    
    this.actualizarTabla();

    // TODO Sergio Carga de datos en cargos de sistema
    this.arrCargo.push({id:1,nom_cargo:'Jefe de Sistemas'});
    this.arrCargo.push({id:1,nom_cargo:'Jefe de Activos Fijos'});
    this.arrCargo.push({id:1,nom_cargo:'Jefe de comunicacion'});

      const fechaP = moment().format('L');
      //var diff = fechaP.diff("endDate");
      var a = moment([2007, 0, 29]);
      var b = moment([2007, 0, 28]);
      const aa = a.diff(b, 'days') // 1
      // console.log("fechas");
      // console.log(aa);

    /* console.log(Tools.dateToString(this.ngFechaIngreso)); */
    var fecha1 = moment('2015-11-24');
    var fecha2 = moment('2021-11-24');

    /* console.log(fecha2.diff(fecha1, 'years'), ' dias de diferencia'); */
    /* console.log("Prueba de fecha"); */
    ///* console.log(aa); */
  }
  

  public actualizarTabla(){
    /* Siempre Vaciar al volver a consultar*/ 
    this.copiaArrKardex = new Array<TablaKardex>();
    // Limpieza
    this.arrKardex = new Array<TablaKardex>();   
    this.servicio.consultarTablakardex().subscribe((usersFromAPI: any) => 
    {
       // console.log("tabla kardex ");
       // console.log(usersFromAPI);
            // TODO Gestiones que se Van a utilizar en la Tabla // Depende del Servidor como se va a utilizar
            // Ejemplo 2021 Actual Gestion;
            // Ejemplo 2020 Gestion Anterior;
            // Ejemplo 2019 Gestion Cerrada;
        this.arrKardex = usersFromAPI.tablaKardex;
        //console.log("Longitud:  " + this.arrKardex.length);
        var longitudArrayKardex = Number(this.arrKardex.length);
        if (longitudArrayKardex > 0){        
          this.fechaActual = usersFromAPI.fechaActual;
          this.gestionF = moment(usersFromAPI.fechaActual, "YYYY/MM/DD").year(); 
          this.gestionFLiteral = (this.gestionF -1) + " - "  + (this.gestionF);
          this.gestionI = this.gestionF -1;
          this.gestionILiteral = (this.gestionI -1) + " - " + (this.gestionI);
          this.gestionCerrada =  this.gestionI - 1;
          this.gestionCerradaLiteral = (this.gestionCerrada - 1) + " - " + (this.gestionCerrada);
          // TODO Sergio El forEach es para las dos ultimas Gestiones 
          // TODO Sergio Se va aumentar una gestion mas del anterio en Cerrado
          usersFromAPI.tablaKardex.forEach((rowini, index) => {
            usersFromAPI.tablaKardex[index].gestion.forEach((row, indexd) => {

              this.arrKardex[index].fecha_ingreso = Tools.convertirFecha((this.arrKardex[index].fecha_ingreso), 2)
              // 2018-2019
              // TODO Sergio Gestion Inicial
              if (row.gestion == this.gestionCerrada){
                if(rowini.AnioDirefenciaOrigianl >= 2){
                  
                  if (Number(row.queda) == 0) {
                    this.arrKardex[index].gestion_cerrada = row.gestion;
                    this.arrKardex[index].a_cuenta_ce = "Cerrado";
                    this.arrKardex[index].queda_ce = "";
                    this.arrKardex[index].corresponde = row.corresponde;  
                  }else {
                    
                    if (Number(row.a_cuenta) == Number(row.corresponde)){
                      this.arrKardex[index].gestion_cerrada = row.gestion;
                      this.arrKardex[index].a_cuenta_ce = "completo";
                      this.arrKardex[index].queda_ce = "";
                      this.arrKardex[index].corresponde = row.corresponde; 
                    }else {
                      this.arrKardex[index].gestion_cerrada = row.gestion;
                      this.arrKardex[index].a_cuenta_ce = row.a_cuenta;
                      this.arrKardex[index].queda_ce = row.queda;
                      this.arrKardex[index].corresponde = row.corresponde;
                    }
                  }
                }else {
                  if(rowini.AnioDirefenciaOrigianl == 1) {                     
                        this.arrKardex[index].gestion_cerrada = row.gestion;
                        this.arrKardex[index].a_cuenta_ce = "Cerrado";
                        this.arrKardex[index].queda_ce = "";
                        this.arrKardex[index].corresponde = row.corresponde;                                                                
                  }else {
                    // TODO Sergio Cuando no trabajo ni un año recien se reincorporo a la institución
                    this.arrKardex[index].gestion_cerrada = row.gestion;
                    this.arrKardex[index].a_cuenta_ce = "Cerrado";
                    this.arrKardex[index].queda_ce = "";
                    this.arrKardex[index].corresponde = row.corresponde;                                                                
                  }
                }  
              }else {
                    //Cuando no Corresponde a ninguna Gestion
                    this.arrKardex[index].gestion_cerrada = row.gestion;
                    this.arrKardex[index].a_cuenta_ce = "Cerrado";
                    this.arrKardex[index].queda_ce = "";
                    this.arrKardex[index].corresponde = row.corresponde;                                                                
              }
              // 2019-2020
              if (row.gestion == this.gestionI){
                if(rowini.AnioDirefenciaOrigianl >= 2){
                  if (Number(row.a_cuenta) == Number(row.corresponde)){
                    this.arrKardex[index].gestionI = row.gestion;
                    this.arrKardex[index].a_cuenta_i = "Completo";
                    this.arrKardex[index].queda_i = "";
                    this.arrKardex[index].corresponde = row.corresponde;
                    //console.log("Entra aqui")
                  }else {
                    //console.log(row.corresponde);
                    this.arrKardex[index].gestionI = row.gestion;
                    this.arrKardex[index].a_cuenta_i = row.a_cuenta;
                    this.arrKardex[index].queda_i = row.queda;
                    this.arrKardex[index].corresponde = row.corresponde;
                  }
                }else {
                  if(rowini.AnioDirefenciaOrigianl == 1){    
                    
                    /*if (Number(row.a_cuenta) == Number(row.queda)){
                      console.log("SDaad");
                      this.arrKardex[index].gestionI = row.gestion;
                      this.arrKardex[index].a_cuenta_i = "Completo";
                      this.arrKardex[index].queda_i = "";
                      this.arrKardex[index].corresponde = row.corresponde; 
                    }   */   
                    if (Number(row.queda) == 0) {
                      this.arrKardex[index].gestionI = row.gestion;
                      this.arrKardex[index].a_cuenta_i = "Completo";
                      this.arrKardex[index].queda_i = "";
                      this.arrKardex[index].corresponde = row.corresponde;
                    }else {
                      this.arrKardex[index].gestionI = row.gestion;
                      this.arrKardex[index].a_cuenta_i = row.a_cuenta;
                      this.arrKardex[index].queda_i = row.queda;
                      this.arrKardex[index].corresponde = row.corresponde;
                    }
                   }else {
                     // Cuando sea un año y no tiene queda por que no le corresponde
                    this.arrKardex[index].gestionI = row.gestion;
                    this.arrKardex[index].a_cuenta_i = "Cerrado";
                    this.arrKardex[index].queda_i = "";
                    this.arrKardex[index].corresponde = row.corresponde;
                   }
                }           
              }
              // 2020-2021
              if (row.gestion == this.gestionF){   
                if(rowini.AnioDirefenciaOrigianl >= 2){
                  // El sw identifica si esta abieto o no esta abierto
                  if (row.swAbierto == 1){ //TODO Sergio este swAbierto identifica si a trabajado mas de 3 años
                    if (Number(row.a_cuenta) == Number(row.corresponde)){
                      this.arrKardex[index].gestionF = row.gestion;
                      this.arrKardex[index].a_cuenta_f = "Completo";
                      this.arrKardex[index].queda_f = "";
                      this.arrKardex[index].corresponde = row.corresponde;
                    }else {
                      this.arrKardex[index].gestionF = row.gestion;
                      this.arrKardex[index].a_cuenta_f = row.a_cuenta;
                      this.arrKardex[index].queda_f = row.queda;
                      this.arrKardex[index].corresponde = row.corresponde;
                    }
                  }else {
                    this.arrKardex[index].gestionF = row.gestion;
                    this.arrKardex[index].a_cuenta_f = "por Abrise";
                    this.arrKardex[index].queda_f = "";
                    this.arrKardex[index].corresponde = row.corresponde;
                  } 
                }else {
                  this.arrKardex[index].gestionF = row.gestion;
                  this.arrKardex[index].a_cuenta_f = "por Abrise";
                  this.arrKardex[index].queda_f = "";
                  this.arrKardex[index].corresponde = row.corresponde; 
                }
              }
            });
            if (rowini.estado === "1"){
              this.arrKardex[index].estado = "Act.";
            }else {
              this.arrKardex[index].estado = "Inc.";
            }
            
            this.arrKardex[index].corresponde = usersFromAPI.tablaKardex[index].gestion[0].corresponde;
            //this.arrKardex[index].corresponde = row.corresponde;  
          });

          // TODO Sergio Solo para Añadir el Corresponde 
          
          //console.log("Actualizado el arrayKardex");
          //console.log(this.arrKardex);

          if(longitudArrayKardex == 1 ){
            new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitudArrayKardex + " fila en la tabla");
            //this.toastr.show(" Se encontraron  " +  longitudArrayKardex + " fila en la tabla "  , "Mensaje");
          }else {
            new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' + longitudArrayKardex + " filas en la tabla");
            //this.toastr.show(" Se encontraron  " +  longitudArrayKardex + " filas en la tabla "  , "Mensaje");
          }
          // TODO Sergio Poner las ultimas dos Gestiones;
          //console.log("fechaActual");
          //console.log(usersFromAPI.fechaActual);
        }else {
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' + longitudArrayKardex + " filas en la tabla");
          //this.toastr.show( "Se encontraron " +longitudArrayKardex + " filas en la tabla " , "Mensaje")
        }
        
    }, error => console.error(error));
  }

  /*
    TODO: Sergio Morga
    DATE: 21-05-2021
  */
  public Buscar(){
    
    // TODO Sergio se convierte en una fecha legible para el backend
    const fecha1 = moment(Tools.dateToString(this.ngFechaIngreso));
    var fecha2 = moment('2021-11-24');
    /* console.log(fecha2.diff(fecha1, 'years'), ' dias de diferencia'); */
    //const fecha2 = Tools.dateToString(this.ngFechaIngreso);
    /* console.log(this.ngFechaIngreso); */
    
    
    /* Interface de Datos envio Kardex */
    this.datosEnvioKardex.ap_paterno = this.ngPaterno;
    this.datosEnvioKardex.ap_materno = this.ngMaterno;
    this.datosEnvioKardex.ci =  this.ngCI;
    this.datosEnvioKardex.nombre =  this.ngNombre;
    this.datosEnvioKardex.estado = this.estado;
    this.datosEnvioKardex.cas = this.ngCAS;

    // TODO Sergio DatetoString 
    //TODO Sergio se convierte la fecha date a string para enviarle al Backend
    this.datosEnvioKardex.fecha_ingreso = Tools.dateToString(this.ngFechaIngreso,2);
    this.datosEnvioKardex.fecha_ingreso_final = Tools.dateToString(this.ngFechaIngresoFinal, 2);
    /*console.log("Datos kardex ");
    console.log(this.datosEnvioKardex);
    console.log('Paterno: ' +  this.datosEnvioKardex.ap_paterno + 
                ' Materno ' + this.datosEnvioKardex.ap_materno + 
                ' Nombre ' +  this.datosEnvioKardex.nombre + 
                ' CI ' + this.datosEnvioKardex.ci + 
                ' Estados ' +  this.datosEnvioKardex.estado +
                ' Fecha Ingreso ' + this.datosEnvioKardex.fecha_ingreso);*/

    this.copiaArrKardex = new Array<TablaKardex>();
    this.arrKardex = new Array<TablaKardex>();   
    /* TODO Sergio Datos nuevos */

    this.servicio.searchKardex(this.datosEnvioKardex).subscribe((Response: any) =>
    {
      this.arrKardex = Response.tablaKardex;
      var longitudArrayKardex = Number(this.arrKardex.length);
      if (longitudArrayKardex > 0){
        // console.log("Tabla de busqueda de kardex Prueba ");
        // console.log(this.arrKardex);
        Response.tablaKardex.forEach((rowini, index) => {
          Response.tablaKardex[index].gestion.forEach((row, indexd) => {
            this.arrKardex[index].fecha_ingreso = Tools.convertirFecha((this.arrKardex[index].fecha_ingreso), 2)
            // 2018-2019
            // TODO Sergio Gestion Inicial
            if (row.gestion == this.gestionCerrada){
              if(rowini.AnioDirefenciaOrigianl >= 2){
                if (Number(row.queda) == 0) {
                  this.arrKardex[index].gestion_cerrada = row.gestion;
                  this.arrKardex[index].a_cuenta_ce = "Cerrado";
                  this.arrKardex[index].queda_ce = "";
                  this.arrKardex[index].corresponde = row.corresponde;  
                }else {
                  if (Number(row.a_cuenta) == Number(row.corresponde)){
                    this.arrKardex[index].gestion_cerrada = row.gestion;
                    this.arrKardex[index].a_cuenta_ce = "completo";
                    this.arrKardex[index].queda_ce = "";
                    this.arrKardex[index].corresponde = row.corresponde; 
                  }else {
                    this.arrKardex[index].gestion_cerrada = row.gestion;
                    this.arrKardex[index].a_cuenta_ce = row.a_cuenta;
                    this.arrKardex[index].queda_ce = row.queda;
                    this.arrKardex[index].corresponde = row.corresponde;
                  }
                }
              }else {
                if(rowini.AnioDirefenciaOrigianl == 1) {                     
                      this.arrKardex[index].gestion_cerrada = row.gestion;
                      this.arrKardex[index].a_cuenta_ce = "Cerrado";
                      this.arrKardex[index].queda_ce = "";
                      this.arrKardex[index].corresponde = row.corresponde;                                                                
                }else {
                  // TODO Sergio Cuando no trabajo ni un año recien se reincorporo a la institución
                  this.arrKardex[index].gestion_cerrada = row.gestion;
                  this.arrKardex[index].a_cuenta_ce = "Cerrado";
                  this.arrKardex[index].queda_ce = "";
                  this.arrKardex[index].corresponde = row.corresponde;                                                                
                }
              }  
            }else {
                  //Cuando no Corresponde a ninguna Gestion
                  this.arrKardex[index].gestion_cerrada = row.gestion;
                  this.arrKardex[index].a_cuenta_ce = "Cerrado";
                  this.arrKardex[index].queda_ce = "";
                  this.arrKardex[index].corresponde = row.corresponde;                                                                
            }
            // 2019-2020
            if (row.gestion == this.gestionI){
              if(rowini.AnioDirefenciaOrigianl >= 2){
                if (Number(row.a_cuenta) == Number(row.corresponde)){
                  this.arrKardex[index].gestionI = row.gestion;
                  this.arrKardex[index].a_cuenta_i = "Completo";
                  this.arrKardex[index].queda_i = "";
                  this.arrKardex[index].corresponde = row.corresponde;
                  //console.log("Entra aqui")
                }else {
                  console.log(row.corresponde);
                  this.arrKardex[index].gestionI = row.gestion;
                  this.arrKardex[index].a_cuenta_i = row.a_cuenta;
                  this.arrKardex[index].queda_i = row.queda;
                  this.arrKardex[index].corresponde = row.corresponde;
                }
              }else {
                if(rowini.AnioDirefenciaOrigianl == 1){                    
                  if (Number(row.queda) == 0) {
                    this.arrKardex[index].gestionI = row.gestion;
                    this.arrKardex[index].a_cuenta_i = "Cerrado";
                    this.arrKardex[index].queda_i = "";
                    this.arrKardex[index].corresponde = row.corresponde;
                  }else {
                    this.arrKardex[index].gestionI = row.gestion;
                    this.arrKardex[index].a_cuenta_i = row.a_cuenta;
                    this.arrKardex[index].queda_i = row.queda;
                    this.arrKardex[index].corresponde = row.corresponde;
                  }
                 }else {
                   // Cuando sea un año y no tiene queda por que no le corresponde
                  this.arrKardex[index].gestionI = row.gestion;
                  this.arrKardex[index].a_cuenta_i = "Cerrado";
                  this.arrKardex[index].queda_i = "";
                  this.arrKardex[index].corresponde = row.corresponde;
                 }
              }           
            }
            // 2020-2021
            if (row.gestion == this.gestionF){   
              if(rowini.AnioDirefenciaOrigianl >= 2){
                // El sw identifica si esta abieto o no esta abierto
                if (row.swAbierto == 1){ //TODO Sergio este swAbierto identifica si a trabajado mas de 3 años
                  if (Number(row.a_cuenta) == Number(row.corresponde)){
                    this.arrKardex[index].gestionF = row.gestion;
                    this.arrKardex[index].a_cuenta_f = "Completo";
                    this.arrKardex[index].queda_f = "";
                    this.arrKardex[index].corresponde = row.corresponde;
                  }else {
                    this.arrKardex[index].gestionF = row.gestion;
                    this.arrKardex[index].a_cuenta_f = row.a_cuenta;
                    this.arrKardex[index].queda_f = row.queda;
                    this.arrKardex[index].corresponde = row.corresponde;
                  }
                }else {
                  this.arrKardex[index].gestionF = row.gestion;
                  this.arrKardex[index].a_cuenta_f = "por Abrise";
                  this.arrKardex[index].queda_f = "";
                  this.arrKardex[index].corresponde = row.corresponde;
                } 
              }else {
                this.arrKardex[index].gestionF = row.gestion;
                this.arrKardex[index].a_cuenta_f = "por Abrise";
                this.arrKardex[index].queda_f = "";
                this.arrKardex[index].corresponde = row.corresponde; 
              }
            }
          });
          if (rowini.estado === "1"){
            this.arrKardex[index].estado = "Act.";
          }else {
            this.arrKardex[index].estado = "Inc.";
          }
        });
        if(longitudArrayKardex == 1 ){
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitudArrayKardex + " fila en la tabla");
          //this.toastr.show(" Se encontraron  " +  longitudArrayKardex + " fila en la tabla "  , "Mensaje");
        }else {
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitudArrayKardex + " filas en la tabla");
          //this.toastr.show(" Se encontraron  " +  longitudArrayKardex + " filas en la tabla "  , "Mensaje");
        }
        
      }else {
        new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitudArrayKardex + " filas en la tabla");
        //this.toastr.show("Se encontraron " + longitudArrayKardex + " filas en la tabla " , "Mensaje");
      }
    },error => console.error(error));



  }

  public clearDate(){
    /*
      Limpieza de filtros
    */ 
    this.ngFechaIngreso = '';
    this.ngFechaIngresoFinal = '';
    this.ngPaterno = '';
    this.ngMaterno = '';
    this.ngNombre = '';
    this.ngCI = '';
    this.ngCAS = '';
    this.estado = 0;
    this.sntNotificacion.open(null, 'Se limpio filtros de busqueda');

  }
  public botonPrueba() {

    console.log("Entra al boton Prueba");
    this.sntNotificacion.open(null, 'Es una Prueba de archivo de kardex');

  }

  public editar() {
    //console.log("Cuando se manda " + this.dgTablaKardex.getSelectedItem()[0].fecha_ingreso);
    //console.log("Cuando se transforma");
    
    /*fecha = Tools.dateToString(fecha, 2);
    console.log(fecha);*/
    //const fechaIngreso =  Tools.stringToDate(row.fecha_ingreso);
    /*console.log("Dato ingresado del ID");
    console.log(this.dgTablaKardex.getSelectedItem()[0].id);
    console.log("Tabla Kardex");
    console.log(this.dgTablaKardex);*/
    if(this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Seleccione un item para editar', 'Mensaje');
      return;
    }else {
      var fecha = Tools.stringToDate(this.dgTablaKardex.getSelectedItem()[0].fecha_ingreso);
      console.log(fecha);
      new MsgSiapComponent(this.dialog).msgCustom(DialogEditarKardex,{
        id :this.dgTablaKardex.getSelectedItem()[0].id,
        ap_paterno:this.dgTablaKardex.getSelectedItem()[0].ap_paterno,
        ap_materno:this.dgTablaKardex.getSelectedItem()[0].ap_materno,
        nombres:this.dgTablaKardex.getSelectedItem()[0].nombre,
        ci:this.dgTablaKardex.getSelectedItem()[0].ci,
        fecha_ingreso:fecha,
        cas:this.dgTablaKardex.getSelectedItem()[0].cas,
        cargo:this.dgTablaKardex.getSelectedItem()[0].cargo,
        idCargo: this.dgTablaKardex.getSelectedItem()[0].idcargo,
        item:this.dgTablaKardex.getSelectedItem()[0].item,  
        id_unidad:this.dgTablaKardex.getSelectedItem()[0].id_unidad    
      },
        result => {
          if(result.opcAction === 1){
            this.sntNotificacion.open(null, 'Un item de Kardex fue modificado');
            this.actualizarTabla();
          }
        }
      )
    }
  }


  public actualizarGestion(){ 

    console.log("Tabla Kardex ");
    console.log("Esta es al tabla kardex");
    console.log(this.arrKardex);

    if (this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Selecccion un item para añadir vacación', 'Mensaje');
      return;
    }else {
      new MsgSiapComponent(this.dialog).msgCustom(DialogActualizarVacacion, {
        corresponde: this.dgTablaKardex.getSelectedItem()[0].corresponde,
        ci: this.dgTablaKardex.getSelectedItem()[0].ci,
        fecha_ingreso: this.dgTablaKardex.getSelectedItem()[0].fecha_ingreso,
        cas: this.dgTablaKardex.getSelectedItem()[0].cas,
        gestionF:this.dgTablaKardex.getSelectedItem()[0].gestionF,
        gestionI:this.dgTablaKardex.getSelectedItem()[0].gestionI
      }, result => {
        if(result.opcAction === 1){
          this.sntNotificacion.open(null, 'Se añadio la nueva gestion correctamente ');
           
          console.log(result.id);
          // TODO Sedeges en desarollo
          
          new MsgSiapComponent(this.dialog).msgCustom(DialogAnadirCuentaQueda,{
            idGestion: result.id,
            corresponde: this.dgTablaKardex.getSelectedItem()[0].corresponde,
          },result =>{
            if(result.opcAction === 1){
              this.sntNotificacion.open(null, 'Se añadieron a cuenta y queda exitosamente ');
              this.actualizarTabla();
            }
          })


          //Realizar un dialogo solo para añadir lasdf
          //this.actualizarTabla();
         }
      });
    }
  }


  public vacacion() {
    //console.log("Sergio Datos");
    //console.log(this.arrKardex);
    if (this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Selecccion un item para añadir vacación', 'Mensaje');
      return;
    }else {
      this.arrGestionEnviar = new Array<GestionEnviar>();
      var gestionINumeral = Number(this.dgTablaKardex.getSelectedItem()[0].gestionI)-1
      var strGestionInicio = gestionINumeral + " - " + this.dgTablaKardex.getSelectedItem()[0].gestionI;
      var gestionFNumeral = Number(this.dgTablaKardex.getSelectedItem()[0].gestionF)-1
      var strGestionFinal = gestionFNumeral + " - " + this.dgTablaKardex.getSelectedItem()[0].gestionF;

      this.arrGestionEnviar.push({id:0, gestion: this.dgTablaKardex.getSelectedItem()[0].gestionI, gestion_com: strGestionInicio});
      this.arrGestionEnviar.push({id:1, gestion: this.dgTablaKardex.getSelectedItem()[0].gestionF, gestion_com: strGestionFinal});
      // TODO Sergio Entra un dialogo para preguntar que tipo de gestion quiere escoger
        //this.opendialogValidacionCuenta(this.arrGestionEnviar);
      new MsgSiapComponent(this.dialog).msgCustom(DialogQuestionGestion, {
      arrGestion : this.arrGestionEnviar
    }, result => {
      if(result.opcAction === 1){
        this.sntNotificacion.open(null, 'Usted Escogio la Siguiente gestion ' + result.id);
         this.openVacacion(result.id);
       }
    });
    }
  }
  public calcularAniosTrabajados(){
    if (this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Selecccion un item para calcular los años trabajados', 'Mensaje');
      return;
    }else {
      console.log(this.fechaActual1);
        var fechaInicio = moment(this.dgTablaKardex.getSelectedItem()[0].fecha_ingreso) ;
        var fechaFinal = moment(this.fechaActual1) ;
        /*var anioTrabajado = fechaFinal.diff(fechaInicio, 'years'); 
        var mesesTrabajado = fechaFinal.diff(fechaInicio, 'months') % 12; 
        var diasTrabajado = fechaFinal.diff(fechaInicio, 'days')% 365; */

        var diferenciaFecha = this.dgTablaKardex.getSelectedItem()[0].diferenciaFecha;
        //this.sntNotificacionCentral.open(null, 'De acuerdo a su fecha de ingreso usted trabajo  ' +anioTrabajado +"/"+ mesesTrabajado + "/"+diasTrabajado);
        this.sntNotificacionCentral.open(null, 'De acuerdo a su fecha de ingreso usted trabajo  ' + diferenciaFecha);
        console.log(fechaFinal.diff(fechaInicio, 'years'), ' dias de diferencia');   
    }
    
   /* console.log("Fecha Actual");
    console.log(this.fechaActual);

    var fecha1 = moment('2015-11-24');
    var fecha2 = moment('2021-10-24');
    console.log("Fecha 1: " + fecha1 + " Fecha 2: " +  fecha2 );
    console.log("Esta es la fecha ya con la diferencia");

      console.log(fecha2.diff(fecha1, 'years'), ' dias de diferencia');
      
    let date: Date = new Date();
    console.log("Fecha de hoy = " + date); 
    var fechaHoy = Tools.dateToString(date, 2);
    console.log("Esta es la Fecha de hoy " + fechaHoy);*/
    // Fecha de ingreso
  }
  openVacacion(gestionAEscoger: any){
    // console.log("Esta es la gestion que usted escogio");
    // console.log(gestionAEscoger);
    if (this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Seleccione un item para sacar vacacion', 'Mensaje');
      return;
    } else {
      this.dgTablaKardex.getSelectedItem()[0].gestion.forEach(rowGestion => {
        if (Number(rowGestion.gestion) === Number(gestionAEscoger)){
          this.auxQueda = Number(rowGestion.queda);
          return;
        }
      });

      if(this.auxQueda === 0){
        this.toastr.warning('No puede Sacar Vacacion por que no cuenta con dias disponibles', 'Mensaje');
      }else {
        new MsgSiapComponent(this.dialog).msgCustom(DialogACuentaVacacion, {
          item: this.dgTablaKardex.getSelectedItem()[0].item,
          id: this.dgTablaKardex.getSelectedItem()[0].id,                  
          corresponde: this.dgTablaKardex.getSelectedItem()[0].corresponde,
          ci: this.dgTablaKardex.getSelectedItem()[0].ci,
          queda_f: this.dgTablaKardex.getSelectedItem()[0].queda_f,
          queda_i: this.dgTablaKardex.getSelectedItem()[0].queda_i,
          a_cuenta_i: this.dgTablaKardex.getSelectedItem()[0].a_cuenta_i,
          a_cuenta_f: this.dgTablaKardex.getSelectedItem()[0].a_cuenta_f,
          gestion_f: this.dgTablaKardex.getSelectedItem()[0].gestionF,
          gestion_i: this.dgTablaKardex.getSelectedItem()[0].gestionI,
          gestionEscoger: gestionAEscoger      
      }, result => {
          if(result.opcAction === 1){
              this.sntNotificacion.open(null, 'Un item de kardex saco una vacacion');
              // this.Buscar();
              this.actualizarTabla();
          }
        });
      }  
    }
  }
  // @description para preguntar que tipo de gestion se va a escoger

  opendialogValidacionCuenta(arrGestion: GestionEnviar[]): void {
  
  }

  public retiro(){
    if (this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Seleccione un item para inhabilitar', 'Mensaje');
      return;
    } else {
      console.log("Datos ");
      console.log(this.dgTablaKardex.getSelectedItem()[0].estado);
      if(this.dgTablaKardex.getSelectedItem()[0].estado === "Inactivo"){
        this.toastr.info("Este Item ya esta desabilitado");
        return;
      }else {
        new MsgSiapComponent(this.dialog).msgCustom(DialogItemRetiro, {
          id: this.dgTablaKardex.getSelectedItem()[0].id,
          item: this.dgTablaKardex.getSelectedItem()[0].item,
          estado: this.dgTablaKardex.getSelectedItem()[0].estado,
          ci: this.dgTablaKardex.getSelectedItem()[0].ci
        }, result => {
            if(result.opcAction === 1){
                this.sntNotificacion.open(null, 'Un item Fue Inabilitado ');
                this.actualizarTabla();
            }
        });
      }
    }
  }

  public eliminar(){
    if (this.dgTablaKardex.getSelectedItem().length === 0) {
      this.toastr.warning('Seleccione un item para Desabilitar un item de kardex', 'Mensaje');
      return;
    }else {
      new MsgSiapComponent(this.dialog).msgDialog({title: MsgSiapDefault.ALERT, message: '¿Esta seguro de eliminar el item seleccionado?'}, 'Si', action => {
        if(action === true){
          // TODO Sergio En la siguiente linea de codigo se manda el id Correspondiente para eliminar el archivo
            this.idEliminar = this.dgTablaKardex.getSelectedItem()[0].id;

            this.servicio.eliminarArchivoKArdex(this.idEliminar).subscribe((response: any) =>
            {
              if (response == 1){
                this.sntNotificacion.open(null, 'El item Kardex fue Desabilitado con exito');
                this.actualizarTabla();
              }
            }, error => console.error(error));
        }
      });
    }
  }


  public async imprimir()
  {
    const pdf = new PdfMakeWrapper();
    pdf.add(
      new Txt(' ').bold().end
    );
    pdf.pageSize('letter');
    
    pdf.add(
      new Table([
        [
          [
            new Txt('').bold().alignment('center').color('white').end,
            ],
          [
            new Txt("Fecha: " + this.fechaActual).fontSize(9).alignment('right').end
            ]
       
          ]
    ]).layout('noBorders').widths([440,80]).end
    );

    pdf.add(
      new Table([
        [
          await new Img('./assets/fotoLogoSedegesPDF.jpg').fontSize(10).build(),
                new Table([
                  [
                    new Txt('GOBIERNO AUTONOMO DEPARTAMENTAL DE LA PAZ').bold().alignment('center').end,
                    ],
                  [
                    new Txt(' SERVICIO DEPARTAMENTAL DE GESTION SOCIAL ').bold().alignment('center').end
                    ],
                  [
                    new Txt('REPORTE').bold().alignment('center').end
                    ]
              ]).layout('noBorders').widths([400]).end
          ]
    ]).layout('noBorders').widths([60,460]).end
    );

    pdf.add(
      new Txt(' ').bold().end
    );

    pdf.add(
      new Table([
        [ 
          new Txt('Item').alignment('left').fontSize(8).color('red').end,
          new Txt('Estado').alignment('left').fontSize(8).color('red').end,
          new Txt('Paterno').alignment('left').fontSize(9).color('red').end,
          new Txt('Materno').alignment('left').fontSize(9).color('red').end,
          new Txt('Nombre').alignment('left').fontSize(9).color('red').end,
          new Txt('C.I.').alignment('left').fontSize(9).color('red').end,
          new Txt('Unidad').alignment('left').fontSize(9).color('red').end,
          new Txt('Cargo ').alignment('left').fontSize(9).color('red').end,
          new Txt('Ingreso').alignment('left').fontSize(9).color('red').end,
          new Txt('Cas').alignment('left').fontSize(8).color('red').end,
          new Txt('Corr.').alignment('left').fontSize(8).color('red').end,
          new Txt(String(this.gestionCerrada)).alignment('left').fontSize(8).color('red').end,
          new Txt("Queda " + String(this.gestionI)).alignment('left').fontSize(7.5).color('red').end,
          new Txt("Queda " +String(this.gestionF)).alignment('left').fontSize(7.5).color('red').end,
        ],
    ]).widths([19, 25, 43, 43, 43, 33, 40, 40, 42, 15, 17, 18, 20, 20]).end
    );

    this.arrKardex.forEach((row, index) => {
      pdf.add(
        new Table([
          [ 
            new Txt(String(row.item)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.estado)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.ap_paterno)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.ap_materno)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.nombre)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.ci)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.nom_unidad)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.cargo)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.fecha_ingreso)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.cas)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.corresponde)).alignment('left').fontSize(8).color('black').end,
            new Txt("Cerr.").alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.queda_i)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.queda_f)).alignment('left').fontSize(8).color('black').end,
          ],
      ]).widths([19, 25, 43, 43, 43, 33, 40, 40, 42, 15, 17, 18, 20, 20]).end
      );
    });
    pdf.create().open();

  }

  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }

  public pruebaMoment() {

    var fecha1 = moment('2015-11-24');
    var fecha2 = moment('2021-10-24');
    console.log("Fecha 1: " + fecha1 + " Fecha 2: " +  fecha2 );
    console.log("Esta es la fecha ya con la diferencia");

    console.log(fecha2.diff(fecha1, 'years'), ' dias de diferencia');
    
   let date: Date = new Date();
   console.log("Fecha de hoy = " + date); 
   var fechaHoy = Tools.dateToString(date, 2);
   console.log("Esta es la Fecha de hoy " + fechaHoy);
  }


}


// Prueba de componente Simple Para Manejar 
/*
@Component({
  selector: 'dialog-question-gestion',
  templateUrl: 'dialog-question-gestion.html'
 
})
export class DialogQuestionGestion {
  
  constructor(
    public dialogRef: MatDialogRef<DialogQuestionGestion>,
    @Inject(MAT_DIALOG_DATA) public data:arrGestion) {

      //console.log("Estos son los datos del data  " + this.data.corresponde);
    }

  onNoClick(): void {
    this.dialogRef.close(false);
  }
}*/