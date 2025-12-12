// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

// ============================================================
// CONFIGURACIÓN PARA RAILWAY - FRONTEND
// ============================================================
// REEMPLAZA ESTO CON TU URL DE BACKEND EN RAILWAY:
// const backendUrl = 'https://tu-backend-railway.railway.app';

// PARA DESARROLLO LOCAL CON XAMPP (Descomenta):
// const backendUrl = 'http://localhost:8888';

const backendUrl = 'kardexbackend-production.up.railway.app'; // CAMBIAR CON TU URL REAL

var ip = backendUrl.replace('https://', '').replace('http://', '');

export const environment = {
  production: true,
  apiAnadirDetalleArchivo: backendUrl + "/backKardex/addArchivoKardex.php",
  apiTablaKardex: backendUrl + "/backKardex/consultaTablakardex.php",
  apiEditarKardex: backendUrl + "/backKardex/EditarDatosKardex.php",
  apiDeleteItemKardex: backendUrl + "/backKardex/DeleteItemKardex.php",
  apiTakeHOliday: backendUrl + "/backKardex/sacarVacacion.php",
  apiSearchKardex: backendUrl + "/backKardex/buscarKardex.php",
  apiRetiro: backendUrl + "/backKardex/addRetiro.php",
  apiCargo: backendUrl + "/backKardex/tablaCargo.php",
  apiRepetItem: backendUrl + "/backKardex/verificarRepetItem.php",
  apiBuscarCIVacacion: backendUrl + "/backKardex/tablaVacacion.php",
  apiObtenerFecha: backendUrl + "/backKardex/libreriaFechas.php",
  apiBuscarCI: backendUrl + "/backKardex/buscarCI.php",
  apiTablaUnidad: backendUrl + "/backKardex/tablaUnidad.php",
  apiTablaKardexRetiro: backendUrl + "/backKardex/tablaRetiroKardex.php",
  apiAddDocumentos: backendUrl + "/backKardex/addDocumentos.php",
  apiTablaDocuemntos: backendUrl + "/backKardex/tablaDocumentos.php",
  apiAddUsuario: backendUrl + "/backKardex/addUsuario.php",
  apiVerificarUsuario: backendUrl + "/backKardex/validarUsuario.php",
  apiTablaUsuario: backendUrl + "/backKardex/tablaUsuario.php",
  apiTablaVacacionABuscar: backendUrl + "/backKardex/tablaVacacionABuscar.php",
  apiCargoEditar: backendUrl + "/backKardex/tablaCargoEditar.php",
  apiEditarRetiroItem: backendUrl + "/backKardex/EditarRetiroItem.php",
  apiBuscarTablaRetiroKardex : backendUrl + "/backKardex/buscarTablaRetiroKardex.php",
  apiLibreriaFecha : backendUrl + "/backKardex/libreria.php",
  apiNuevaGestion : backendUrl + "/backKardex/actualizarVacacionNueva.php",
  apiAcuentaQueda: backendUrl + "/backKardex/actualizarAcuentaQueda.php",
  apiActualizarDocumentos: backendUrl + "/backKardex/editarDocumentosKardex.php",
  apiActualizarUsuario: backendUrl + "/backKardex/actualizarUsuario.php",
  apiEliminarUsuario: backendUrl + "/backKardex/eliminarUsuario.php",
  apiCambiarContrasenia: backendUrl + "/backKardex/ActualizarContrasenia.php",
  apiBuscarDocuemntos: backendUrl + "/backKardex/buscarDocumentos.php",
  apiCrearUnidad: backendUrl + "/backKardex/crearUnidad.php",
  apiconsultaTablaUnidad: backendUrl + "/backKardex/tablaUnidad.php",
  apiAnadirCargo: backendUrl + "/backKardex/addCargo.php",
  apiTablaCargoGeneral: backendUrl + "/backKardex/tablaCargoGeneral.php",
  apiTablaBusquedaCargoGeneral: backendUrl + "/backKardex/tablaCargoGeneralBusqueda.php",
  apiEditarNombreUnidad: backendUrl + "/backKardex/editarNombreUnidad.php",
  apiEliminarUnidad: backendUrl + "/backKardex/eliminarUnidad.php",
  apiEditarNombreCargo: backendUrl + "/backKardex/editarNombreCargo.php",
  apiEliminarCargo: backendUrl + "/backKardex/eliminarCargo.php",
  apiObtenerFechaDiferencia: backendUrl + "/backKardex/libreriaObtDifFecha.php"
};

// ============================================================
// INSTRUCCIONES PARA RAILWAY - FRONTEND
// ============================================================
// 1. Después de deployar tu backend en Railway, copia la URL
// 2. Reemplaza const backendUrl con tu URL de Railway:
//    const backendUrl = 'https://tu-app-xxxxx.railway.app';
// 3. O usa variables de entorno en Railway:
//    En Dashboard > Variables > Agrega BACKEND_URL=https://tu-app.railway.app
// 4. Build el frontend: ng build --prod
// 5. Deploy la carpeta dist/sistemaKardex en Railway
// ============================================================

/* Prueba Sergio local - COMENTADO
  var ip = "localhost:8888";
  apiAnadirDetalleArchivo: "http://"+ip+"/backKardex/addArchivoKardex.php",
  apiTablaKardex: "http://"+ip+"/backKardex/consultaTablakardex.php",
  apiEditarKardex: "http://"+ip+"/backKardex/EditarDatosKardex.php",
  apiDeleteItemKardex: "http://"+ip+"/backKardex/DeleteItemKardex.php",
  apiTakeHOliday: "http://"+ip+"/backKardex/addACuentaVacacion.php",
  apiSearchKardex: "http://"+ip+"/backKardex/buscarKardex.php",
  apiRetiro: "http://"+ip+"/backKardex/addRetiro.php"
*/

/* Prueba Servidor - COMENTADO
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
