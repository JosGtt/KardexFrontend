// ============================================================
// CONFIGURACIÓN DE PRODUCCIÓN PARA RAILWAY
// ============================================================
// Este archivo se usa cuando hace build con ng build --prod

// REEMPLAZA ESTO CON TU URL DE BACKEND EN RAILWAY:
// const backendUrl = 'https://tu-backend-railway.railway.app';

// PARA DESARROLLO LOCAL CON XAMPP (Descomenta):
// const backendUrl = 'http://localhost:8888';

const backendUrl = 'https://tu-backend-railway.railway.app'; // CAMBIAR CON TU URL REAL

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
  apiBuscarTablaRetiroKardex: backendUrl + "/backKardex/buscarTablaRetiroKardex.php",
  apiLibreriaFecha: backendUrl + "/backKardex/libreria.php",
  apiNuevaGestion: backendUrl + "/backKardex/actualizarVacacionNueva.php",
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
// INSTRUCCIONES PARA RAILWAY - PRODUCCIÓN
// ============================================================
// 1. Asegúrate de que tu backend está deployado en Railway
// 2. Obtén la URL pública de tu backend (ej: https://kardex-back-xxx.railway.app)
// 3. Reemplaza const backendUrl con esa URL (línea 11)
// 4. En la raíz del proyecto, ejecuta: ng build --prod
// 5. Esto genera la carpeta dist/sistemaKardex
// 6. Deploy esa carpeta a Railway como servicio estático
// ============================================================

/* CONFIGURACIÓN ANTERIOR COMENTADA (Para desarrollo local con XAMPP)
var ip = "localhost:8888"; 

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
*/ 