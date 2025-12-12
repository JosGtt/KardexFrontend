// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
var ip = "localhost:8888";   // servidor = 192.168.2.13   //  localhost:8888
export const environment = {
  production: true,
  apiAnadirDetalleArchivo: "http://"+ip+"/backKardex/addArchivoKardex.php",
  apiTablaKardex: "http://"+ip+"/backKardex/consultaTablakardex.php",
  apiEditarKardex: "http://"+ip+"/backKardex/EditarDatosKardex.php",
  apiDeleteItemKardex: "http://"+ip+"/backKardex/DeleteItemKardex.php",
  apiTakeHOliday: "http://"+ip+"/backKardex/sacarVacacion.php",
  apiSearchKardex: "http://"+ip+"/backKardex/buscarKardex.php",
  apiRetiro: "http://"+ip+"/backKardex/addRetiro.php",
  apiCargo: "http://"+ip+"/backKardex/tablaCargo.php",
  apiRepetItem: "http://"+ip+"/backKardex/verificarRepetItem.php",
  apiBuscarCIVacacion: "http://"+ip+"/backKardex/tablaVacacion.php",
  apiObtenerFecha: "http://"+ip+"/backKardex/libreriaFechas.php",
  apiBuscarCI: "http://"+ip+"/backKardex/buscarCI.php",
  apiTablaUnidad: "http://"+ip+"/backKardex/tablaUnidad.php",
  apiTablaKardexRetiro: "http://"+ip+"/backKardex/tablaRetiroKardex.php",
  apiAddDocumentos: "http://"+ip+"/backKardex/addDocumentos.php",
  apiTablaDocuemntos: "http://"+ip+"/backKardex/tablaDocumentos.php",
  apiAddUsuario: "http://"+ip+"/backKardex/addUsuario.php",
  apiVerificarUsuario: "http://"+ip+"/backKardex/validarUsuario.php",
  apiTablaUsuario: "http://"+ip+"/backKardex/tablaUsuario.php",
  apiTablaVacacionABuscar: "http://"+ip+"/backKardex/tablaVacacionABuscar.php",
  apiCargoEditar: "http://"+ip+"/backKardex/tablaCargoEditar.php",
  apiEditarRetiroItem: "http://"+ip+"/backKardex/EditarRetiroItem.php",
  apiBuscarTablaRetiroKardex : "http://"+ip+"/backKardex/buscarTablaRetiroKardex.php",
  apiLibreriaFecha : "http://"+ip+"/backKardex/libreria.php",
  apiNuevaGestion : "http://"+ip+"/backKardex/actualizarVacacionNueva.php",
  apiAcuentaQueda: "http://"+ip+"/backKardex/actualizarAcuentaQueda.php",
  apiActualizarDocumentos: "http://"+ip+"/backKardex/editarDocumentosKardex.php",
  apiActualizarUsuario: "http://"+ip+"/backKardex/actualizarUsuario.php",
  apiEliminarUsuario: "http://"+ip+"/backKardex/eliminarUsuario.php",
  apiCambiarContrasenia: "http://"+ip+"/backKardex/ActualizarContrasenia.php",
  apiBuscarDocuemntos:"http://"+ip+"/backKardex/buscarDocumentos.php",
  apiCrearUnidad:"http://"+ip+"/backKardex/crearUnidad.php",
  apiconsultaTablaUnidad: "http://"+ip+"/backKardex/tablaUnidad.php",
  apiAnadirCargo: "http://"+ip+"/backKardex/addCargo.php",
  apiTablaCargoGeneral: "http://"+ip+"/backKardex/tablaCargoGeneral.php",
  apiTablaBusquedaCargoGeneral: "http://"+ip+"/backKardex/tablaCargoGeneralBusqueda.php",
  apiEditarNombreUnidad: "http://"+ip+"/backKardex/editarNombreUnidad.php",
  apiEliminarUnidad: "http://"+ip+"/backKardex/eliminarUnidad.php",
  apiEditarNombreCargo: "http://"+ip+"/backKardex/editarNombreCargo.php",
  apiEliminarCargo: "http://"+ip+"/backKardex/eliminarCargo.php",
  apiObtenerFechaDiferencia: "http://"+ip+"/backKardex/libreriaObtDifFecha.php"
};


/* Prueba Sergio local
  apiAnadirDetalleArchivo: "http://localhost:8888/backKardex/addArchivoKardex.php",
  apiTablaKardex: "http://localhost:8888/backKardex/consultaTablakardex.php",
  apiEditarKardex: "http://localhost:8888/backKardex/EditarDatosKardex.php",
  apiDeleteItemKardex: "http://localhost:8888/backKardex/DeleteItemKardex.php",
  apiTakeHOliday: "http://localhost:8888/backKardex/addACuentaVacacion.php",
  apiSearchKardex: "http://localhost:8888/backKardex/buscarKardex.php",
  apiRetiro: "http://localhost:8888/backKardex/addRetiro.php"
*/

/* Prueba Servidor 
    apiAnadirDetalleArchivo: "http://192.168.2.13/backKardex/addArchivoKardex.php",
    apiTablaKardex: "http://192.168.2.13/backKardex/consultaTablakardex.php"
    apiEditarKardex: "http://192.168.2.13/backKardex/EditarDatosKardex.php"
*/
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
