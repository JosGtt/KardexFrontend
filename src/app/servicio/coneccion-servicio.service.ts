import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from  '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { TablaKardex } from 'src/app/interfaces/tabla-kardex';
import { DatosKardex } from 'src/app/interfaces/datos-kardex';
import { DateHoliday } from 'src/app/interfaces/date-holiday';
import { DatosRetiroItem } from 'src/app/interfaces/datos-retiro-item';
import { DatosEnvioKardex } from 'src/app/interfaces/datos-envio-kardex';
import { Cargo } from 'src/app/interfaces/cargo';
import { Unidad } from 'src/app/interfaces/unidad';
import { Repetido } from 'src/app/interfaces/repetido';
import { ObjFecha } from 'src/app/interfaces/obj-fecha';
import { TablaKardexRetiro } from 'src/app/interfaces/tabla-kardex-retiro';
import { Documentos } from 'src/app/interfaces/documentos';
import { TablaDocumentos } from 'src/app/interfaces/tabla-documentos';
import { CrearUsuario } from 'src/app/interfaces/crear-usuario'; 
import { VerificarUsuario } from 'src/app/interfaces/verificar-usuario';
import { TablaUsuario } from 'src/app/interfaces/tabla-usuario';
import { DatosEnviarVacacion } from 'src/app/interfaces/datos-enviar-vacacion';
import { DatosEnvioKardexRetirado } from 'src/app/interfaces/datos-envio-kardex-retirado';
import { GestionNueva } from 'src/app/interfaces/gestion-nueva';
import { DatosACuentaQueda } from 'src/app/interfaces/datos-a-cuenta-queda';
import { DatosEditarDocumentos } from 'src/app/interfaces/datos-editar-documentos';
import { CambiarContrasenia } from 'src/app/interfaces/cambiar-contrasenia';
import { TablaUnidad } from 'src/app/interfaces/tabla-unidad';
import { TablaCargoGeneral } from 'src/app/interfaces/tabla-cargo-general';
import { EditarNombreUnidad } from 'src/app/interfaces/editar-nombre-unidad';
import { DatosEnviarCargo } from 'src/app/interfaces/datos-enviar-cargo';



export interface CargoUnidad {
  idUnidad: number,
  idCargo:number
}

export interface CargoDatos {
  idUnidad:string,
  nombre:string
}

@Injectable({
  providedIn: 'root'
})
export class ConeccionServicioService {
  public baseUrlAnadirDetalleKardex  = environment.apiAnadirDetalleArchivo;
  public baseUrlTablaKardex = environment.apiTablaKardex;
  public baseUrlEditarKardex = environment.apiEditarKardex;
  public baseUrlDeleteItemKardex = environment.apiDeleteItemKardex;
  public baseUrlTakeHoliday = environment.apiTakeHOliday;
  public baseUrlSearchKardex = environment.apiSearchKardex;
  public baseUrlRetiro = environment.apiRetiro;
  public baseUrlCargo = environment.apiCargo;
  public baseUrlRepetirItemCI  = environment.apiRepetItem;
  public baseUrlBuscarCIVacacion = environment.apiBuscarCIVacacion;
  public baseUrlObtenerFecha = environment.apiObtenerFecha;
  public baseUrlBuscarCI = environment.apiBuscarCI;
  public baseUrlTablaUnidad = environment.apiTablaUnidad;
  public baseUrlTablaKardexRetiro = environment.apiTablaKardexRetiro;
  public baseUrlAnadirDocumentos = environment.apiAddDocumentos;
  public baseUrlTablaDocumentos = environment.apiTablaDocuemntos;
  public baseUrlBuscarDocumentos = environment.apiBuscarDocuemntos;
  public baseUrlAnadirUsuario = environment.apiAddUsuario;
  public baseUrlVerificarUsuario = environment.apiVerificarUsuario;
  public baseUrlTablaUsuario = environment.apiTablaUsuario;
  public baseUrlTablaVacacionABuscar = environment.apiTablaVacacionABuscar;
  public baseUrlCargoEditar = environment.apiCargoEditar;
  public baseUrlEditarDatosRetiradosItem = environment.apiEditarRetiroItem;
  public baseUrlBuscarTablaRetiroKardex = environment.apiBuscarTablaRetiroKardex;
  public baseUrlLibreriaFecha = environment.apiLibreriaFecha;
  public baseUrlAnadirNuevaGestion = environment.apiNuevaGestion;
  public baseUrlAcuentaQueda = environment.apiAcuentaQueda;
  public baseUrlActualizarDocumentos = environment.apiActualizarDocumentos;
  public baseActualizarUsuario = environment.apiActualizarUsuario;
  public baseUrlEliminarUsuario = environment.apiEliminarUsuario;
  public baseUrCambiarContrasenia = environment.apiCambiarContrasenia;
  public baseUrlCrearUnidad = environment.apiCrearUnidad;
  public baseUrlTablaUnidadSe = environment.apiconsultaTablaUnidad;
  public baseUrlAnadirCargo = environment.apiAnadirCargo;
  public baseUrlTablaCargo = environment.apiTablaCargoGeneral;
  public baseUrlTablaCargoGeneral = environment.apiTablaBusquedaCargoGeneral;
  public baseUrlEditarNombreUnidad = environment.apiEditarNombreUnidad;
  public baseUrlEliminarUnidad = environment.apiEliminarUnidad;
  public baseUrlEditarNombreCargo = environment.apiEditarNombreCargo;
  public baseUrlEliminarCargo = environment.apiEliminarCargo;
  public baseUrlObtenerFechaDiferencia = environment.apiObtenerFechaDiferencia;

