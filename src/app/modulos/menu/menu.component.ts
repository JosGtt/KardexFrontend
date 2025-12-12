import { Component, OnInit, ViewChild } from '@angular/core';
import { SiapNotificationComponent } from 'src/app/lib/siap-notification/siap-notification.component';
import { Router, ActivatedRoute } from '@angular/router';
import { FnParam } from '@angular/compiler/src/output/output_ast';
import { trigger, state, style, transition, animate } from '@angular/animations';
@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css'],
  animations: [ trigger('enterState', [
    state('void', style({
      transform: 'translate(-100%)',
      opacity:0
    })),
    transition(':enter', [
      animate(800, style({
        transform: 'translateX(0)',
        opacity:1
      }))
    ])
  ])

  ]
})
export class MenuComponent implements OnInit {
  public item:number;
  public nombreUsuario: string;
  public swAdmin: number;

  @ViewChild(SiapNotificationComponent) sntNotificacion: SiapNotificationComponent;
  constructor(private router: Router,
              private route: ActivatedRoute
              ) { 

      this.route.paramMap.subscribe(param =>{
        // console.log("Este es el idVA");
        // console.log(param.has('idVa'));
        if(param.has('idVa')){
          // TODO Sergio el idVA = 1: Para que nos diriga a la pagina de bienvenida
          this.item = Number(param.get('idVa'));
          this.nombreUsuario = param.get('usuario');
          this.swAdmin = Number(param.get('swAdmin'));
        }else {
          // console.log("Primera vez iniciado");
        }
      });

    switch(this.item){
      case 1: this.bienvenida(); break;
      case 2: this.crearUsuarioKardex(); break;
      case 3: this.verTablaKardex(); break;
      case 4: this.verTablaVacaciones(); break;
      case 5: this.crearDocumento(); break;
      case 6: this.tablaDocumento(); break;
      case 7: this.verTablaKardexRetirados(); break;
      case 8: this.addUsuario(); break;
      case 9: this.tablaUsuario(); break;
      case 10: this.CrearUnidad(); break;
      case 11: this.TablaUnidad(); break;
      case 12: this.CrearCargo(); break;
      case 13: this.TablaCargo(); break;
      default: this.bienvenida(); break;

    }
  }

  ngOnInit(): void {
  }

  public bienvenida(){
    this.item = 1;
  }

  public crearUsuarioKardex(){
    this.router.navigate(['/menu',2,this.nombreUsuario,this.swAdmin]);
    this.item = 2;
    // console.log("Entra a Crear Usuario Kardex");
  }

  public verTablaKardex(){
    this.item = 3;
    // console.log("Entra a ver tabla Kardex");
  }

  public verTablaVacaciones(){
    this.item = 4;
  }

  public crearDocumento(){
    this.item = 5;
  }

  public tablaDocumento(){
    this.item = 6;
  }

  public verTablaKardexRetirados(){
    this.item = 7;
  }

  public addUsuario(){
    this.item = 8;
  }

  public tablaUsuario(){
    this.item = 9;
  }

  public CrearUnidad(){
    this.item = 10;
  }
  public TablaUnidad(){
    this.item = 11;
  }

  public CrearCargo(){
    this.item = 12;
  }

  public TablaCargo(){
    this.item = 13;
  }

  cerrar(){
    this.router.navigate(['/sesion']);
  }
}
