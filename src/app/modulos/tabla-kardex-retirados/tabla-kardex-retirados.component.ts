import { Component, OnInit, ViewChild } from '@angular/core';
import { Tools } from 'src/app/tool/tools';
import * as moment from 'moment';
import { GridSelectionComponent } from 'src/app/lib/grid-selection/grid-selection.component';
import { SiapNotificationComponent } from 'src/app/lib/siap-notification/siap-notification.component';
import { SiapGridTemplate, SiapGridTemplateMobile } from 'src/app/tool/siap-model';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MsgSiapComponent } from 'src/app/lib/msg-siap/msg-siap.component';
import { PdfMakeWrapper , Txt, Columns, Table, Cell, Img } from 'pdfmake-wrapper';
import { DatosEnvioKardexRetirado } from 'src/app/interfaces/datos-envio-kardex-retirado';
import { TablaKardexRetiro } from 'src/app/interfaces/tabla-kardex-retiro';
import { DialogEditarRetirados } from './dialog-editar-retirados';
import { DatosEnvioKardex } from 'src/app/interfaces/datos-envio-kardex';

export interface CASEnv {
  id:number;
  gestion:string;
}
@Component({
  selector: 'app-tabla-kardex-retirados',
  templateUrl: './tabla-kardex-retirados.component.html',
  styleUrls: ['./tabla-kardex-retirados.component.css']
})
export class TablaKardexRetiradosComponent implements OnInit {

  public ngPaterno = '';
  public ngMaterno = '';
  public ngNombre = '';
  public ngCI = '';
  public ngFechaRetiro = '';
  public ngFechaRetiroFinal = '';
  public ngCAS = "";  
  public arrCAS = new Array<CASEnv>();
  public fechaActual = "";

 // TODO Sergio TAbla KArdexREtirados
  public datosEnvioKardexRetirados: DatosEnvioKardexRetirado = {paterno: '', materno: '', nombre: '', ci: 0, estado: 0, fecha_retiro: '', fecha_retiro_final: "", cas: ""}; 

  public arrDatosPrueba = [{id:1, nom:'Sergio'}, {id:2, nom:'Gary'},{id:1, nom:'Brenda'}];
  public filterPost = '';
  
   public arrKardex = new Array<TablaKardexRetiro>();   
  //public arrKardexCopia = new Array<TablaKardex>();   
  //public arrGestion = new Array<Gestion>();
  
  // arrKardex.push()

                      /*  1: habilitado, 2: inhabilitado */ 
  public arrEstado = [ {id:1, estado: 'Activo'},{id:2, estado: 'Pasivo'} ];
  
  @ViewChild(GridSelectionComponent) dgTablaKardexRetirados: GridSelectionComponent;
  @ViewChild(SiapNotificationComponent)  sntNotificacion: SiapNotificationComponent;
  
  public dgTemplate: Array<SiapGridTemplate> = [
    {width: '4%', title: 'Nro', label: 'indice', description: 'Indice', align: 'left'},
    {width: '4%', title: 'Estado', label: 'estado', description: 'Estado', align: 'left'},
    {width: '10%', title: 'Paterno', label: 'ap_paterno', description: 'Paterno', align: 'left'},
    {width: '10%', title: 'Materno', label: 'ap_materno', description: 'Materno', align: 'left'},
    {width: '10%', title: 'Nombres', label: 'nombre', description: 'Nombre', align: 'left'},
    {width: '10%', title: 'CI', label: 'ci', description: 'CI', align: 'left'}, 
    {width: '4%', title: 'Exp.', label: 'expedido', description: 'Expedido', align: 'left'}, 
    {width: '4%', title: 'CAS', label: 'cas', description: 'Certificado de Calificación Unica', align: 'left'},
    {width: '15%', title: 'Fecha de retiro', label: 'fecha_retiro', description: 'Fecha de Retiro', align: 'right'},
    {width: '29%', title: 'Motivo', label: 'motivo', description: 'Motivo de retiro', align: 'right'},
  ];