  constructor(private http: HttpClient) { 

  }

  public tablaCargoGeneral():Observable<any>{
    return this.http.get<any>(this.baseUrlTablaCargo);
  }
  public crearCargo(datos:CargoDatos):Observable<any>{
    return this.http.post<any>(this.baseUrlAnadirCargo, datos);
  }
  public crearUnidad(datos:string):Observable<any>{
    return this.http.post<any>(this.baseUrlCrearUnidad, datos);
  }
  public actualizarContrasenia(datos: CambiarContrasenia):Observable<any>{
    return this.http.post<any>(this.baseUrCambiarContrasenia, datos);
  }
  public eliminarUsuario(ci: string):Observable<any>{
    return this.http.post<any>(this.baseUrlEliminarUsuario, ci);
  }
  public eliminarUnidad(id: string):Observable<any>{
    return this.http.post<any>(this.baseUrlEliminarUnidad, id);
  }
  public eliminarCargo(datosCargo: DatosEnviarCargo):Observable<any>{
    return this.http.post<any>(this.baseUrlEliminarCargo, datosCargo);
  }
  public libreriaFecha():Observable<any>{
    return this.http.get<any>(this.baseUrlLibreriaFecha);
  }
  public getTablaUsuario():Observable<TablaUsuario>{
    return this.http.get<any>(this.baseUrlTablaUsuario);
  } 
  public actualizarACuentaQueda(datos: DatosACuentaQueda):Observable<any>{
    return this.http.post<any>(this.baseUrlAcuentaQueda, datos);
  }
  public actualizarVacacionNueva(datos: GestionNueva):Observable<GestionNueva>{
    return this.http.post<any>(this.baseUrlAnadirNuevaGestion, datos);
  }
  public actualizarDocumentos(datos: DatosEditarDocumentos):Observable<any>{
    return this.http.post<any>(this.baseUrlActualizarDocumentos, datos);
  }
  public actualizarUsuario(datos: CrearUsuario):Observable<any>{
    return this.http.post<any>(this.baseActualizarUsuario, datos)
  }
  public verificarRegistroUsuario(usuario:VerificarUsuario):Observable<VerificarUsuario>{
    return this.http.post<VerificarUsuario>(this.baseUrlVerificarUsuario, usuario);
  }
  public consultarTablaDocumentos():Observable<TablaDocumentos>{
    return this.http.get<any>(this.baseUrlTablaDocumentos);
  } 
  public buscarDocumentos(ci: string):Observable<any>{
    return this.http.post<any>(this.baseUrlBuscarDocumentos, ci);
  } 

  public anadirDocumentosKardex(documentosKardex: Documentos):Observable<Documentos>{
    return this.http.post<Documentos>(this.baseUrlAnadirDocumentos, documentosKardex);
  }
  public anadirArchivoKardex(kadex: DetalleKardex): Observable<DetalleKardex>{
      return this.http.post<DetalleKardex>(this.baseUrlAnadirDetalleKardex, kadex);
  }

