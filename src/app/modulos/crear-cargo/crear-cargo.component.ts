import { Component, OnInit } from '@angular/core';
import { Unidad } from 'src/app/interfaces/unidad';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { Router } from '@angular/router';
import { SiapAnimationPushAndRemove } from 'src/app/tool/siap.animation';
import { trigger, state, style, transition, animate } from '@angular/animations';
@Component({
  selector: 'app-crear-cargo',
  templateUrl: './crear-cargo.component.html',
  styleUrls: ['./crear-cargo.component.css'],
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
export class CrearCargoComponent implements OnInit {

  public arrUnidad = new Array<Unidad>();
  public selectUnidad = new Array<Unidad>();
  public formKardex: FormGroup;
  constructor(private router: Router, private servicio: ConeccionServicioService, private toastr: ToastrService, public fb: FormBuilder) { 
    this.formKardex = this.fb.group({
      idUnidad: new FormControl('', [Validators.required]),
      nombre: new FormControl('', [Validators.required])
    });

  }

  ngOnInit(): void {
    this.consultaTablaUnidad();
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

  public anadirArchivoKardex(){
    // console.log("Añadir Archivo");
    if (this.formKardex.invalid){
      this.toastr.warning('No ingreso algunos datos', 'Mensaje');
      return;
    }

    this.servicio.crearCargo(this.formKardex.value).subscribe((response: any)=>{
      this.formKardex.get("idUnidad").setValue("");
      this.formKardex.get("nombre").setValue("");
      this.toastr.success('Los datos se añadieron correctamente', 'Mensaje');
    },error => console.error(error));
    
  }

}
