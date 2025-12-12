import { Component, OnInit, ViewChild } from '@angular/core';
import { SiapGridTemplate, SiapGridTemplateMobile } from 'src/app/tool/siap-model';
import { SdgGridSelectionComponent } from 'src/app/lib/sdg-grid-selection/sdg-grid-selection.component';
import { GridSelectionComponent } from 'src/app/lib/grid-selection/grid-selection.component';
import { TablaKardex } from 'src/app/interfaces/tabla-kardex';
import { ConeccionServicioService } from "src/app/servicio/coneccion-servicio.service"; 
import { ToastrService } from 'ngx-toastr';
import { SiapNotificationComponent } from 'src/app/lib/siap-notification/siap-notification.component'
import * as moment from 'moment';
import { MsgSiapComponent, MsgSiapDefault } from 'src/app/lib/msg-siap/msg-siap.component';
/*Componente Dialogo para Editar  */ 
import { DialogEditarKardex } from 'src/app/modulos/tabla-kardex/dialog-editar-kardex';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { isGeneratedFile } from '@angular/compiler/src/aot/util';
import { DatosEnvioKardex } from 'src/app/interfaces/datos-envio-kardex';
import { TablaSacarVacacion } from 'src/app/interfaces/tabla-sacar-vacacion';
import { DatosEnviarVacacion } from 'src/app/interfaces/datos-enviar-vacacion';
// Importación para impresiones en PDF
import { PdfMakeWrapper , Txt, Columns, Table, Cell, Img } from 'pdfmake-wrapper';
import { Tools } from 'src/app/tool/tools';

@Component({
  selector: 'app-tabla-vacacion-kardex',
  templateUrl: './tabla-vacacion-kardex.component.html',
  styleUrls: ['./tabla-vacacion-kardex.component.css']
})
export class TablaVacacionKardexComponent implements OnInit {

  public datosEnvio: DatosEnviarVacacion =  {paterno: '', materno: '', nombre: '', ci:'', fecha_final: '', fecha_inicio:''};

  public ngCI = '';
  public ngPaterno = '';
  public ngMaterno = '';
  public ngNombre = '';
  public ngFechaInicio = '';
  public ngFechaFinal = '';
  public fechaActual = "";
  
  //public arrKardex = [];
  public arrKardex = new Array<TablaSacarVacacion>(); 
  public copiaArrKardex = new Array<TablaSacarVacacion>();   
  public dgTemplate: Array<SiapGridTemplate> = [
    {width: '5%', title: 'Nro', label: 'indice', description: 'Indice', align: 'left'},
    {width: '10%', title: 'Nombre', label: 'nombre', description: 'Nombre', align: 'left'},
    {width: '10%', title: 'Ap Paterno', label: 'ap_paterno', description: 'Apellido Paterno', align: 'left'},
    {width: '10%', title: 'Ap MAterno', label: 'ap_materno', description: 'Apellido Materno', align: 'left'},
    {width: '12%', title: 'CI', label: 'ci', description: 'Cedula de Identidad', align: 'left'},
    {width: '10%', title: 'Fecha del ', label: 'fecha_del', description: 'Fecha del', align: 'left'},
    {width: '10%', title: 'Fecha Hasta', label: 'fecha_hasta', description: 'Fecha Hasta', align: 'left'},
    {width: '10%', title: 'Fecha Solicitud', label: 'fecha_solicitud', description: 'Fecha de Solicitud', align: 'left'},
    {width: '5%', title: 'Gestion', label: 'gestion', description: 'gestion de la vacacion', align: 'left'},
    {width: '8%', title: 'Total dias', label: 'dias_que_saco', description: 'Total dias Queda', align: 'left'},
    {width: '10%', title: 'Fecha de Incorporacion', label: 'fecha_incorporacion', description: 'Fecha de incorporacion', align: 'left'},
  ];

  public dgTemplateMobile: SiapGridTemplateMobile = {
    LT: 'indice',
    LTLabel: 'Indice: ',
    LB: 'ap_paterno',
    LBLabel: 'Paterno: ',
    RT: 'ap_materno',
    RTLabel : 'Materno: ',
    RB: 'nombre',
    RBLabel: 'Nombre: ',
    LTBotomI: 'fecha_del',
    LTLabelBotomI: 'Fecha del: ',
    RTBotomD: 'fecha_solicitud',
    RTLabelBotomD: 'Fecha de solicitud: '
  };

