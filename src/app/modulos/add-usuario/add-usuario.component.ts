import { Component, OnInit, ViewChild } from '@angular/core';
import { trigger, style, state, transition, animate } from '@angular/animations';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { SiapGridTemplate, SiapGridTemplateMobile } from 'src/app/tool/siap-model';
import { CrearUsuario } from 'src/app/interfaces/crear-usuario';
import { SiapNotificationComponent } from 'src/app/lib/siap-notification/siap-notification.component';

export interface expedido {
  id: number,
  exp: string
}

@Component({
  selector: 'app-add-usuario',
  templateUrl: './add-usuario.component.html',
  styleUrls: ['./add-usuario.component.css'],
  animations: [trigger('enterState', [
    state('void', style({
      transform: 'translate(-100%)',
      opacity:0
    })),
    transition(':enter', [
      animate(300, style({
        transform: 'translateX(0)',
        opacity:1
      }))
    ])
  ])]
})
export class AddUsuarioComponent implements OnInit {

  public arrTipoUsuario = [{id: 1, tipo: "Estandar"}, {id: 2, tipo: "Administrador"}];
  public arrExpedido = new Array<expedido>();
  public dgTemplate: Array<SiapGridTemplate> = [
    {width: '10%', title: 'Código', label: 'codigo', description: 'Código', align: 'left'},
    {width: '60%', title: 'Descripción', label: 'descrip', description: 'Descripción', align: 'left'},
    {width: '30%', title: 'Cuenta', label: 'cuenta', description: 'Cuenta', align: 'left'},
  ];

  public dgTemplateMobile: SiapGridTemplateMobile = {
    LT: 'codigo',
    LB: 'descrip',
    RT: 'cuenta'
  };
  @ViewChild(SiapNotificationComponent)  sntNotificacion: SiapNotificationComponent;
  public formRegistroUsuario: FormGroup;
  constructor(private router: Router, private servicio: ConeccionServicioService, private toastr: ToastrService, public fb: FormBuilder) {
    this.formRegistroUsuario = this.fb.group({
      nombre: new FormControl("", Validators.required),
      paterno: new  FormControl("", Validators.required),
      materno: new FormControl("", Validators.required),
      usuario: new FormControl("", Validators.required),
      password: new FormControl("", Validators.required),
      tipoUsuario: new FormControl("", Validators.required),
      exp: new FormControl("", Validators.required),
      ci:new FormControl("", Validators.required)
    });
   }

  ngOnInit(): void {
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
  }

  /*
    @description: Funcion que registra un usuario
    @author Sergio morga
  */
 public registrarUsuario(){
  if (this.formRegistroUsuario.invalid){
    this.toastr.warning('No ingreso algunos datos', 'Error');
    return;
  }
  //console.log("Datos del ingreso de usuario");
  //console.log(this.formRegistroUsuario.value);

  this.servicio.anadirUsuario(this.formRegistroUsuario.value).subscribe((response: CrearUsuario) =>{
    // console.log("Entra añadir Usuario");
    // console.log(response);
    if (response){
      this.sntNotificacion.open(null, 'Se añadio el Usuario Correctamente');
      this.toastr.success('El usuario se añadio correctamente', 'Mensaje');
      this.limpiarDatosUsuario();
    }
  }, error => console.error(error));
}

  public limpiarDatosUsuario(){  
    this.formRegistroUsuario.get('nombre').setValue('');
    this.formRegistroUsuario.get('paterno').setValue('');
    this.formRegistroUsuario.get('materno').setValue('');
    this.formRegistroUsuario.get('usuario').setValue('');
    this.formRegistroUsuario.get('password').setValue('');
    this.formRegistroUsuario.get('tipoUsuario').setValue('');
    this.formRegistroUsuario.get('exp').setValue('');
    this.formRegistroUsuario.get('ci').setValue('');
  }

  public getErrorMensaje(campo: string){
    let mensaje = '';
    if (this.formRegistroUsuario.get(campo).hasError('required')){
        mensaje = 'Este es un campo Obligatorio';
    }
    return mensaje;
  } 

  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }
}
