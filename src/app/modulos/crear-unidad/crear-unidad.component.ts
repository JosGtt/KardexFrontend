import { Component, OnInit } from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crear-unidad',
  templateUrl: './crear-unidad.component.html',
  styleUrls: ['./crear-unidad.component.css'],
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

export class CrearUnidadComponent implements OnInit {

  public formUnidad: FormGroup;
  public nombreUnidad = "";
  constructor(private router: Router, private servicio: ConeccionServicioService, private toastr: ToastrService, public fb: FormBuilder) { 
    this.formUnidad = this.fb.group({
      nombre: new FormControl("", Validators.required)
    });
  }

  ngOnInit(): void {
    // TODO SEDGES Servicio Unidad

  }

  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }

  public getErrorMensaje(campo: string){
    let mensaje = '';
    if (this.formUnidad.get(campo).hasError('required')){
        mensaje = 'Este es un campo Obligatorio';
    }
    return mensaje;
  }

  crearUnidad(){
    // console.log("Crear Unidad");

    if(this.formUnidad.invalid){
      this.toastr.success('No ingreso ningun dato', 'Mensaje');
      return;
    }
    this.nombreUnidad = this.formUnidad.value;
    this.servicio.crearUnidad(this.nombreUnidad).subscribe((response:any)=>{
      //console.log(response);
      this.formUnidad.get("nombre").setValue("");
      this.toastr.success('Una nueva unidad se añadio correctamente', 'Mensaje');
    }, error => console.error(error));
  }
}