  @ViewChild(GridSelectionComponent) dgTablaKardex: GridSelectionComponent;
  @ViewChild(SiapNotificationComponent)  sntNotificacion: SiapNotificationComponent;
  
  constructor(private servicio: ConeccionServicioService, 
    private toastr: ToastrService, 
    public dialog: MatDialog, 
    public snbMensaje: MatSnackBar) { 

  }

  ngOnInit(): void {
    this.buscar();
  }

  public buscar(){
    
    this.copiaArrKardex = new Array<TablaSacarVacacion>();
    this.servicio.buscarVacacionCI().subscribe((usersFromAPI: any) => 
    {
      console.log("Tabla doc");
      console.log(usersFromAPI.tablaVacacion);
      /*
        fecha_del: "2021-08-19"
        fecha_hasta: "2021-08-31"
        fecha_incorporacion: "2021-08-31"
        fecha_solicitud: "2021-08-19"
        // this.arrKardex[index].fecha_ingreso = Tools.convertirFecha((this.arrKardex[index].fecha_ingreso), 2)
      */ 
      this.copiaArrKardex = usersFromAPI.tablaVacacion;

      this.copiaArrKardex.forEach((row, index) => {
          this.copiaArrKardex[index].fecha_del =  Tools.convertirFecha(row.fecha_del, 2);
          this.copiaArrKardex[index].fecha_hasta =  Tools.convertirFecha(row.fecha_hasta, 2);
          this.copiaArrKardex[index].fecha_incorporacion =  Tools.convertirFecha(row.fecha_incorporacion, 2);
          this.copiaArrKardex[index].fecha_solicitud =  Tools.convertirFecha(row.fecha_solicitud, 2);
      });

      
      var longitudArrayKArdex = Number(this.copiaArrKardex.length);
      /*this.gestionI = this.arrKardex[0].gestionI; 
      this.gestionF = this.arrKardex[0].gestionF;*/
      if (longitudArrayKArdex > 0 ){
        /*this.gestionI = this.arrKardex[0].gestionI; 
        this.gestionF = this.arrKardex[0].gestionF;*/
        console.log("Datos De Tabla Kardex ");
        console.log(this.copiaArrKardex);
        this.fechaActual = usersFromAPI.fechaActual;
        if(longitudArrayKArdex == 1 ){
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' + longitudArrayKArdex + " fila en la tabla");
          //this.toastr.show(" Se encontraron  " +  longitudArrayKArdex + " fila en la tabla "  , "Mensaje");
        }else {
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' + longitudArrayKArdex + " filas en la tabla");
          //this.toastr.show(" Se encontraron  " +  longitudArrayKArdex + " filas en la tabla "  , "Mensaje");
        }
        //this.limpiar();

      }else {
        new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' + longitudArrayKArdex + " filas en la tabla");
        //this.toastr.show(" Se encontraron  " +  longitudArrayKArdex + " filas en la tabla "  , "Mensaje");
      }
    }, error => console.error(error));

    
   /* if (this.ngCI){
  
    }else {
      this.toastr.success('No hay ninguna CI en el cuadro de texto', 'Mensaje');
      console.log("NO se encontro datos");
    }*/
       // this.copiaArrKardex = new Array<TablaKardex>();
    
  }

