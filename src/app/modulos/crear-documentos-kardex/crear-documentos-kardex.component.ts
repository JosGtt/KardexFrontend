import { Component, OnInit } from '@angular/core';
import { SiapAnimationPushAndRemove } from 'src/app/tool/siap.animation';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { Router } from '@angular/router';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, FormControl, Validators, FormArray } from '@angular/forms';
import { Tools } from 'src/app/tool/tools';
import { Documentos } from 'src/app/interfaces/documentos';



@Component({
  selector: 'app-crear-documentos-kardex',
  templateUrl: './crear-documentos-kardex.component.html',
  styleUrls: ['./crear-documentos-kardex.component.css'],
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
export class CrearDocumentosKardexComponent implements OnInit {

  public formKardex: FormGroup;
  public ngCarnet: any;
  public ngPaterno: any;
  public ngMaterno: any;
  public ngNombres: any;
  public datosDocumentos: Documentos; 

  public swCi = false;

  public arrTBachiller = [{id:0, tb:"Si"}, {id:1, tb:"No"}];
  public arrTAcademico = [{id:0, ta:"Si"}, {id:1, ta:"No"}];
  public arrTProvisionNacional = [{id:0, tpn:"Si"}, {id:1, tpn:"No"}];
  public arrLibretaMilitar = [{id:0, lm:"Si"}, {id:1, lm:"No"}];
  public arrCNS = [{id:0, cns:"Si"}, {id:1, cns:"No"}];
  public arrSipasse = [{id:0, sip:"Si"}, {id:1, sip:"No"}];
  public arrAntecedentes = [{id:0, ant:"Si"}, {id:1, ant:"No"}];
  public arrRejap = [{id:0, rejap:"Si"}, {id:1, rejap:"No"}];
  public arrAymara = [{id:0, aymara:"Si"}, {id:1, aymara:"No"}];
  public arrDeclaracionJurada = [{id:0, deju:"Si"}, {id:1, deju:"No"}];
  public arrFormularioIncompatibilidad = [{id:0, in:"Si"}, {id:1, in:"No"}];

  constructor(private router: Router, private servicio: ConeccionServicioService, private toastr: ToastrService, public fb: FormBuilder) { 
    this.formKardex = this.fb.group({
      titulo_bachiller: new FormControl('', [Validators.required]),
      titulo_academico: new FormControl('', [Validators.required]),
      titulo_provision_nacional: new FormControl('', [Validators.required]),
      libreta_militar: new FormControl('', [Validators.required]),
      cns: new FormControl('', [Validators.required]),
      sipasse: new FormControl('', [Validators.required]),
      antecedentes: new FormControl('', [Validators.required]),
      rejap: new FormControl('', [Validators.required]),
      aymara: new FormControl('', [Validators.required]),
      declaracion_jurada: new FormControl('', [Validators.required]),
      formulario_incompatibilidad:new FormControl('', [Validators.required]),
      ci_vigencia:new FormControl('', [Validators.required]),
      ci: new FormControl('', [Validators.required]),
      dateSipasse: new FormControl(''),
      dateAntecedentes :new FormControl(''),
      dateRejap :new FormControl(''),
      dateDeclaracionJurada: new FormControl(''),
    });

    this.formKardex.get("ci").setValue(this.ngCarnet);
  }

  ngOnInit(): void {
    this.formKardex.get("ci").setValue(this.ngCarnet);
  }


  public anadirDocumentosKardex(){
    // console.log(this.ngCarnet);
    this.formKardex.get("ci").setValue(this.ngCarnet);
    // console.log(this.formKardex.value);
    // this.formKardex.get("ci_vigencia").setValue(Tools.dateToString(this.formKardex.get("ci_vigencia").value,2));
      // para enviar los datos de las fechas convertidas
      // this.datosEnvioKardex.fecha_ingreso = Tools.dateToString(this.ngFechaIngreso,2);
    if(this.formKardex.invalid){
      this.toastr.warning('No ingreso algunos Datos, como la Cedula de Identidad', 'Error');
      return;
    }

    // console.log("Datos de la Cedula de Identidad ---- ----------------------------------------");
    // console.log(this.formKardex.get("ci").value);


    /*this.datosDocumentos.ci = Number(this.formKardex.get("ci").value);
    this.datosDocumentos.titulo_bachiller = this.formKardex.get("titulo_bachiller").value;  
    this.datosDocumentos.titulo_academico = this.formKardex.get("titulo_academico").value;
    this.datosDocumentos.titulo_provision_nacional = this.formKardex.get("titulo_provision_nacional").value; 
    this.datosDocumentos.libreta_militar = this.formKardex.get("libreta_militar").value; 
    this.datosDocumentos.cns = this.formKardex.get("cns").value;
    this.datosDocumentos.sipasse = this.formKardex.get("sipasse").value;
    this.datosDocumentos.antecedentes = this.formKardex.get("antecedentes").value; 
    this.datosDocumentos.rejap = this.formKardex.get("rejap").value;
    this.datosDocumentos.aymara = this.formKardex.get("aymara").value;
    this.datosDocumentos.declaracion_jurada = this.formKardex.get("declaracion_jurada").value;
    this.datosDocumentos.formulario_incompatibilidad = this.formKardex.get("formulario_incompatibilidad").value;
    
    this.datosDocumentos.ci_vigencia = Tools.dateToString(this.formKardex.get("ci_vigencia").value,2);
    this.datosDocumentos.fecha_sipasse = Tools.dateToString(this.formKardex.get("dateSipasse").value,2);
    this.datosDocumentos.fecha_antecedentes = Tools.dateToString(this.formKardex.get("fecha_antecedentes").value,2);
    this.datosDocumentos.fecha_declaracion = Tools.dateToString(this.formKardex.get("fecha_declaracion").value,2);
    this.datosDocumentos.fecha_rejap = Tools.dateToString(this.formKardex.get("dateRejap").value,2);*/
    
    this.servicio.anadirDocumentosKardex(this.formKardex.value).subscribe((response: any)=>{
      if(response){
        this.toastr.success('Los datos se añadieron correctamente', 'Mensaje');
        // TODO Sergio Limpieza de datos del formulario
        this.ClearFormulario();
        this.swCi = false;
        //this.router.navigate(['/menu',3]);
      }
    },error => console.log(error));
  }

  public ClearFormulario(){
      this.formKardex.get("titulo_bachiller").setValue("");
      this.formKardex.get("titulo_academico").setValue("");
      this.formKardex.get("titulo_provision_nacional").setValue("");
      this.formKardex.get("libreta_militar").setValue("");
      this.formKardex.get("cns").setValue("");
      this.formKardex.get("sipasse").setValue("");
      this.formKardex.get("antecedentes").setValue("");
      this.formKardex.get("rejap").setValue("");
      this.formKardex.get("aymara").setValue("");
      this.formKardex.get("declaracion_jurada").setValue("");
      this.formKardex.get("formulario_incompatibilidad").setValue("");
      this.formKardex.get("ci_vigencia").setValue("");
      this.formKardex.get("ci").setValue("");
      this.formKardex.get("dateSipasse").setValue("");
      this.formKardex.get("dateAntecedentes").setValue("");
      this.formKardex.get("dateRejap").setValue("");
      this.formKardex.get("dateDeclaracionJurada").setValue("");

      // TODO Sergio Morga 
      this.ngCarnet = "";
      this.ngPaterno = "";
      this.ngMaterno = "";
      this.ngNombres = "";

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

  /* Verificacion de Fechas */ 
  public evaluarFechaDeclaracion(){
    if(this.formKardex.get("declaracion_jurada").value == "No"){
      this.formKardex.get("dateDeclaracionJurada").disable();
    }else {
      this.formKardex.get("dateDeclaracionJurada").enable();
    }
  }
  public evaluarFechaRejap(){
    if (this.formKardex.get("rejap").value == "No"){
      this.formKardex.get("dateRejap").disable();
    }else {
      this.formKardex.get("dateRejap").enable();
    }
  }
  public evaluarFechaSipase(){
    if (this.formKardex.get("sipasse").value == "No"){
      this.formKardex.get("dateSipasse").disable();
    }
    else {
      this.formKardex.get("dateSipasse").enable();
      // console.log("A entrado por si")
    }
  }
  public evaluarFechaAnte(){
    if (this.formKardex.get("antecedentes").value == "No"){
      this.formKardex.get("dateAntecedentes").disable();
    }else {
      this.formKardex.get("dateAntecedentes").enable();
    }
  }
  public buscarCI(){
    if (this.ngCarnet){
      this.servicio.buscarCI(this.ngCarnet).subscribe((response: any)=>{
        console.log("Se encontro los datos del carnet de identidad");
        console.log(response);
        if(response.length !== 0){
          this.swCi = true;
          this.ngMaterno = response[0].ap_materno;
          this.ngNombres = response[0].ap_paterno;
          this.ngPaterno = response[0].nombre;
        }else {
          this.swCi = false;
          this.ngMaterno = "";
          this.ngNombres = "";
          this.ngPaterno = "";
          this.toastr.info('No encontro ninguna CI de identidad', 'Mensaje');     
        }
      }, error => console.error(error));
    }
    else { 
      this.swCi = false;
      this.ClearFormulario();
      this.toastr.warning('No a introducido una CI de identidad', 'Mensaje'); 
    }
    
  }

  
}
