import { Component, OnInit, ViewChild } from '@angular/core';
import { SiapGridTemplate, SiapGridTemplateMobile } from 'src/app/tool/siap-model';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Documentos } from 'src/app/interfaces/documentos';
import { PdfMakeWrapper , Txt, Columns, Table, Cell, Img } from 'pdfmake-wrapper';
import { GridSelectionComponent } from 'src/app/lib/grid-selection/grid-selection.component';
import { SiapNotificationComponent } from 'src/app/lib/siap-notification/siap-notification.component';
import { DialogEditarDocumento } from './dialog-editar-documento';
import { MsgSiapComponent } from 'src/app/lib/msg-siap/msg-siap.component';
import { Tools } from 'src/app/tool/tools';

@Component({
  selector: 'app-crear-tabla-documentos-kardex',
  templateUrl: './crear-tabla-documentos-kardex.component.html',
  styleUrls: ['./crear-tabla-documentos-kardex.component.css']
})
export class CrearTablaDocumentosKardexComponent implements OnInit {

  public arrkardexDocumentos = Array<Documentos>();
  public ngModelCI = "";

  /*public arrKardex = [{indice:1,paterno: "Caceres", materno:"Poma", nombre:"Mario",ci:"789456",tb:"Si", ta:"Si", tpn:"Si", lm:"Si", cns:"si", sipa:"Si", ante:"si", rejap:"Si", aym:"Si", decla:"Si", form:"Si", civ:"12/05/24"},
  {indice:2,paterno: "Miranda", materno:"Ortega",nombre:"Ariel",ci:"789562",tb:"Si", ta:"Si", tpn:"Si", lm:"Si", cns:"si", sipa:"Si", ante:"si", rejap:"Si", aym:"Si", decla:"Si", form:"Si", civ:"11/04/24"},
  {indice:3,paterno: "Ponce", materno:"Campos",nombre:"Mariela",ci:"8304568",tb:"Si", ta:"Si", tpn:"Si", lm:"Si", cns:"si", sipa:"Si", ante:"si", rejap:"Si", aym:"Si", decla:"Si", form:"Si", civ:"10/06/22"}];*/

  @ViewChild(GridSelectionComponent) dgTablaKardexDocumentos: GridSelectionComponent;
  @ViewChild(SiapNotificationComponent)  sntNotificacion: SiapNotificationComponent;
  