  public buscardatos(){
      //Limpieza
      this.copiaArrKardex = new Array<TablaSacarVacacion>();
  
      this.datosEnvio.ci = this.ngCI;
      this.datosEnvio.paterno = this.ngPaterno;
      this.datosEnvio.materno = this.ngMaterno;
      this.datosEnvio.nombre =  this.ngNombre;
      //this.ngFechaInicio.  
      var fechaInicial  =  moment(this.ngFechaInicio);
      console.log("Este es el mes acta");
      console.log(fechaInicial.month());
      this.datosEnvio.fecha_inicio = Tools.dateToString(this.ngFechaInicio,2);
      this.datosEnvio.fecha_final =  Tools.dateToString(this.ngFechaFinal,2);
  
        this.servicio.buscarVacacionDatos(this.datosEnvio).subscribe((usersFromAPI: any) => 
        {
          console.log(usersFromAPI);
          this.copiaArrKardex = usersFromAPI.tablaVacacion;
          var longitudArrayKArdex = Number(this.copiaArrKardex.length);

          
  
          if (longitudArrayKArdex > 0 ){

            this.copiaArrKardex.forEach((row, index) => {
              this.copiaArrKardex[index].fecha_del =  Tools.convertirFecha(row.fecha_del, 2);
              this.copiaArrKardex[index].fecha_hasta =  Tools.convertirFecha(row.fecha_hasta, 2);
              this.copiaArrKardex[index].fecha_incorporacion =  Tools.convertirFecha(row.fecha_incorporacion, 2);
              this.copiaArrKardex[index].fecha_solicitud =  Tools.convertirFecha(row.fecha_solicitud, 2);
          });
            /*this.gestionI = this.arrKardex[0].gestionI; 
            this.gestionF = this.arrKardex[0].gestionF;*/
            console.log("Datos De Tabla Kardex ");
            this.fechaActual = usersFromAPI.fechaActual;
            console.log(this.copiaArrKardex);
            if(longitudArrayKArdex == 1 ){
              new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' + longitudArrayKArdex + " fila en la tabla");
              //this.toastr.show(" Se encontraron  " +  longitudArrayKArdex + " fila en la tabla "  , "Mensaje");
            }else {
              new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' + longitudArrayKArdex + " filas en la tabla");
            //  this.toastr.show(" Se encontraron  " +  longitudArrayKArdex + " filas en la tabla "  , "Mensaje");
            }
            //this.limpiar();

          }else {
            new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' + longitudArrayKArdex + " filas en la tabla");
            //this.toastr.show(" Se encontraron  " +  longitudArrayKArdex + " filas en la tabla "  , "Mensaje");
          }
        }, error => console.error(error));
    
  }

  public limpiar(){
    this.ngCI = "";
    this.ngPaterno = "";
    this.ngMaterno = "";
    this.ngNombre = "";
    this.ngFechaInicio = "";
    this.ngFechaFinal = "";
  }

