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
  selector: 'dialog-editar-documento',
  templateUrl: './dialog-editar-documento.html',
  styleUrls: ['./dialog-editar-documento.css']
  //providers: [SiapHttpService]
})
// tslint:disable-next-line:component-class-suffix
export class DialogEditarDocumento implements OnInit {
  public loading = false;
  // public objSistema: ObjectSistema;
  // public validator = new SiapValidator();

  public arrGestionesS = new Array<Gestion>();
  public formDocumentosEditar: FormGroup;
  public arrGestion = new Array<Gestion>();
  public fecha_ingreso = "";
  public cas = "";
  public gestionFinal = 0;

  // Dialogo editar Documento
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

  @ViewChildren(MatInput) arrTxt: QueryList<MatInput>;
// @ViewChild(SiapGridSelection) dgImpuestos: SiapGridSelection;
  constructor(public dialogRef: MatDialogRef<DialogEditarDocumento>,
              @Inject(MAT_DIALOG_DATA) public data: any,
             // private service: SiapHttpService,
              public snbMensaje: MatSnackBar,
              private fb: FormBuilder,
              private servicio: ConeccionServicioService,
              private toastr: ToastrService)
            {
                this.formDocumentosEditar = this.fb.group({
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
          }

  ngOnInit(): void {
    //var varGestion = 2015;
    var varGestion = Number(this.data.gestionI) + 1;
    for(let i = 0; i <50; i++ ){
      var SumaGestion = varGestion +i; 
      this.arrGestion.push({id:i, gestion: SumaGestion});
    }
    this.formDocumentosEditar.get("titulo_bachiller").setValue(this.data.titulo_bachiller);
    this.formDocumentosEditar.get("titulo_academico").setValue(this.data.titulo_academico);
    this.formDocumentosEditar.get("titulo_provision_nacional").setValue(this.data.titulo_provision_nacional);
    this.formDocumentosEditar.get("libreta_militar").setValue(this.data.libreta_militar);
    this.formDocumentosEditar.get("cns").setValue(this.data.cns);
    this.formDocumentosEditar.get("sipasse").setValue(this.data.sipasse);
    this.formDocumentosEditar.get("antecedentes").setValue(this.data.antecedentes);
    this.formDocumentosEditar.get("rejap").setValue(this.data.rejap);
    this.formDocumentosEditar.get("aymara").setValue(this.data.aymara);
    this.formDocumentosEditar.get("declaracion_jurada").setValue(this.data.declaracion_jurada);
    this.formDocumentosEditar.get("formulario_incompatibilidad").setValue(this.data.formulario_incompatibilidad);
    this.formDocumentosEditar.get("ci_vigencia").setValue(this.data.cedula_identidad_vigencia);
    this.formDocumentosEditar.get("ci").setValue(this.data.ci);
    this.formDocumentosEditar.get("dateSipasse").setValue(this.data.fecha_sipasse);
    this.formDocumentosEditar.get("dateAntecedentes").setValue(this.data.fecha_antecedentes);
    this.formDocumentosEditar.get("dateRejap").setValue(this.data.fecha_rejap);
    this.formDocumentosEditar.get("dateDeclaracionJurada").setValue(this.data.fecha_declaracion);

/*
    this.formDocumentosEditar.get("corresponde").setValue(this.data.corresponde);
    this.formDocumentosEditar.get("ci").setValue(this.data.ci);
    this.cas = this.data.cas;
    this.fecha_ingreso = this.data.fecha_ingreso;*/


    /* TODO Sergio Se añadira los siguientes datos de prueba con control */

    /*this.formDocumentosEditar.get('id').setValue(this.data.id);
    this.formDocumentosEditar.get('id_item').setValue(this.data.item);
    this.formDocumentosEditar.get('ci').setValue(this.data.ci);

    console.log("Sergio Datos Recibidos");
    console.log(" id " + this.formDocumentosEditar.get('id').value + " item " + this.formDocumentosEditar.get('id_item').value);
    console.log("Este es el Retiro ");
    console.log(this.data.ci);*/

   /*  for (let i = 1; i <= 50; i++){
       this.arrGestionesS.push({id:i, gestion:i});
    }*/
    /* this.formDocumentosEditar.get('nroCarpeta').setValue(this.data.idCarpeta); */

   /* console.log("Datos Fecha");
    console.log(this.data.fecha_ingreso);
    console.log(this.data.cas);
    */
  }

 
 public grabar(): void {
     console.log(this.formDocumentosEditar.value);
    if (this.formDocumentosEditar.invalid) {
        this.toastr.warning('Los datos fechas de entrega de documentos son obligatorios, si no los tiene no los registre ', 'Error');
      return;
    } 
    
    this.servicio.actualizarDocumentos(this.formDocumentosEditar.value).subscribe((userFromApi: any)=>
    {
      this.onCancelarClick(userFromApi = 1 ? 1 : 2, userFromApi);
    }, error =>console.error(error));
  }

  /*public verificarACuentaVacacion(): void{
    
    if (Number(this.formDocumentosEditar.get("aCuenta").value)  <= Number(this.formDocumentosEditar.get("corresponde").value)){
      var varQueda =  Number(this.formDocumentosEditar.get("corresponde").value - this.formDocumentosEditar.get("aCuenta").value);
      this.formDocumentosEditar.get("queda").setValue(varQueda);
    }else {
      this.formDocumentosEditar.get("queda").setValue(20);
      this.formDocumentosEditar.get("aCuenta").setValue(0);
      this.toastr.success('No puede Sobrepasar el limite de la vacacion', 'Mensaje'); 
    }
  }*/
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
    if (this.formDocumentosEditar.get(campo).hasError('required')) {
      message = 'Éste es un campo obligatorio';
    }
    return message;
  }
}
