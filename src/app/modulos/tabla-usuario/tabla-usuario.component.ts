import { Component, OnInit, ViewChild } from '@angular/core';
import { SiapNotificationComponent } from 'src/app/lib/siap-notification/siap-notification.component';
import { SiapGridTemplate, SiapGridTemplateMobile } from 'src/app/tool/siap-model';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TablaUsuario } from 'src/app/interfaces/tabla-usuario';
import { GridSelectionComponent } from 'src/app/lib/grid-selection/grid-selection.component';
import { MsgSiapComponent, MsgSiapDefault } from 'src/app/lib/msg-siap/msg-siap.component';
import { DialogEditarUsuario } from './dialog-editar-usuario';
import { DialogCambiarContrasenia } from './dialog-cambiar-contrasenia';

@Component({
  selector: 'app-tabla-usuario',
  templateUrl: './tabla-usuario.component.html',
  styleUrls: ['./tabla-usuario.component.css']
})
export class TablaUsuarioComponent implements OnInit {

  public tablaUsuarios: TablaUsuario[];
  public copiatablaUsuarios: TablaUsuario[];
  public  filterNombre = '';
  public  filterPaterno = '';
  public objHabilitarUsuario = { id: "", sw_habilitar: ""};
  @ViewChild(SiapNotificationComponent) sntNotificacion: SiapNotificationComponent;
  @ViewChild(GridSelectionComponent) dgTablaKardexUsuario: GridSelectionComponent;
  /* Nueva tabla de usuario */
  /** 5 datos  */
  public dgTemplate: Array<SiapGridTemplate> = [
    {width: '5%', title: 'Item', label: 'indice', description: 'paterno', align: 'left'},
    {width: '16%', title: 'Nombre', label: 'nombre', description: 'nombre', align: 'left'},
    {width: '16%', title: 'Paterno', label: 'ap_paterno', description: 'Paterno', align: 'left'},
    {width: '16%', title: 'Materno', label: 'ap_materno', description: 'Materno', align: 'left'},
    {width: '10%', title: 'CI', label: 'ci', description: 'Unidad', align: 'left'},
    {width: '10%', title: 'Exp.', label: 'expedido', description: 'Estado', align: 'left'},
    {width: '10%', title: 'Login', label: 'login', description: 'Estado', align: 'left'},
    {width: '17%', title: 'Tipo de Usuario', label: 'sw_admin', description: 'Tipo de usuario', align: 'right'}
  ];

  public dgTemplateMobile: SiapGridTemplateMobile = {
    LT: 'ap_paterno',
    LTLabel: 'Paterno: ',
    LB: 'nombre',
    LBLabel: 'Nombre: ',
    RT: 'ap_materno',
    RTLabel: 'Materno: ',
    RB: 'ci',
    RBLabel: 'CI: ',
    RTBotomD:'login',
    RTLabelBotomD: 'Login: '
  };
  constructor(private servicio: ConeccionServicioService, 
    private toastr: ToastrService, 
    public dialog: MatDialog, 
    public snbMensaje: MatSnackBar) { }

  ngOnInit(): void {
    this.actualizarDatosUsuario();
  }


  
  /* Esta funcion solo sirve cuando se actualiza los datos del dialogo */
  public actualizarDatosUsuario(){
    this.servicio.getTablaUsuario().subscribe((usersFromAPI: any) => 
    {
      this.tablaUsuarios = usersFromAPI;

      usersFromAPI.forEach((row, index) => {
        if(row.sw_admin == "1"){
          this.tablaUsuarios[index].sw_admin = "Estandar"; 
        }else {
          this.tablaUsuarios[index].sw_admin = "Administrador"; 
        }
      });

      this.copiatablaUsuarios = usersFromAPI;
      console.log("Actualizado");

      console.log("Este es el nuevo array actualizado ");
      console.log(this.tablaUsuarios);
      
    }, error => console.error(error));
  }

  public editar(){
    if (this.dgTablaKardexUsuario.getSelectedItem().length === 0){
      this.toastr.warning('Seleccione un Item para editar', 'Mensaje');
      return;
    }else {
      new MsgSiapComponent(this.dialog).msgCustom(DialogEditarUsuario,{
        paterno: this.dgTablaKardexUsuario.getSelectedItem()[0].ap_paterno,
        materno: this.dgTablaKardexUsuario.getSelectedItem()[0].ap_materno,
        nombre: this.dgTablaKardexUsuario.getSelectedItem()[0].nombre,
        ci: this.dgTablaKardexUsuario.getSelectedItem()[0].ci,
        exp: this.dgTablaKardexUsuario.getSelectedItem()[0].expedido,
        tipoUsuario: this.dgTablaKardexUsuario.getSelectedItem()[0].sw_admin
      }, result => {
        if (result.opcAction === 1){
          this.sntNotificacion.open(null, 'Un item usuario fue modificado');
          this.actualizarDatosUsuario();
          // TODO Se tiene que actualizar la tabla
        }
      })
    }
  }

  
  public cambiarContrasenia(){
    if (this.dgTablaKardexUsuario.getSelectedItem().length === 0){
      this.toastr.warning('Seleccione un Item para cambiar la contraseña', 'Mensaje');
      return;
    }else {
      new MsgSiapComponent(this.dialog).msgCustom(DialogCambiarContrasenia,{
        paterno: this.dgTablaKardexUsuario.getSelectedItem()[0].ap_paterno,
        materno: this.dgTablaKardexUsuario.getSelectedItem()[0].ap_materno,
        nombre: this.dgTablaKardexUsuario.getSelectedItem()[0].nombre,
        ci: this.dgTablaKardexUsuario.getSelectedItem()[0].ci,
        exp: this.dgTablaKardexUsuario.getSelectedItem()[0].expedido,
        login: this.dgTablaKardexUsuario.getSelectedItem()[0].login
      }, result => {
        if (result.opcAction === 1){
          this.sntNotificacion.open(null, 'Un usuario cambio su contraseña');
          this.actualizarDatosUsuario();
        }
      })

    }
  } 

  public eliminar(): void {
    if (this.dgTablaKardexUsuario.getSelectedItem().length === 0) {
      this.toastr.warning('Seleccione un usuario para eliminar', 'Mensaje');
      return;
    }

    new MsgSiapComponent(this.dialog).msgDialog({title: MsgSiapDefault.ALERT, message: '¿Está seguro de eliminar el usuario seleccionado?'}, 'Si' , action => {
      if (action === true) {
        this.servicio.eliminarUsuario(this.dgTablaKardexUsuario.getSelectedItem()[0].ci).subscribe((userFromApi: any)=>
        {
            console.log("El usuario ha sido eliminado con exito");
            this.sntNotificacion.open(null, 'El usuario ha sido eliminado con exito');
            console.log(userFromApi);
            this.actualizarDatosUsuario();
          
        }, error =>console.error(error));
      }
    });
    
  }
}