  public dgTemplateMobile: SiapGridTemplateMobile = {
    LT: 'indice',
    LTLabel: 'Indice: ',
    LB: 'estado',
    LBLabel: 'Estado: ',
    RT: 'paterno',
    RTLabel : 'Paterno: ',
    RB: 'materno',
    RBLabel: 'Materno: ',
    LTBotomI: 'nombre',
    LTLabelBotomI: 'Nombre:',
    RTBotomD: 'ci',
    RTLabelBotomD: 'CI:'
  };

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
    this.actualizarTabla();
    this.servicio.libreriaFecha().subscribe((fecha:any)=>{
      this.fechaActual = fecha;
    }, error =>console.error(error));
  }
  

  public actualizarTabla(){
    /* Siempre Vaciar al volver a consultar*/ 
    //this.copiaArrKardex = new Array<TablaKardex>();
    this.arrKardex = new Array<TablaKardexRetiro>();   
    this.servicio.consultarTablakardexRetiro().subscribe((usersFromAPI: TablaKardexRetiro[]) => 
    {
        this.arrKardex = usersFromAPI;
        var longitud = this.arrKardex.length;
        if (longitud > 0){
          usersFromAPI.forEach((row, index) => {
            if(row.estado === "2"){
              this.arrKardex[index].estado = "Inc."; 
            }else {
              this.arrKardex[index].estado = "Act."; 
            }
          });

          if (longitud == 1){
            new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " fila en la tabla");    
          }else {
            new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " filas en la tabla");  
          }
        }else {
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " filas en la tabla");
        }
      
    }, error => console.error(error));
  }

  /*
    TODO: Sergio Morga
    DATE: 21-05-2021
  */
  public Buscar(){
   
    this.datosEnvioKardexRetirados.paterno = this.ngPaterno;
    this.datosEnvioKardexRetirados.materno = this.ngMaterno;
    this.datosEnvioKardexRetirados.ci =  Number(this.ngCI);
    this.datosEnvioKardexRetirados.nombre =  this.ngNombre;
    this.datosEnvioKardexRetirados.cas = this.ngCAS;
    this.datosEnvioKardexRetirados.fecha_retiro = Tools.dateToString(this.ngFechaRetiro,2);
    this.datosEnvioKardexRetirados.fecha_retiro_final = Tools.dateToString(this.ngFechaRetiroFinal,2);
   
    this.arrKardex = new Array<TablaKardexRetiro>();
    /* TODO Sergio Datos nuevos */

    this.servicio.buscarTablaRetiroKArdex(this.datosEnvioKardexRetirados).subscribe((Response: any) =>
    {
      this.arrKardex = Response;
      var longitud = this.arrKardex.length;
      if (longitud > 0){
        Response.forEach((row, index) => {
          if(row.estado === "2"){
            this.arrKardex[index].estado = "Inc."; 
          }else {
            this.arrKardex[index].estado = "Act."; 
          }
        });
        if (longitud == 1){
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " fila en la tabla");  
        }else{
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " filas en la tabla");  
        }
      }else {
        new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " filas en la tabla");  
      }
      
    },error => console.error(error));



  }

  public clearDate(){
    /*
      Limpieza de filtros
    */ 
    //this.ngFechaIngreso = '';
    this.ngPaterno = '';
    this.ngMaterno = '';
    this.ngNombre = '';
    this.ngCI = '';
    this.ngCAS = '';
    this.ngFechaRetiro = '';
    this.ngFechaRetiroFinal = '';
    this.sntNotificacion.open(null, 'Se limpio filtros de busqueda');

  }
  public botonPrueba() {
    this.sntNotificacion.open(null, 'Es una Prueba de archivo de kardex');
  }

  public editar(){
    console.log("Datos de la tabla de Kardex");
    console.log(this.arrKardex);
    if (this.dgTablaKardexRetirados.getSelectedItem().length === 0){
       this.toastr.warning("Seleccione un item para editar", "Mensaje"); 
       return;
    }else {
      new MsgSiapComponent(this.dialog).msgCustom(DialogEditarRetirados,{
        nombre: this.dgTablaKardexRetirados.getSelectedItem()[0].nombre,
        paterno:this.dgTablaKardexRetirados.getSelectedItem()[0].ap_paterno,
        materno:this.dgTablaKardexRetirados.getSelectedItem()[0].ap_materno,
        fecha:this.dgTablaKardexRetirados.getSelectedItem()[0].fecha_retiro,
        motivo:this.dgTablaKardexRetirados.getSelectedItem()[0].motivo,
        gestion:this.dgTablaKardexRetirados.getSelectedItem()[0].gestion,
        ci:this.dgTablaKardexRetirados.getSelectedItem()[0].ci
      },
      result => {
        if(result.opcAction === 1){
          this.sntNotificacion.open(null, "Un item de un Funcionario retirado fue modificado");
          this.actualizarTabla();
        }
      })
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
                    new Txt('REPORTE DE FUNCIONARIOS RETIRADOS').bold().alignment('center').end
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
          new Txt('Nro').alignment('left').fontSize(8).color('red').end,
          new Txt('Estado').alignment('left').fontSize(8).color('red').end,
          new Txt('Paterno').alignment('left').fontSize(8).color('red').end,
          new Txt('Materno').alignment('left').fontSize(9).color('red').end,
          new Txt('Nombre').alignment('left').fontSize(9).color('red').end,
          new Txt('C.I.').alignment('left').fontSize(9).color('red').end,
          new Txt('Exp.').alignment('left').fontSize(9).color('red').end,
          new Txt('CAS').alignment('left').fontSize(9).color('red').end,
          new Txt('Fecha Retiro ').alignment('left').fontSize(9).color('red').end,
          new Txt('Motivo').alignment('left').fontSize(9).color('red').end
        ],
    ]).widths([20, 30, 45, 45, 45, 40, 25, 25, 50, 120]).end
    );

    console.log(" Array Retirados");
    console.log(this.arrKardex);

    this.arrKardex.forEach((row, index) => {
      pdf.add(
        new Table([
          [ 
            new Txt(String(row.indice)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.estado)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.ap_paterno)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.ap_materno)).alignment('left').fontSize(9).color('black').end,
            new Txt(String(row.nombre)).alignment('left').fontSize(9).color('black').end,
            new Txt(String(row.ci)).alignment('left').fontSize(9).color('black').end,
            new Txt(String(row.expedido)).alignment('left').fontSize(9).color('black').end,
            new Txt(String(row.cas)).alignment('left').fontSize(9).color('black').end,
            new Txt(String(row.fecha_retiro)).alignment('left').fontSize(9).color('black').end,
            new Txt(String(row.motivo)).alignment('left').fontSize(9).color('black').end
          ],
      ]).widths([20, 30, 45, 45, 45, 40, 25, 25, 50, 120]).end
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
