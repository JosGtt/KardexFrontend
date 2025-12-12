import { Component, OnInit, ViewChild } from '@angular/core';
import { GridSelectionComponent } from 'src/app/lib/grid-selection/grid-selection.component';
import { SiapNotificationComponent } from 'src/app/lib/siap-notification/siap-notification.component';
import { SiapGridTemplate, SiapGridTemplateMobile } from 'src/app/tool/siap-model';
import { TablaUnidad } from "src/app/interfaces/tabla-unidad";
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MsgSiapComponent, MsgSiapDefault } from 'src/app/lib/msg-siap/msg-siap.component';
import { DialogEditarUnidad } from './dialog-editar-unidad';

@Component({
  selector: 'app-tabla-unidad',
  templateUrl: './tabla-unidad.component.html',
  styleUrls: ['./tabla-unidad.component.css']
})
export class TablaUnidadComponent implements OnInit {

    public swCarga = true;

    /*  1: habilitado, 2: inhabilitado */ 
    public arrEstado = [ {id:1, estado: 'Activo'},{id:2, estado: 'Pasivo'} ];
    /* @ViewChild(SdgGridSelectionComponent) dgTablaArchivo: SdgGridSelectionComponent; */
    @ViewChild(GridSelectionComponent) dgTablaUnidad: GridSelectionComponent;
    @ViewChild(SiapNotificationComponent)  sntNotificacion: SiapNotificationComponent;
    // @ViewChild(SiapNotificationComponent) sntNotificacion: SiapNotificationComponent;
  
    public arrUnidad = new Array<TablaUnidad>();   

    public dgTemplate: Array<SiapGridTemplate> = [
      {width: '10%', title: 'Nro', label: 'indice', description: 'Indice', align: 'left'},
      {width: '90%', title: 'Nombre de la Unidad', label: 'nombre', description: 'Item', align: 'left'},
    ];
  
    public dgTemplateMobile: SiapGridTemplateMobile = {
      LT: 'indice',
      LTLabel: 'Indice: ',
      LB: 'nombre',
      LBLabel: 'Nombre de la unidad: '
    };
  constructor(private servicio: ConeccionServicioService, 
    private toastr: ToastrService, 
    public dialog: MatDialog, 
    public snbMensaje: MatSnackBar) { }

  ngOnInit(): void {
    this.consultarTablaUnidad();
  }

  public consultarTablaUnidad(){
    this.arrUnidad = new Array<TablaUnidad>();   
    this.swCarga = true;
    this.servicio.consultaTablaUnidad2().subscribe((usersFromAPI: any) => {
      this.arrUnidad =  usersFromAPI;
      console.log("Tabla Unidad");
      console.log(this.arrUnidad);
      this.swCarga = false;
    }, error => console.error(error));
  }
  public editar(){
    if (this.dgTablaUnidad.getSelectedItem().length === 0){
      this.toastr.warning("Seleccione un item para editar", "Mensaje");
      return;
    }else {
      new MsgSiapComponent(this.dialog).msgCustom(DialogEditarUnidad,{
        id: this.dgTablaUnidad.getSelectedItem()[0].id,
        nombre_unidad: this.dgTablaUnidad.getSelectedItem()[0].nombre
      }, result =>{
        if (result.opcAction === 1){
          this.sntNotificacion.open(null, "Una unidad fue modificada");
          this.consultarTablaUnidad();
        }
      })
    }

  }

  public eliminar(){
    if (this.dgTablaUnidad.getSelectedItem().length === 0){
      this.toastr.warning('Selecciones una unidad para eliminar', "Mensaje");
      return;
    }

    new MsgSiapComponent(this.dialog).msgDialog({title: MsgSiapDefault.ALERT, message:'¿Esta Seguro de eliminar la unidad seleccionada?'}, 'Si', action =>{
      if (action === true) {
        this.servicio.eliminarUnidad(this.dgTablaUnidad.getSelectedItem()[0].id).subscribe((rsUnidad: any)=>
        {
            console.log("El usuario ha sido eliminado con exito");
            console.log(rsUnidad);
            if (rsUnidad){
              this.sntNotificacion.open(null, 'La unidad ha sido eliminado con exito');
              this.consultarTablaUnidad();
            }else {
              this.sntNotificacion.open(null, 'La unidad no puede ser eliminada por que tiene cargos');
            }
        }, error =>console.error(error));
      }
    });
  }

}