  public dgTemplate: Array<SiapGridTemplate> = [
    {width: '2%', title: 'Nro', label: 'indice', description: 'Indice', align: 'left'},
    {width: '6%', title: 'Paterno', label: 'ap_paterno', description: 'Paterno', align: 'left'},
    {width: '6%', title: 'Materno', label: 'ap_materno', description: 'Materno', align: 'left'},
    {width: '6%', title: 'Nombre', label: 'nombre', description: 'Nombre', align: 'left'},
    {width: '4%', title: 'C.I.', label: 'ci', description: 'Cedula de identidad', align: 'left'},
    {width: '4%', title: 'T.B.', label: 'titulo_bachiller', description: 'Titulo de Bachiller', align: 'right'},
    {width: '4%', title: 'T.A.', label: 'titulo_academico', description: 'Titulo Academico', align: 'right'},
    {width: '4%', title: 'T.P.N.', label: 'titulo_provision_nacional', description: 'Titulo Provicion Nacional', align: 'right'},
    {width: '4%', title: 'Lib.', label: 'libreta_militar', description: 'Libreta Militar', align: 'right'},
    {width: '4%', title: 'CNS', label: 'cns', description: 'Caja nacional Salud', align: 'right'},
    {width: '4%', title: 'AY', label: 'aymara', description: 'Aymara', align: 'right'},
    {width: '4%', title: 'Sip.', label: 'sipasse', description: 'Sipasse', align: 'right'},
    {width: '6.5%', title: 'Fec. Ent', label: 'fecha_sipasse', description: 'Fecha de entrega Sipasse', align: 'right'},
    {width: '4%', title: 'FEL.', label: 'antecedentes', description: 'Antecedentes Penales o FELCC', align: 'right'},
    {width: '6.5%', title: 'Fec. Ent', label: 'fecha_antecedentes', description: 'Fecha de entrega Antecedentes', align: 'right'},
    {width: '4%', title: 'RE.', label: 'rejap', description: 'Rejap', align: 'right'},
    {width: '6.5%', title: 'Fec. Ent', label: 'fecha_rejap', description: 'Fecha de entrega REJAP', align: 'right'},
    {width: '4%', title: 'DEC.', label: 'declaracion_jurada', description: 'Declaración Jurada', align: 'right'},
    {width: '6.5%', title: 'Fec. Ent', label: 'fecha_declaracion', description: 'Fecha de entrega Declaracion Jurada', align: 'right'},
    {width: '4%', title: 'FOR.', label: 'formulario_incompatibilidad', description: 'Formulario Incompatibilidad', align: 'right'},
    {width: '6%', title: 'VIG.CI', label: 'cedula_identidad_vigencia', description: 'Vigencia de CI', align: 'right'},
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
  constructor(private servicio: ConeccionServicioService, 
    private toastr: ToastrService, 
    public dialog: MatDialog, 
    public snbMensaje: MatSnackBar) { }

  ngOnInit(): void {

    this.actualizarTabla();
    
  }

  public actualizarTabla(){
    this.arrkardexDocumentos = Array<Documentos>();
    this.servicio.consultarTablaDocumentos().subscribe((Response: any) =>{    
      this.arrkardexDocumentos = Response;
      console.log("Array de documentos ");
      console.log(this.arrkardexDocumentos);
      var longitud = this.arrkardexDocumentos.length;
      if (longitud > 0){
        Response.forEach((row, index) => {
          row.antecedentes == "1" ? this.arrkardexDocumentos[index].antecedentes = "Si": this.arrkardexDocumentos[index].antecedentes = "No"; 
          row.declaracion_jurada == "1" ? this.arrkardexDocumentos[index].declaracion_jurada = "Si": this.arrkardexDocumentos[index].declaracion_jurada = "No"; 
          row.aymara == "1" ? this.arrkardexDocumentos[index].aymara = "Si": this.arrkardexDocumentos[index].aymara = "No"; 
          row.cns == "1" ? this.arrkardexDocumentos[index].cns = "Si": this.arrkardexDocumentos[index].cns = "No"; 
          row.formulario_incompatibilidad == "1" ? this.arrkardexDocumentos[index].formulario_incompatibilidad = "Si": this.arrkardexDocumentos[index].formulario_incompatibilidad = "No"; 
          row.libreta_militar == "1" ? this.arrkardexDocumentos[index].libreta_militar = "Si": this.arrkardexDocumentos[index].libreta_militar = "No"; 
          row.rejap == "1" ? this.arrkardexDocumentos[index].rejap = "Si": this.arrkardexDocumentos[index].rejap = "No"; 
          row.sipasse == "1" ? this.arrkardexDocumentos[index].sipasse = "Si": this.arrkardexDocumentos[index].sipasse = "No"; 
          row.titulo_academico == "1" ? this.arrkardexDocumentos[index].titulo_academico = "Si": this.arrkardexDocumentos[index].titulo_academico = "No"; 
          row.titulo_bachiller == "1" ? this.arrkardexDocumentos[index].titulo_bachiller = "Si": this.arrkardexDocumentos[index].titulo_bachiller = "No"; 
          row.titulo_provision_nacional == "1" ? this.arrkardexDocumentos[index].titulo_provision_nacional = "Si": this.arrkardexDocumentos[index].titulo_provision_nacional = "No"; 
          row.fecha_declaracion == null ?  row.fecha_declaracion = "No entregado" : row.fecha_declaracion = Tools.convertirFecha(row.fecha_declaracion, 2);
          row.fecha_antecedentes == null ?  row.fecha_antecedentes = "No entregado" : row.fecha_antecedentes = Tools.convertirFecha(row.fecha_antecedentes, 2);
          row.fecha_rejap == null ?  row.fecha_rejap = "No entregado" : row.fecha_rejap = Tools.convertirFecha(row.fecha_rejap, 2);
          row.fecha_sipasse == null ?  row.fecha_sipasse = "No entregado" : row.fecha_sipasse = Tools.convertirFecha(row.fecha_sipasse, 2);
          row.cedula_identidad_vigencia == null ?  row.cedula_identidad_vigencia = "No entregado" : row.cedula_identidad_vigencia = Tools.convertirFecha(row.cedula_identidad_vigencia, 2);
      }); // this.copiaArrKardex[index].fecha_del =  Tools.convertirFecha(row.fecha_del, 2);
      //console.log(this.arrkardexDocumentos)
      }
      else {
        new MsgSiapComponent().msgSnackBar(this.snbMensaje, "No se encontraron datos");
      }
     
    },error => console.error(error));
    
  }

  public clearDate(){
    this.ngModelCI = "";
    this.sntNotificacion.open(null, 'Se limpio filtros de busqueda');
  }

  public editar(){
    if(this.dgTablaKardexDocumentos.getSelectedItem().length === 0)  {
      this.toastr.warning('Seleccione un item para editar', 'Mensaje');
      return;
    }else {
      new MsgSiapComponent(this.dialog).msgCustom(DialogEditarDocumento, {
        titulo_bachiller:this.dgTablaKardexDocumentos.getSelectedItem()[0].titulo_bachiller,
        titulo_academico:this.dgTablaKardexDocumentos.getSelectedItem()[0].titulo_academico,
        titulo_provision_nacional:this.dgTablaKardexDocumentos.getSelectedItem()[0].titulo_provision_nacional,
        libreta_militar:this.dgTablaKardexDocumentos.getSelectedItem()[0].libreta_militar,
        cns:this.dgTablaKardexDocumentos.getSelectedItem()[0].cns,
        aymara:this.dgTablaKardexDocumentos.getSelectedItem()[0].aymara,
        sipasse:this.dgTablaKardexDocumentos.getSelectedItem()[0].sipasse,
        fecha_sipasse:this.dgTablaKardexDocumentos.getSelectedItem()[0].fecha_sipasse,
        antecedentes:this.dgTablaKardexDocumentos.getSelectedItem()[0].antecedentes,
        fecha_antecedentes:this.dgTablaKardexDocumentos.getSelectedItem()[0].fecha_antecedentes,
        rejap:this.dgTablaKardexDocumentos.getSelectedItem()[0].rejap,
        fecha_rejap:this.dgTablaKardexDocumentos.getSelectedItem()[0].fecha_rejap,
        declaracion_jurada:this.dgTablaKardexDocumentos.getSelectedItem()[0].declaracion_jurada,
        fecha_declaracion:this.dgTablaKardexDocumentos.getSelectedItem()[0].fecha_declaracion,
        formulario_incompatibilidad:this.dgTablaKardexDocumentos.getSelectedItem()[0].formulario_incompatibilidad,
        cedula_identidad_vigencia:this.dgTablaKardexDocumentos.getSelectedItem()[0].cedula_identidad_vigencia,
        ci:this.dgTablaKardexDocumentos.getSelectedItem()[0].ci
      },
        result => {
          if(result.opcAction === 1){
            this.sntNotificacion.open(null, 'Un documento fue modificado');
            this.actualizarTabla();
          }
        })
    }
  }

  public async imprimir(){
    const pdf = new PdfMakeWrapper();

    var fechaActual = "2021/08/11";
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
            new Txt("Fecha: " + fechaActual).fontSize(9).alignment('right').end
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
                    new Txt('REPORTE DE DOCUMENTOS').bold().alignment('center').end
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
          new Txt('Nombre Completo').alignment('left').fontSize(8).color('red').end,
          new Txt('C.I.').alignment('left').fontSize(8).color('red').end,
          new Txt('TB').alignment('left').fontSize(7.5).color('red').end,
          new Txt('TA').alignment('left').fontSize(7.5).color('red').end,
          new Txt('TPN').alignment('left').fontSize(6.5).color('red').end,
          new Txt('Lib.').alignment('left').fontSize(8).color('red').end,
          new Txt('CNS').alignment('left').fontSize(7.5).color('red').end,
          new Txt('Aym').alignment('left').fontSize(7.5).color('red').end,
          new Txt("Sip.").alignment('left').fontSize(7.5).color('red').end,
          new Txt("Fecha.").alignment('left').fontSize(7.5).color('red').end,
          new Txt("Felc").alignment('left').fontSize(7.5).color('red').end,
          new Txt("Fecha.").alignment('left').fontSize(7.5).color('red').end,
          new Txt("Rej.").alignment('left').fontSize(7.5).color('red').end,
          new Txt("Fecha.").alignment('left').fontSize(7.5).color('red').end,
          new Txt("Dec").alignment('left').fontSize(7.5).color('red').end,
          new Txt("Fecha.").alignment('left').fontSize(7.5).color('red').end,
          new Txt("For.").alignment('left').fontSize(7.5).color('red').end,
          new Txt("VIG. CI.").alignment('left').fontSize(7.5).color('red').end
        ],
    ]).widths([13, 58, 27, 12, 12, 12, 12, 12, 12, 12, 30, 12, 30, 12, 30, 12, 30, 12, 36]).end
    );

    this.arrkardexDocumentos.forEach((row, index) => {
      pdf.add(
        new Table([
          [ 
            new Txt(String(row.indice)).alignment('left').fontSize(7).color('black').end,
            new Txt(String(row.ap_paterno) + " " + String(row.ap_materno) + " "+ String(row.nombre)).alignment('left').fontSize(7.5).color('black').end,
            new Txt(String(row.ci)).alignment('left').fontSize(7.5).color('black').end,
            new Txt(String(row.titulo_bachiller)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.titulo_academico)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.titulo_provision_nacional)).alignment('left').fontSize(7.5).color('black').end,
            new Txt(String(row.libreta_militar)).alignment('left').fontSize(8).color('black').end,
            new Txt(String(row.cns)).alignment('left').fontSize(7.5).color('black').end,
            new Txt(String(row.aymara)).alignment('left').fontSize(7.5).color('black').end,
            new Txt(String(row.sipasse)).alignment('left').fontSize(7.5).color('black').end,
            new Txt(row.fecha_sipasse == null? "No Regist." : String(row.fecha_sipasse)).alignment('left').fontSize(7).color('black').end,
            new Txt(String(row.antecedentes)).alignment('left').fontSize(7.5).color('black').end,
            new Txt(row.fecha_antecedentes == null ? "No Regist. " :String(row.fecha_antecedentes)).alignment('left').fontSize(7).color('black').end,
            new Txt(String(row.rejap)).alignment('left').fontSize(7.5).color('black').end,
            new Txt(row.fecha_rejap == null ? "No Regist.": String(row.fecha_rejap)).alignment('left').fontSize(7).color('black').end,
            new Txt(String(row.declaracion_jurada)).alignment('left').fontSize(7.5).color('black').end,
            new Txt(row.fecha_declaracion == null? "No Regist." : String(row.fecha_declaracion)).alignment('left').fontSize(7).color('black').end,
            new Txt(String(row.formulario_incompatibilidad)).alignment('left').fontSize(7.5).color('black').end,
            new Txt(String(row.cedula_identidad_vigencia)).alignment('left').fontSize(7).color('black').end
          ],
      ]).widths([13, 58, 27, 12, 12, 12, 12, 12, 12, 12, 30, 12, 30, 12, 30, 12, 30, 12, 36]).end
      );
    });
    pdf.create().open();
  }

  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }

  public Buscar(){
    this.arrkardexDocumentos = Array<Documentos>();

    this.servicio.buscarDocumentos(this.ngModelCI).subscribe((Response: any) =>{
      // console.log("datos de la tabla ");
      // console.log(Response);
      this.arrkardexDocumentos = Response;
      var longitud = this.arrkardexDocumentos.length;
      if (longitud > 0){
          Response.forEach((row, index) => {
            row.antecedentes == "1" ? this.arrkardexDocumentos[index].antecedentes = "Si": this.arrkardexDocumentos[index].antecedentes = "No"; 
            row.declaracion_jurada == "1" ? this.arrkardexDocumentos[index].declaracion_jurada = "Si": this.arrkardexDocumentos[index].declaracion_jurada = "No"; 
            row.aymara == "1" ? this.arrkardexDocumentos[index].aymara = "Si": this.arrkardexDocumentos[index].aymara = "No"; 
            row.cns == "1" ? this.arrkardexDocumentos[index].cns = "Si": this.arrkardexDocumentos[index].cns = "No"; 
            row.formulario_incompatibilidad == "1" ? this.arrkardexDocumentos[index].formulario_incompatibilidad = "Si": this.arrkardexDocumentos[index].formulario_incompatibilidad = "No"; 
            row.libreta_militar == "1" ? this.arrkardexDocumentos[index].libreta_militar = "Si": this.arrkardexDocumentos[index].libreta_militar = "No"; 
            row.rejap == "1" ? this.arrkardexDocumentos[index].rejap = "Si": this.arrkardexDocumentos[index].rejap = "No"; 
            row.sipasse == "1" ? this.arrkardexDocumentos[index].sipasse = "Si": this.arrkardexDocumentos[index].sipasse = "No"; 
            row.titulo_academico == "1" ? this.arrkardexDocumentos[index].titulo_academico = "Si": this.arrkardexDocumentos[index].titulo_academico = "No"; 
            row.titulo_bachiller == "1" ? this.arrkardexDocumentos[index].titulo_bachiller = "Si": this.arrkardexDocumentos[index].titulo_bachiller = "No"; 
            row.titulo_provision_nacional == "1" ? this.arrkardexDocumentos[index].titulo_provision_nacional = "Si": this.arrkardexDocumentos[index].titulo_provision_nacional = "No"; 
            row.fecha_declaracion == null ?  row.fecha_declaracion = "No entregado" : row.fecha_declaracion = row.fecha_declaracion;
        });
        //console.log(this.arrkardexDocumentos)
      }else {
        new MsgSiapComponent().msgSnackBar(this.snbMensaje, "No se encontraron datos");
      }
    },error => console.error(error));
    
  }

}