  public anadirUsuario(usuario: CrearUsuario):Observable<CrearUsuario>{
    return this.http.post<CrearUsuario>(this.baseUrlAnadirUsuario, usuario);
  }

  public buscarCI(ci: any): Observable<any>{
    return this.http.post<any>(this.baseUrlBuscarCI, ci)
  }

  public buscarTablaRetiroKArdex(datosRetiro: DatosEnvioKardexRetirado):Observable<any>{
    return this.http.post<any>(this.baseUrlBuscarTablaRetiroKardex, datosRetiro);
  }
  
  public consultarTablakardex():Observable<TablaKardex[]>{
    return this.http.get<any>(this.baseUrlTablaKardex);
  }

  public consultarTablakardexRetiro():Observable<TablaKardexRetiro[]>{
    return this.http.get<any>(this.baseUrlTablaKardexRetiro);
  }

  public obtenerFecha(): Observable<ObjFecha[]>{
    return this.http.get<any>(this.baseUrlObtenerFecha);
  }
  public obtenerFechaDiferencia(fechaIngreso: string): Observable<ObjFecha[]>{
    return this.http.post<any>(this.baseUrlObtenerFechaDiferencia, fechaIngreso);
  }

  public consultaTablaCargoApi(idUnidad: number):Observable<Cargo[]> {
    console.log("Entra aqui");
    return this.http.post<any>(this.baseUrlCargo, idUnidad);
  }
  public consultaTablaCargoApiGeneral(idUnidad: number):Observable<TablaCargoGeneral[]> {
    return this.http.post<any>(this.baseUrlTablaCargoGeneral, idUnidad);
  }

  public consultaTablaCargoApiEditar(objCargoUnidad: CargoUnidad):Observable<Cargo[]> {
    console.log("Entra aqui");
    return this.http.post<any>(this.baseUrlCargoEditar, objCargoUnidad);
  }

  public consultaTablaUnidad():Observable<Unidad[]>{
    return this.http.get<any>(this.baseUrlTablaUnidad)
  }
  public consultaTablaUnidad2():Observable<any>{
    return this.http.get<any>(this.baseUrlTablaUnidadSe)
  }
  public editarKardex(datosKardex: DatosKardex): Observable<any> {  
    return this.http.post<any>(this.baseUrlEditarKardex, datosKardex);
  }
  public editarRetiroKArdex(datosRetiroItem: DatosRetiroItem):Observable<any> {
    return this.http.post<any>(this.baseUrlEditarDatosRetiradosItem, datosRetiroItem);
  }
  public editarNombreUnidad(datosUnidad: EditarNombreUnidad):Observable<any> {
    return this.http.post<any>(this.baseUrlEditarNombreUnidad, datosUnidad);
  }
  public editarNombreCargo(datosCargo: DatosEnviarCargo):Observable<any> {
    return this.http.post<any>(this.baseUrlEditarNombreCargo, datosCargo);
  }

  public verificarRepetido(repetido: Repetido): Observable<any>{
    return this.http.post<any>(this.baseUrlRepetirItemCI, repetido);
  }

  public eliminarArchivoKArdex(idKardex: string): Observable<any> {
    return this.http.post<any>(this.baseUrlDeleteItemKardex , idKardex)
  }

  public buscarVacacionCI(): Observable<any> {
    return this.http.get<any>(this.baseUrlBuscarCIVacacion)
  }

  public buscarVacacionDatos(Datos: DatosEnviarVacacion): Observable<any> {
    return this.http.post<any>(this.baseUrlTablaVacacionABuscar, Datos)
  }

  public takeHoliday(dateHoliday: DateHoliday): Observable<any> {
    return this.http.post<any>(this.baseUrlTakeHoliday, dateHoliday);
  }

  public searchKardex(datosEnvioKardex: DatosEnvioKardex):Observable<any>{
    return this.http.post<any>(this.baseUrlSearchKardex, datosEnvioKardex);
  }

  public retiro_item(datosRetiroItem: DatosRetiroItem): Observable<any> {
    return this.http.post<any>(this.baseUrlRetiro, datosRetiroItem)
  }

  
}

export interface DetalleKardex{
  id: number,
  ap_paterno: string,
  ap_materno: string,
  nombres: string,
  ci: number,
  fecha_ingreso: string; 
  cas: number,
  cargo: string,
  item: number  
}