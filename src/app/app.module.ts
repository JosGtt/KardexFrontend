import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { MatToolbarModule } from '@angular/material/toolbar';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
// MatFormField debe contener MatInputModule
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { MatButtonModule } from '@angular/material/button';
// Importaciones para formularios Reactivos / y para que funcione el NgModel
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; 
// Instalar Toast->   // npm install ngx-toastr --save
// Tambien ->         // npm install @angular/animations --save
import { ToastrModule } from 'ngx-toastr';
import { SesionComponent } from './modulos/sesion/sesion.component';
import { TablaKardexComponent } from './modulos/tabla-kardex/tabla-kardex.component';
import { CrearArchivoKardexComponent } from './modulos/crear-archivo-kardex/crear-archivo-kardex.component';
import { MenuComponent } from './modulos/menu/menu.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { SiapNotificationComponent } from './lib/siap-notification/siap-notification.component'; 
import { MatSelectModule } from '@angular/material/select';

// Importaciones para Fecha Utilizar los dos 
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
// Tabla para Datos de Kardex
import { SdgGridSelectionComponent } from './lib/sdg-grid-selection/sdg-grid-selection.component';
import { GridSelectionComponent } from './lib/grid-selection/grid-selection.component';
import { MatListModule } from '@angular/material/list';
// Para Coneccion servicio para el Back 
import { HttpClientModule } from '@angular/common/http';
import { ConeccionServicioService } from '././servicio/coneccion-servicio.service'; 

// Actualizacion de rutas
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { MsgSiapComponent } from './lib/msg-siap/msg-siap.component';

// TODO Sergio Forman Parte del msgSiap
import { DialogMessage, DialogSelectionOptions, DialogOptions } from './lib/msg-siap/msg-siap.component';
import { DialogEditarKardex  } from './modulos/tabla-kardex/dialog-editar-kardex';
import { DialogACuentaVacacion } from './modulos/tabla-kardex/dialog-a-cuenta-vacacion'; 
import { DialogItemRetiro } from './modulos/tabla-kardex/dialog-item-retiro';

import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';

// Para Formato Personalizado 
/* para su instalacion el codigo es el siguiente 
npm i @angular/material-moment-adapter para fecha Para utilizar en las gestiones */ 
import { MatMomentDateModule } from '@angular/material-moment-adapter';

import { CargoFilterComboBoxComponent } from './lib/cargo-filter-combo-box/cargo-filter-combo-box.component';
import { FilterPipe } from './pipes/filter.pipe';
// Importación para autocompletar los ComboBox se utiliza en la clase component crear_archivo_kardex.ts
import {MatAutocompleteModule} from '@angular/material/autocomplete';

// Importacion para crear PDF
import { PdfMakeWrapper } from 'pdfmake-wrapper';
import pdfFonts  from "pdfmake/build/vfs_fonts";
PdfMakeWrapper.setFonts(pdfFonts);
/* Fin de importaciones para crear PDF */ 

/*  TODO Sergio para poner el MataDatePicker modulo de Fecha en Español */
import {MAT_DATE_LOCALE} from '@angular/material/core';
/*  */

import { MatDialogModule } from '@angular/material/dialog';
//import { DialogACuentaVacacionValidacion } from './modulos/tabla-kardex/'

// El Format Convierte Fechas de formato dd--mm--yy
// Pagina Para revisar documentacion https://www.concretepage.com/angular-material/angular-material-datepicker-format
import { MAT_DATE_FORMATS } from '@angular/material/core';
import { from } from 'rxjs';
import { TablaVacacionKardexComponent } from './modulos/tabla-vacacion-kardex/tabla-vacacion-kardex.component';

import { DialogQuestionGestion } from './modulos/tabla-kardex/dialog-question-gestion';
import { CrearDocumentosKardexComponent } from './modulos/crear-documentos-kardex/crear-documentos-kardex.component';
import { CrearTablaDocumentosKardexComponent } from './modulos/crear-tabla-documentos-kardex/crear-tabla-documentos-kardex.component';
import { TablaKardexRetiradosComponent } from './modulos/tabla-kardex-retirados/tabla-kardex-retirados.component';
import { AddUsuarioComponent } from './modulos/add-usuario/add-usuario.component';
import { TablaUsuarioComponent } from './modulos/tabla-usuario/tabla-usuario.component';

