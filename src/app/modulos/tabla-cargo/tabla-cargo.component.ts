import { Component, OnInit, ViewChild } from '@angular/core';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GridSelectionComponent } from 'src/app/lib/grid-selection/grid-selection.component';
import { SiapNotificationComponent } from 'src/app/lib/siap-notification/siap-notification.component';
import { SiapGridTemplate, SiapGridTemplateMobile } from 'src/app/tool/siap-model';
import { TablaCargoGeneral } from 'src/app/interfaces/tabla-cargo-general';
import { Unidad } from 'src/app/interfaces/unidad';
import { MsgSiapComponent, MsgSiapDefault } from 'src/app/lib/msg-siap/msg-siap.component';
import { DialogoEditarCargo } from './dialogo-editar-cargo';
import { DatosEnviarCargo } from 'src/app/interfaces/datos-enviar-cargo';

@Component({
  selector: 'app-tabla-cargo',
  templateUrl: './tabla-cargo.component.html',
  styleUrls: ['./tabla-cargo.component.css']
})
export class TablaCargoComponent implements OnInit {
  public ngModelidUnidad = "";
  public arrUnidad = new Array<Unidad>();
  public selectUnidad = new Array<Unidad>();
  public arrCargo = Array<TablaCargoGeneral>();
  public swCargo = true;
  public datosEnvioCargo: DatosEnviarCargo = {id_unidad: "", id_cargo: "",nombre_cargo:"", ci:""};
  public dgTemplate: Array<SiapGridTemplate> = [
    {width: '10%', title: 'Nro', label: 'indice', description: 'Indice', align: 'left'},
    {width: '45%', title: 'Nombre de Unidad', label: 'nombre_unidad', description: 'Nombre de la unidad', align: 'left'},
    {width: '45%', title: 'Nombre del cargo', label: 'nombre_cargo', description: 'Nombre del cargo', align: 'left'},
  ];

  public dgTemplateMobile: SiapGridTemplateMobile = {
    LT: 'indice',
    LTLabel: 'Indice: ',
    LB: 'nombre_unidad',
    LBLabel: 'Nombre de la unidad: ',
    RT: 'nombre_cargo',
    RTLabel: 'Nombre Cargo'
  };

  @ViewChild(GridSelectionComponent) dgTablaCargo: GridSelectionComponent;
  @ViewChild(SiapNotificationComponent)  sntNotificacion: SiapNotificationComponent;
  
  constructor(private servicio: ConeccionServicioService, 
    private toastr: ToastrService, 
    public dialog: MatDialog, 
    public snbMensaje: MatSnackBar) { }

  ngOnInit(): void {
    this.consultaTablaUnidad();
    this.consultaTablaCargo();
  }

  consultaTablaCargo(){
    this.swCargo = true;
    this.arrCargo = Array<TablaCargoGeneral>();
    this.servicio.tablaCargoGeneral().subscribe((response: TablaCargoGeneral[])=>{
      this.arrCargo = response;
      var longitud = Number(this.arrCargo.length); 
      if (longitud > 0){
        if (longitud ==  1){
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " fila en la tabla");
        }else {
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " filas en la tabla");
        }
      }else {
        new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " filas en la tabla");
      }
      // console.log(this.arrCargo);
      this.ngModelidUnidad = "";
      this.swCargo = false;
    }, error => console.error(error));
  }

  public consultaTablaUnidad() {
    this.arrUnidad = new Array<Unidad>();
    this.servicio.consultaTablaUnidad().subscribe((response:any)=>{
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

  // TODO SERGIO Funcion Buscar() 
  
  public Buscar(){
    var idUnidad = Number(this.ngModelidUnidad);
    this.consultaTablaCargoBusqueda(idUnidad);
  }

  public consultaTablaCargoBusqueda(idUnidad:number) {

    this.swCargo = true;
    this.arrCargo = Array<TablaCargoGeneral>();
    this.servicio.consultaTablaCargoApiGeneral(idUnidad).subscribe((response:TablaCargoGeneral[])=>{
      this.arrCargo = response;
      var longitud = Number(this.arrCargo.length); 
      if (longitud > 0){
        if (longitud ==  1){
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " fila en la tabla");
        }else {
          new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " filas en la tabla");
        }
      }else {
        new MsgSiapComponent().msgSnackBar(this.snbMensaje, 'Se cargaron ' +longitud + " filas en la tabla");
      }
      this.swCargo = false;
    }, error => console.error(error));
  }

  public editar(){
    if (this.dgTablaCargo.getSelectedItem().length === 0){
      this.toastr.warning("Seleccione un item para editar", "Mensaje");
      return;
    }else {
      new MsgSiapComponent(this.dialog).msgCustom(DialogoEditarCargo,{
        id_unidad: this.dgTablaCargo.getSelectedItem()[0].id_unidad,
        id_cargo: this.dgTablaCargo.getSelectedItem()[0].id_cargo,
        nombre_cargo: this.dgTablaCargo.getSelectedItem()[0].nombre_cargo,
        nombre_unidad: this.dgTablaCargo.getSelectedItem()[0].nombre_unidad,
        ci: this.dgTablaCargo.getSelectedItem()[0].ci,
      }, result =>{
        if (result.opcAction === 1){
          this.sntNotificacion.open(null, "Un cargo fue modificado");
          this.consultaTablaUnidad();
          this.consultaTablaCargo();
          this.ngModelidUnidad = "";
        }
      })
    }

  }

  public eliminar(){
    if (this.dgTablaCargo.getSelectedItem().length === 0){
      this.toastr.warning('Selecciones una unidad para eliminar', "Mensaje");
      return;
    }

    this.datosEnvioCargo.id_unidad = this.dgTablaCargo.getSelectedItem()[0].id_unidad;
    this.datosEnvioCargo.id_cargo = this.dgTablaCargo.getSelectedItem()[0].id_cargo;
    this.datosEnvioCargo.ci = this.dgTablaCargo.getSelectedItem()[0].ci;
    this.datosEnvioCargo.nombre_cargo = this.dgTablaCargo.getSelectedItem()[0].nombre_cargo;

    new MsgSiapComponent(this.dialog).msgDialog({title: MsgSiapDefault.ALERT, message:'¿Esta Seguro de eliminar el cargo seleccionado?'}, 'Si', action =>{
      if (action === true) {
        this.servicio.eliminarCargo(this.datosEnvioCargo).subscribe((rsCargo: any)=>
        {
            // console.log(rsCargo);
            if (rsCargo){
              this.sntNotificacion.open(null, 'El Cargo se elimino con exito');
              this.consultaTablaCargo();
            }else {
              this.sntNotificacion.open(null, 'El cargo no se puede eliminar por que le corresponde un item');
            }
        }, error =>console.error(error));
      }
    });
  }
}
