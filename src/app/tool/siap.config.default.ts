/**
 * Created by Josue on 2018-06-05
 */
import { Injectable } from '@angular/core';

@Injectable()
export class SiapConfigDefault {
    // ****** Labels *****
    public static LABEL_BUTTON_BACK = 'Atrás'; /* ToolTip que mostrará el boton back de la parte superior izquierda*/


    // ******** Variables numéricas (cantidades) ********
    public static CANT_DEFAULT_DECIMALES = 4; // Cantidad de decimales a utilizar por default


    // ******** Variables de opción multiple *********
    public static OPC_REDONDEAR = 1; // Variable para el metodo redondear (válida para cantidades)
    public static OPC_REDONDEAR_DECIMALES = 2; // Variable para el metodo redondear (válida para precios)
    public static OPC_REDONDEAR_COMA_MILES = 3; // Variable para el metodo redondear (válida para precios)
    public static OPC_FORMAT_NOMBRE_APELLIDO_1 = 1; // Variable para el metodo formatCampoNombreApellido
    public static OPC_FORMAT_NOMBRE_APELLIDO_2 = 2; // Variable para el metodo formatCampoNombreApellido


    // ********* Extensiones **********
    public static EXT_HUELLA = 'php';
    public static FORMAT_PDF = 'pdf';
    public static FORMAT_RPV = 'rpv';
    public static FORMAT_EXCEL = 'xls';

    // ******* Nombres *******
    public static FILE_PRINCIPAL = 'SiapFront'; // Esta constante nunca deberia estar vacia
    public static FILE_FLASH_SERVICES = 'flashservices/'; // Solo se debe instanciar esta variable en vacio '' si se quiere poner el sistema en un nivel mas arriba sino continuará como 'flashservices/'
    public static FILE_EMPRESA_GLOBAL = SiapConfigDefault.FILE_FLASH_SERVICES + SiapConfigDefault.FILE_PRINCIPAL; // Path para uso (Con este path debe llamarse a los archivos que se necesitan concatenando el nombre de la empresa si es necesario)
    //public static EMPRESA = window.location.href.substr(window.location.href.indexOf(SiapConfigDefault.FILE_PRINCIPAL), window.location.href.length).split('/')[1].replace(':', '');    public static IP_SERVER = window.location.hostname; // Nombre del sistema a acceder (Se obtiene de la URL)


    // ****** Directorios de carpetas o archivos *****
   //public static PATH_SERVER_ROUTES = SiapConfigDefault.FILE_EMPRESA_GLOBAL + '/' + SiapConfigDefault.EMPRESA; // Path que se utiliza para el enrutado (Siempre deberia utilizarse este path para poder moverse entre los programas)
    public static PATH_SERVER_ROUTES_MODULE = SiapConfigDefault.FILE_EMPRESA_GLOBAL + '/:empresa'; // Path que se utiliza para el enrutado en el archivo app.module
   // public static PATH_SERVICES = 'http://' + SiapConfigDefault.IP_SERVER + '/flashservices/' + SiapConfigDefault.EMPRESA; // Path para acceder a los servicios PHP
    public static FILE_IMPRESIONES = '/impresiones/';

    // ****** Colores *****
    public static COLOR_BLANCO = '#fff';
    public static COLOR_NEGRO = '#000';
    public static COLOR_VERDE = '#51be56c4';
    public static COLOR_NARANJA = '#ff6600c4';
    public static COLOR_ROJO = '#db322dc4';
}