import { DialogEditarUsuario } from './modulos/tabla-usuario/dialog-editar-usuario';
import { DialogActualizarVacacion } from 'src/app/modulos/tabla-kardex/dialog-actualizar-vacacion';
import { DialogEditarRetirados } from 'src/app/modulos/tabla-kardex-retirados/dialog-editar-retirados';
import { DialogEditarDocumento } from 'src/app/modulos/crear-tabla-documentos-kardex/dialog-editar-documento';
import { DialogAnadirCuentaQueda } from 'src/app/modulos/tabla-kardex/dialog-anadir-cuenta-queda';
import { DialogCambiarContrasenia } from 'src/app/modulos/tabla-usuario/dialog-cambiar-contrasenia';
import { CrearUnidadComponent } from './modulos/crear-unidad/crear-unidad.component';
import { TablaUnidadComponent } from './modulos/tabla-unidad/tabla-unidad.component';
import { CrearCargoComponent } from './modulos/crear-cargo/crear-cargo.component';
import { TablaCargoComponent } from './modulos/tabla-cargo/tabla-cargo.component';

import { MatProgressBarModule } from '@angular/material/progress-bar';
import { SedegesNotificacionCentralComponent } from './lib/sedeges-notificacion-central/sedeges-notificacion-central.component';
import { DialogEditarUnidad } from './modulos/tabla-unidad/dialog-editar-unidad';
import { DialogoEditarCargo } from './modulos/tabla-cargo/dialogo-editar-cargo';
// Para cambiar el formato de la fecha en d/m/a
// Se utiliza la siguiente constante para cambiar dicho formato.
export const FORMAT = {
  parse: {
      dateInput: 'DD-MM-YYYY',
  },
  display: {
      dateInput: 'DD/MM/YYYY',
      monthYearLabel: 'MMM YYYY',
      dateA11yLabel: 'LL',
      monthYearA11yLabel: 'MMMM YYYY',
  },
};

@NgModule({
  declarations: [
    AppComponent,
    SesionComponent,
    TablaKardexComponent,
    MenuComponent,
    SiapNotificationComponent,
    CrearArchivoKardexComponent,
    SdgGridSelectionComponent,
    GridSelectionComponent,
    MsgSiapComponent,
    DialogMessage,
    DialogSelectionOptions,
    DialogOptions,
    DialogEditarKardex,
    DialogACuentaVacacion,
    DialogItemRetiro,
    CargoFilterComboBoxComponent,
    FilterPipe,
    DialogQuestionGestion,
    TablaVacacionKardexComponent,
    CrearDocumentosKardexComponent,
    CrearTablaDocumentosKardexComponent,
    TablaKardexRetiradosComponent,
    AddUsuarioComponent,
    TablaUsuarioComponent,
    DialogEditarUsuario, 
    DialogActualizarVacacion,
    DialogEditarRetirados,
    DialogEditarDocumento,
    DialogAnadirCuentaQueda,
    DialogCambiarContrasenia,
    CrearUnidadComponent,
    TablaUnidadComponent,
    CrearCargoComponent,
    TablaCargoComponent,
    SedegesNotificacionCentralComponent,
    DialogEditarUnidad,
    DialogoEditarCargo
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatToolbarModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatMenuModule,
    MatDividerModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSlideToggleModule,
    MatListModule,
    HttpClientModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatMomentDateModule,
    MatAutocompleteModule,
    MatDialogModule,
    MatProgressBarModule,
    ToastrModule.forRoot({
      positionClass: 'toast-bottom-center'
    })
  ],
  providers: [ConeccionServicioService, {provide: LocationStrategy, useClass: HashLocationStrategy},
      { provide: MAT_DATE_FORMATS, useValue: FORMAT },
      // Este formato sirve para poner  las fechas en español 
      { provide: MAT_DATE_LOCALE, useValue: 'es-ES' }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