  /* 
    @author Sergio Morga
    @date 12-05-2021
    @description esta funcion  realiza la impresion del reporte 
  */
  public async imprimir() {

    var fechaInicial  =  moment(this.ngFechaInicio);
    console.log("Este es el mes acta");
    var mes = fechaInicial.month();
    
    console.log("Fechas de inicio a fin");
    console.log(this.ngFechaInicio);
    console.log(this.ngFechaFinal);

    var nombreMes = ""
    if (this.ngFechaInicio != "" && this.ngFechaFinal != ""){
      var fechaDiaInicial = moment(this.ngFechaInicio);
      var fechaDiaFinal = moment(this.ngFechaFinal);
      var dia  = fechaDiaInicial.day();
      var diaF  = fechaDiaFinal.day();
      console.log("Dia " + dia);
      console.log(dia);
      console.log("La fecha de inicio esta vacio");
      console.log(diaF);

      if (Number(dia) === 0 && Number(diaF) === 2 ){
        console.log("Dia " + dia);
        console.log(dia);
        console.log("La fecha de inicio esta vacio");
        switch(mes){
          case 0: nombreMes =" MENSUAL ENERO"; break;
          case 1: nombreMes =" MENSUAL FEBRERO"; break;
          case 2: nombreMes =" MENSUAL MARZO"; break;
          case 3: nombreMes =" MENSUAL ABRIL"; break;
          case 4: nombreMes =" MENSUAL MAYO"; break;
          case 5: nombreMes =" MENSUAL JUNIO"; break;
          case 6: nombreMes =" MENSUAL JULIO"; break;
          case 7: nombreMes =" MENSUAL AGOSTO"; break;
          case 8: nombreMes =" MENSUAL SEPTIEMBRE"; break;
          case 9: nombreMes =" MENSUAL OCTUBRE"; break;
          case 10: nombreMes =" MENSUAL NOVIEMBRE"; break;
          case 10: nombreMes =" MENSUAL DICIEMBRE"; break;
          default: nombreMes =" MENSUAL "; break;
        }
      }else {
        if (Number(dia) === 0 && Number(diaF) === 1 ){
          console.log("Dia " + dia);
          console.log(dia);
          console.log("La fecha de inicio esta vacio");
          switch(mes){
            case 0: nombreMes =" MENSUAL ENERO"; break;
            case 1: nombreMes =" MENSUAL FEBRERO"; break;
            case 2: nombreMes =" MENSUAL MARZO"; break;
            case 3: nombreMes =" MENSUAL ABRIL"; break;
            case 4: nombreMes =" MENSUAL MAYO"; break;
            case 5: nombreMes =" MENSUAL JUNIO"; break;
            case 6: nombreMes =" MENSUAL JULIO"; break;
            case 7: nombreMes =" MENSUAL AGOSTO"; break;
            case 8: nombreMes =" MENSUAL SEPTIEMBRE"; break;
            case 9: nombreMes =" MENSUAL OCTUBRE"; break;
            case 10: nombreMes =" MENSUAL NOVIEMBRE"; break;
            case 10: nombreMes =" MENSUAL DICIEMBRE"; break;
            default: nombreMes =" "; break;
          }
        }else {
          var nombreFecahInicial = Tools.dateToString(this.ngFechaInicio);
          var nombreFecahFinal = Tools.dateToString(this.ngFechaFinal);
          nombreMes = "DE LA FECHA: "+ String(Tools.convertirFecha(nombreFecahInicial, 2)) + " AL " + String(Tools.convertirFecha(nombreFecahFinal, 2));
        }
      }
    }else {
      var nombreFecahInicial = Tools.dateToString(this.ngFechaInicio);
      if (Tools.convertirFecha(nombreFecahInicial, 2) == "00-00-0"){
        nombreMes = "TOTAL";
      }else {
        nombreMes = "DE LA FECHA: "+ String(Tools.convertirFecha(nombreFecahInicial, 2));
      }
      
      //nombreMes = " ";
    }
    
  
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
            new Txt("Fecha: " + Tools.convertirFecha(this.fechaActual,2)).fontSize(9).alignment('right').end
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
                    new Txt(' KARDEX/RRHH ').bold().alignment('center').end
                    ],
                  [
                    new Txt(' REPORTE ' + nombreMes).bold().alignment('center').end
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
        [ new Txt('Nro').alignment('left').fontSize(9).color('red').end,
          new Txt('Nombre').alignment('left').fontSize(9).color('red').end,
          new Txt('Apellido Paterno').alignment('left').fontSize(9).color('red').end,
          new Txt('Apellido Materno').alignment('left').fontSize(9).color('red').end,
          new Txt('Fecha del ').alignment('left').fontSize(9).color('red').end,
          new Txt('Fecha hasta').alignment('left').fontSize(9).color('red').end,
          new Txt('Fecha Solicitud').alignment('left').fontSize(9).color('red').end,
          new Txt('Total dias').alignment('left').fontSize(9).color('red').end,
          new Txt('Retorno ').alignment('left').fontSize(9).color('red').end,
        ],
    ]).widths([25, 45, 60, 80, 50, 50, 50, 40, 60]).end
    );
  
    this.copiaArrKardex.forEach(row => {
      pdf.add(
        new Table([
          [ new Txt(String(row.indice)).alignment('left').fontSize(9).end,
            new Txt(row.nombre +'').alignment('left').fontSize(9).end,
            new Txt(row.ap_paterno +'').alignment('left').fontSize(9).end,
            new Txt(row.ap_materno +'').alignment('left').fontSize(9).end,
            new Txt(row.fecha_del +'').alignment('left').fontSize(9).end,
            new Txt(row.fecha_hasta +'').alignment('left').fontSize(9).end,
            new Txt(row.fecha_solicitud +'').alignment('left').fontSize(9).end,
            new Txt(row.dias_que_saco +'').alignment('left').fontSize(9).end,
            new Txt(row.fecha_incorporacion +'').alignment('left').fontSize(9).end,
          ],
      ]).widths([25, 45, 60, 80, 50, 50, 50, 40, 60]).end
      );
    });

    pdf.create().open();
  }

  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }
  

}
