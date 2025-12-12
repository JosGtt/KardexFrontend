/**
 * Created by Josue on 2018-05-30
 */
//import { Injectable } from '@angular/core';
// import { SiapConfigDefault } from './siap.config.default';
import { MatSelect } from  '@angular/material/select';
import { ItemCombobox, ObjectLinkSiapMessage, ItemComboboxCargo } from './siap-model';
import { timer } from 'rxjs';
import { Injectable } from '@angular/core';

interface DataPrint {
    nombre: string; // Nombre del archivo de impresión
    config: any; // Configuración de la tabla preferencias
    format: string; // Formato del archivo de impresión
}

@Injectable()
export class Tools {
    /**
     * @author Josue
     * @date 2020-01-23
     * @param idComponent Id del componente que tiene el scroll
     * @param indexScroll Distancia que se añejará el scroll en la posición y
     */
    public static setScrollY(idComponent: string, indexScroll: number) {
        document.getElementById(idComponent).scrollTop = indexScroll;
    }
    /**
     * Retorna el nombre del icono para mostrar la imagen segun su tipo de archivo (Ojo que retorna iconos de los agregados como SiapIcon)
     * @author Josue
     * @date 2020-01-16
     * @param fileNameExtension Nombre de archivo con extensión o simplemente extensión
     * @example fileNameExtension = 'mi_archivo.pdf', fileNameExtension = 'pdf'
     */
    public static getIconSiapParaArchivosAdjuntos(fileNameExtension: string): string {
        if (fileNameExtension.toLowerCase().indexOf('xlsx') !== -1 || fileNameExtension.toLowerCase().indexOf('xls') !== -1 || fileNameExtension.toLowerCase().indexOf('csv') !== -1) {
            return 'excel';
        }
        if (fileNameExtension.toLowerCase().indexOf('pdf') !== -1) {
            return 'pdf';
        }
        if (fileNameExtension.toLowerCase().indexOf('txt') !== -1) {
            return 'txt';
        }
        if (fileNameExtension.toLowerCase().indexOf('docx') !== -1 || fileNameExtension.toLowerCase().indexOf('doc') !== -1) {
            return 'word';
        }
        if (fileNameExtension.toLowerCase().indexOf('jpg') !== -1 || fileNameExtension.toLowerCase().indexOf('jpeg') !== -1 || fileNameExtension.toLowerCase().indexOf('gif') !== -1 || fileNameExtension.toLowerCase().indexOf('png') !== -1 || fileNameExtension.toLowerCase().indexOf('svg') !== -1) {
            return 'photo';
        }
        if (fileNameExtension.toLowerCase().indexOf('zip') !== -1 || fileNameExtension.toLowerCase().indexOf('rar') !== -1) {
            return 'zip';
        }
        else {
            return 'document-attached';
        }
    }
    /**
     * Método para descarcar un archivo codificado en base64
     * @author Josue
     * @date 2019-11-19
     * @param string fileBase64 Archivo codificado en base64
     * @param string fileName Nombre con el que se descargará el archivo
     */
    public static downloadFileFromBase64(fileBase64: string, fileName: string) {
        let data = null;
        let newBlob = null;
        if (fileName.indexOf('\\.') === -1) { // Aqui entra si el nombre del archivo tiene una extension
            const arrBuffer = Tools.base64ToArrayBuffer(fileBase64);

            // Es necesario crear un nuevo objeto blob con el tipo mime establecido explícitamente
            // de lo contrario, solo Chrome funciona como debería
            newBlob = new Blob([arrBuffer]);
        } else { // Aqui entra si el nombre del archivo no tiene extension pero si o si debe tener el MIME en la cadena base64
            if (fileBase64.indexOf(',') === -1) {
                console.warn('Tools.downloadFileFromBase64: La cadena base64 no contiene el MIME del archivo');
                return;
            }
            const arrdata = fileBase64.split(',');
            data = arrdata[1];
            const arrBuffer = Tools.base64ToArrayBuffer(data);

            // Es necesario crear un nuevo objeto blob con el tipo mime establecido explícitamente
            // de lo contrario, solo Chrome funciona como debería
            // const newBlob = new Blob ([arrBuffer], {type: 'application / pdf'});
            newBlob = new Blob([arrBuffer], {type: arrdata[0].replace('data:', '').replace(';base64', '')});
        }

        // IE no permite usar un objeto blob directamente como enlace href
        // en cambio es necesario usar msSaveOrOpenBlob
        if (window.navigator && window.navigator.msSaveOrOpenBlob) {
            window.navigator.msSaveOrOpenBlob(newBlob);
            return;
        }

        // Para otros navegadores:
        // Cree un enlace que apunte al ObjectURL que contiene el blob.
        data = window.URL.createObjectURL(newBlob);

        const link = document.createElement('a');
        document.body.appendChild(link); // requerido en FireFox, opcional para Chrome
        link.href = data;
        link.download = fileName;
        link.click();
        window.URL.revokeObjectURL(data);
        link.remove();
    }
    public static base64ToArrayBuffer(base64) {
        const binaryString = window.atob(base64);
        const binaryLen = binaryString.length;
        const bytes = new Uint8Array(binaryLen);
        for (let i = 0; i < binaryLen; i++) {
            const ascii = binaryString.charCodeAt(i);
            bytes[i] = ascii;
        }
        return bytes;
    }
    /**
     * Retorna un saludo según la hora del día
     * @author Josue
     * @date 2019-07-31
     */
    public static getSaludo(): string {
        const date = new Date();
        let saludo = 'Buenos dias';
        if (date.getHours() > 12) {
          saludo = 'Buenas tardes';
        }
        if (date.getHours() > 18) {
          saludo = 'Buenas noches';
        }
        return saludo;
    }
    /**
     * Método para definir si una variable es un numero o una cadena con letras
     * @author Josue
     * @date 2019-04-17
     * @param text
     */
    public static isNumber(text: string) {
        const a = /[a-zA-Z]/i;
        return !a.test(text);
    }
    /**
     * Este metodo se creó para poder obtener los parámetros de la URL ya que el modulo app.component no podia tener acceso a estos datos mediante la variable param
     * @author Josue
     * @date 2019-04-11
     */
    /*public static getObjSistemaIdSessionUrl() {
        const arrUrl = window.location.pathname.substr(window.location.pathname.indexOf(SiapConfigDefault.FILE_PRINCIPAL), window.location.pathname.length).split('/');
        return {
            idSession: arrUrl[3],
            objSistema: {
                codigo: arrUrl[4],
                tipo: arrUrl[5]
            }
        };
    }*/
    /**
     * Quita los acentos de un texto determinado
     * @author Josue
     * @date 2019-04-04
     * @param text Texto al que se quitarán los acentos
     * @example text = administración; SALIDA => administracion
     */
    public static limpiarAcentos(text: string) {
        text = text ? text : '';
        const chars = {
            'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u',
            'à': 'a', 'è': 'e', 'ì': 'i', 'ò': 'o', 'ù': 'u', // 'ñ': 'n',
            'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U',
            'À': 'A', 'È': 'E', 'Ì': 'I', 'Ò': 'O', 'Ù': 'U', // 'Ñ': 'N'
        };
        // const expr = /[áàéèíìóòúùñ]/ig;
        const expr = /[áàéèíìóòúù]/ig;
        const res = text.replace(expr, e => {
            return chars[e];
        });
        return res;
    }
    /**
     * Retorna una cadena formateada para nombres de personas (Debe enviar solo el nombre o apellido y no ambos)
     * @param text texto que contiene el nombre o apellido de la persona
     * @param opcFormatNombre Opción para definir si el nombre o apellido es el primero o el segundo (Default: SiapConfigDefault.OPC_FORMAT_NOMBRE_APELLIDO_1)
     * @example {text = roberto, opcFormatNombre = SiapConfigDefault.OPC_FORMAT_NOMBRE_APELLIDO_1}; SALIDA => Roberto
     * @example {text = ROBERTO, opcFormatNombre = SiapConfigDefault.OPC_FORMAT_NOMBRE_APELLIDO_1}; SALIDA => Roberto
     * @example {text = jIMENEZ, opcFormatNombre = SiapConfigDefault.OPC_FORMAT_NOMBRE_APELLIDO_1}; SALIDA => Jimenez
     * @example {text = MAriA De los, opcFormatNombre = SiapConfigDefault.OPC_FORMAT_NOMBRE_APELLIDO_1}; SALIDA => Maria de los
     * @example {text = del valle, opcFormatNombre = SiapConfigDefault.OPC_FORMAT_NOMBRE_APELLIDO_2}; SALIDA => del Valle
     * @example {text = DEL VALLE, opcFormatNombre = SiapConfigDefault.OPC_FORMAT_NOMBRE_APELLIDO_2}; SALIDA => del Valle
     */
   /* public static formatCampoNombreApellido(text: string, opcFormatNombre?: number): string {
        opcFormatNombre = opcFormatNombre ? opcFormatNombre : SiapConfigDefault.OPC_FORMAT_NOMBRE_APELLIDO_1;
        if (text) {
            text = text.trim();
            const arrTexto = text.split(' ');
            switch (opcFormatNombre) {
                case SiapConfigDefault.OPC_FORMAT_NOMBRE_APELLIDO_1:
                    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

                case SiapConfigDefault.OPC_FORMAT_NOMBRE_APELLIDO_2:
                    if (arrTexto.length === 1) {
                        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
                    } else if (arrTexto.length > 1) {
                        arrTexto.forEach((row, index) => {
                            arrTexto[index] = row.toLowerCase();
                        });
                        arrTexto[arrTexto.length - 1] = arrTexto[arrTexto.length - 1].charAt(0).toUpperCase() + arrTexto[arrTexto.length - 1].slice(1);
                        return arrTexto.join(' ');
                    }
            }
        }
        return '';
    }*/
    /**
     * Retorna el indice del array segun el data enviado
     * @author Josue
     * @date 2018-12-13
     * @param array Array de objectos
     * @param key Llave para la comparacion de datos
     * @param data Dato para busqueda del indice
     */
    public static getIndexFromArrayObjects(array: Array<any>, key: string, data: any): number {
        for (let i = 0; i < array.length; i++) {
            // tslint:disable-next-line:triple-equals
            if (array[i][key] == data) {
                return i;
            }
        }
        return -1;
    }
    /**
     * Convierte un archivo a base64
     * @author Josue
     * @date 2018-12-05
     * @param file Archivo recuperado de un input[type='file']
     * @example
        Tools.getBase64(file).then(
            fileBase64 => {
                console.log(fileBase64);
            }
        );
     */
    public static getBase64(file: File) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }
    /**
     * Método para desplegarse mediante un ancla en la ventana que contenga un scroll
     * @author Josue
     * @date 2018-11-06
     * @param idComponent Id del componente que se quiere usar como ancla
     */
    public static irA(idComponent: string) {
        const x = document.querySelector(idComponent);
        if (x) {
            x.scrollIntoView();
        }
    }
    /**
     * Filtra un texto en un array (Normalmente se lo usa para filtro en combos y autocompletadores)
     * @author Josue
     * @date 2018-10-15
     * @param textFilter Texto a filtrar
     * @param model Array principal que contiene todos los registros
     * @param modelFilter Campos con los que se filtrará o comparará al momento de realizar la búsqueda
     */
    public static filterInArray(textFilter: string, model: Array<any>, modelFilter: Array<string>): Array<any> {
        const filterValue = textFilter.toString().toLowerCase();
        return model.filter(cuenta => {
            let str_filter_text = '';
            modelFilter.forEach(row => {
                str_filter_text += ' ' + cuenta[row];
            });

            const arrFilter = filterValue.split(' ');
            let no_coincide = false;
            for (let i = 0; i < arrFilter.length; i++) {
                // return str_filter_text.toLowerCase().indexOf(arrFilter[i]) > -1;
                if (str_filter_text.toLowerCase().indexOf(arrFilter[i]) === -1) {
                    no_coincide = true;
                }
            }
            return !no_coincide;
        });
    }
    /**
     * @author Josue
     * @date 2018-10-15
     * @param model Array de items del combobox
     * @param data
     * @param campoData Campo que representa al data
     */
    public static cbxGetItemForDialog(model: Array<ItemCombobox>, data: any, campoData?: string): any {
        campoData = campoData ? campoData : 'data';
        for (let i = 0; i < model.length; i++) {
            // tslint:disable-next-line:triple-equals
            if (data == model[i][campoData]) {
                return model[i];
            }
        }
    }

    /**
     * @author Josue
     * @date 2018-10-15
     * @param model Array de items del combobox
     * @param data
     * @param campoData Campo que representa al data
     */
    public static cbxGetItemForDialogCargo(model: Array<ItemComboboxCargo>, data: any, campoData?: string): any {
        campoData = campoData ? campoData : 'data';
        for (let i = 0; i < model.length; i++) {
            // tslint:disable-next-line:triple-equals
            if (data == model[i][campoData]) {
                return model[i];
            }
        }
    }
    /**
     * Parte una cadena
     * @param str Texto para partir
     * @param width Ancho máximo en caracteres del texto
     */
    public static partirCadena(str: string, width: number): string {
        return str.substring(0, width);
    }
    /**
     * Redondea un número
     * @author Josue
     * @date 2018-08-10
     * @param numero
     * @param decimales
     * @returns string
     */
    public static redondear(numero: any, decimales: any): string {
        decimales = parseInt(decimales, 10);
        const ceros = '.000000000000000';
        const expo = Math.pow(10, decimales);
        const mul = (numero < 0 ? -1 : 1);
        numero = numero * expo + 0.5 * mul;
        numero = parseInt(numero, 10);
        numero = (numero / expo);

        if (numero.toString().indexOf('.') === -1) {
            numero = numero + (decimales > 0 ? ceros.substring(0, decimales + 1) : '');
        } else {
            const arr = numero.toString().split('.');
            numero = arr[0] + '.' + arr[1] + ceros.substring(1, (decimales + 1) - arr[1].length);
        }
        return numero;
    }
    /**
     * Verifica si un número tiene un valor válido sino retorna 0
     * @author Josue
     * @date 2018-08-10
     * @param any numero
     * @return number
     */
    public static formatNumber(numero: any): number {
        if (numero === undefined || numero === '') {
            return 0;
        }
        return parseFloat(numero);
    }
 
 
    /**
     * Selecciona el item de un MatSelect que coincida con el parámetro data
     * @author Josue
     * @date 2018-07-27
     * @param matSelect MatSelect
     * @param model Array<ItemCombobox>
     * @param data any
     * @returns ItemCombobox
     */
    public static cbxSelectedXData(matSelect: MatSelect, model: Array<ItemCombobox>, data: any): ItemCombobox {
        let index = -1;
        for (let i = 0 ; i < model.length ; i++) {
            // tslint:disable-next-line:triple-equals
            if (model[i].data == data) {
                index = i;
            }
        }
        return Tools.cbxSelectedIndex(matSelect, model, index);
    }
    /**
     * Selecciona el item de un MatSelect que coincida con el campo y valor enviado
     * @author Josue
     * @date 2018-08-13
     * @param matSelect MatSelect
     * @param model Array<ItemCombobox>
     * @param data any
     * @returns ItemCombobox
     */
   public static cbxSelectedXCampo(matSelect: MatSelect, model: Array<ItemCombobox>, campo: string, value: any): ItemCombobox {
        let index = -1;
        for (let i = 0 ; i < model.length ; i++) {
            // tslint:disable-next-line:triple-equals
            if (model[i][campo] == value) {
                index = i;
            }
        }
        return Tools.cbxSelectedIndex(matSelect, model, index);
    }
    /**
     * Selecciona el item de un MatSelect mediante el indice enviado
     * @author Josue
     * @date 2018-07-27
     * @param matSelect MatSelect
     * @param model Array<ItemCombobox>
     * @param index number
     * @returns ItemCombobox
     */
   public static cbxSelectedIndex(matSelect: MatSelect, model: Array<ItemCombobox>, index: number): ItemCombobox {
        matSelect.value = model[index];
        return model[index];
    }
    /**
     * Convierte una cadena de tipo objectLinkMessage a un objecto que puede mostrarse como un link en pantalla
     * @author Josue
     * @param message Mensaje desde PHP
     * @returns ObjectLinkSiapMessage
     */
    public static ngConvertLinkSiapToLinkObject(message: string): ObjectLinkSiapMessage {
        let obj: ObjectLinkSiapMessage;
        if (message.indexOf('<<') !== -1) {
            const instrucciones = message.substr(message.indexOf('<<'), message.indexOf('>>'));
            const strJsonInstrucciones = instrucciones.replace(/"/g, '\\"').replace(/<</g, '{').replace(/>>/g, '}').replace(/=/g, ':').replace(/'/g, '"');
            obj = Tools.jsonStringToArrayObject(strJsonInstrucciones);
            obj.real_message = message.replace(instrucciones, '');
        } else {
            obj = {real_message: message};
        }
        return obj;
    }
    /**
     * Identifica si el texto es codigo fuente para mostrarlo como un bloque code
     * @author Josue
     * @date 2018-08-09
     * @param string texto
     * @return string
     */
    public static ngIdentificarCodigoFuente(texto: string): string {
        const arrCod = ['stdClass', 'Array', 'Object'];
        const arrCodExpReg = [/stdClass/g, /Array/g, /Object/g];

        let existe = false;
        arrCod.forEach(row => {
            if (texto.indexOf(row) !== -1) {
                existe = true;
            }
        });
        if (!existe) {
            return texto;
        } else {
            let index = 0;
            let msg_ref = '';
            if (texto.indexOf('msgsiap') !== -1) {
                index = texto.indexOf(':') + 1;
                msg_ref = '<p><span class="resaltar">' + texto.substring(0, index) + '</span></p>';
            }
            let code = texto.substring(index, texto.length);
            for (let i = 0; i < arrCodExpReg.length; i++) {
                code = code.replace(arrCodExpReg[i], '<span class="' + arrCod[i]  + '">' + arrCod[i] + '</span>');
            }
            code = code.replace(/=>/g, '<span class="separator">' + '=>' + '</span>');
            return msg_ref + '<section class="codigoSiapDark"><pre><code>' + code.trim() + '</code></pre></section>';
        }
    }
    /**
     * Verifica si el parametro es un metodo
     * @param variable
     * @return boolean True si es un Metodo
     */
    public static isFunction(variable: any): boolean {
        return (typeof variable) === 'function';
    }
    /**
     * Verifica si el parametro es un String
     * @param variable
     * @return boolean True si es un String
     */
    public static isString(variable: any): boolean {
        return (typeof variable) === 'string';
    }
    /**
     * Verifica si el parametro es un objecto
     * @param variable
     * @return boolean True si es un Object
     */
    public static isObject(variable: any): boolean {
        return (typeof variable) === 'object';
    }
    /**
     * Convierte una cadena json array o json object a un Array<Object> o Object TypeScript
     * @param jsonString Cadena json
     * @return any
     */
    public static jsonStringToArrayObject(jsonString: string): any {
        return JSON.parse(jsonString);
    }
    /**
     * Convierte un Objeto o Array a una cadena JSON
     * @param object Objeto o Array
     * @returns string
     */
    public static arrayObjectToJSONString(object: Object | Array<Object>): string {
        return JSON.stringify(object);
    }
    /**
     * Método que retorna el path para trabajar con los servicios PHP
     */
  /*  public static getServer(): string {
        const url = window.location.href;
        if (url.indexOf('web') === -1) {
            return SiapConfigDefault.PATH_SERVICES; /*Este path puede cambiar en desarrollo
        } else {
            const partes = url.split('/web/', 2);
            const carpeta = partes[1].split('/', 1);
            const http = url.split('//', 1);
            return http[0] + '//' + window.location.hostname + '/web/' + carpeta[0] + '/';
        }
    }*/
    /**
     *Convierte una fecha de tipo date a string
     *@param fecha debe tener el formato "Mon Jun 20 2016 00:00:00 GMT-0400 (Hora estándar oeste, Sudamérica)"
     *@param sw 1 =  sw=1 retorna fecha YYYY-MM-DD,
     *			     sw=2 retorna fecha normal DD-MM-YYYY
     **/
    public static dateToString(fecha, sw?): string {
        if (this.empty(sw)) {
            sw = 1;
        }
        const fecha_aux = new Date(fecha);
        if (isNaN(fecha_aux.getDate())) {
            return '0000-00-00';
        } else {
            const dia = fecha_aux.getDate() < 10 ? ('0' + fecha_aux.getDate()) : fecha_aux.getDate();
            const mes = (fecha_aux.getMonth() + 1) < 10 ? '0' + (fecha_aux.getMonth() + 1) : (fecha_aux.getMonth() + 1);
            switch (sw) {
                case 1: return fecha_aux.getFullYear() + '-' + mes + '-' + dia;
                case 2: return dia + '-' + mes + '-' + fecha_aux.getFullYear();
            }
        }
    }
    public static stringToDate(str): Object {
        if (this.empty(str)) {
            return {};
        }
        str = this.convertirFecha(str, 1);
        const arr = str.split('-');
        let dia = -1, anio = -1;
        const mes = parseInt(arr[1], 10);
        if (parseInt(arr[0], 10) < 32) {
            dia = parseInt(arr[0], 10);
            anio = parseInt(arr[2], 10);
        } else {
            dia = parseInt(arr[2], 10);
            anio = parseInt(arr[0], 10);
        }
        return new Date(anio, mes - 1, dia);
    }
    /**
     * Verifica si una variable está vacia
     * @param variable
     * @returns true si esta vacio
     */
    public static empty(variable): boolean {
        const undef = '', key = '', len = '';
        const emptyValues = [undefined, undef, null, false, 'false', 0, '', '0'];
        for (let i = 0; i < emptyValues.length; i++) {
            if (variable === emptyValues[i]) {
                return true;
            }
            if (typeof variable === 'undefined') {
                return true;
            }
        }
        return false;
    }
    /**
     * Cambia el formato de la fecha
     * @param str_fecha : fecha a modificar
     * @param sw        : sw=1 retorna fecha YYYY-MM-DD,
     * 					  sw=2 retorna fecha normal DD-MM-YYYY
     * 					  default sw=1
     * @return string
     **/
    public static convertirFecha(str_fecha, sw?): string {
        if (this.empty(sw)) {
            sw = 1;
        }
        str_fecha = str_fecha.replace(/\//g, '-');
        const arr = str_fecha.split('-');
        let dia = -1;
        let anio = -1;
        const mes = parseInt(arr[1], 10);
        if (parseInt(arr[0], 10) < 32) {
            dia = parseInt(arr[0], 10);
            anio = parseInt(arr[2], 10);
        } else {
            dia = parseInt(arr[2], 10);
            anio = parseInt(arr[0], 10);
        }
        switch (sw) {
            case 1: return anio + '-' + (mes < 10 ? '0' + mes : mes) + '-' + (dia < 10 ? '0' + dia : dia);
            case 2: return (dia < 10 ? '0' + dia : dia) + '-' + (mes < 10 ? '0' + mes : mes) + '-' + anio;
        }
        return anio + '-' + (mes < 10 ? '0' + mes : mes) + '-' + (dia < 10 ? '0' + dia : dia);
    }
    /**
     * Cierra un programa
     * @param obj_datos Objeto que contiene los datos de la ventana que se esta cerrando
     */
    public static closeWindow(obj_datos?) {
        // window.close();
        window.history.go(-1); // Esto se usará cuando se use solo angular como SPA
    }
    /**
     * Abre una nueva ventana (Normalmente es para en impresiones)
     * @param path Dirección donde se encuentra el archivo para abrir
     * @param blank true: abre la ventana en una nueva pestaña, false: abrea la ventana en una nueva ventana  (DEFAULT: true)
     * @param nombre Nombre del archivo
     * @param strdata
     */
    public static abrirVentana(path: string, blank?: boolean, nombre?: string, strdata?: any) {
        // window.open(dato,nombre,strdata);
        blank = blank === undefined ? true : blank;
        if (blank) {
            window.open(path, '_blank', '');
        } else {
            window.open(path, '', 'toolbar=no,status=no,menubar=no,scrollbars=yes,resizable=yes,width=null,height=null,top=null,left=null');
        }
    }
    /**
     * Abre una ventana de impresión (Por el momento exporta el archivo)
     * @param path Dirección del archivo que se quiere imprimir
     */
   /* public static imprimir(dataPrint: DataPrint) {
        if (dataPrint.nombre) {
            let blank = true;
            if (dataPrint.config['IMPABR']) {
                // tslint:disable-next-line: triple-equals
                if (dataPrint.config['IMPABR'] == 2) {
                    blank = false;
                }
            }
            if (dataPrint.format === 'xls') {
                blank = true;
            }
            Tools.abrirVentana(Tools.getServer() + SiapConfigDefault.FILE_IMPRESIONES + dataPrint.nombre, blank);
        }
    }*/
    /**
     * Copia las propiedades de un objeto
     * @param object objeto con los datos
     */
    public static copyObject(object: Object): any {
        const obj = {};
        // tslint:disable-next-line:forin
        for (const i in object) {
            obj[i] = object[i];
        }
        return obj;
    }

    /**
     * Copia las propiedades de un array
     * @param array
     */
    public static copyArray(array: Array<any>): Array<any> {
        const arr = [];
        array.forEach(row => {
            if (typeof row === 'object') {
                arr.push(Tools.copyObject(row));
            } else {
                arr.push(row);
            }
        });
        return arr;
    }
    /**
     * Calcula el monto del avaluo para un prestamo (caso PRESTAMAS)
     * @author Ludwing
     * @date 2018-11-20
     * @param precioProducto
     * @param cantidad
     * @param peso
     * @param cantidad_piedras
     * @param peso_piedras
     */
    public static calcularAvaluoPorPrestamo(precioProducto: number, cantidad?: number, peso?: number, cantidad_piedras?: number, peso_piedras?: number): number {
        return (((!cantidad ? 0 : cantidad) * (!peso ? 0 : peso)) - ((!cantidad_piedras ? 0 : cantidad_piedras) * (!peso_piedras ? 0 : peso_piedras))) * precioProducto;
    }
    /**
     * Calcula el monto del prestamo (caso PRESTAMAS)
     * @author Ludwing
     * @date 2019-04-24
     * @param monto
     * @param porcentajePrestamo: numero mayor a cero 1%, 10%, 20%, etc
     */
    public static calcularPrestamo(monto: number, porcentajePrestamo: number): number {
        return (monto * (porcentajePrestamo / 100));
    }
    /**
     * Calcula el monto del prestamo maximo (caso PRESTAMAS)
     * @author Ludwing
     * @date 2019-04-24
     * @param monto
     * @param porcentajePrestamo: numero mayor a cero 1%, 10%, 20%, etc
     * @param porcentajeNegociacion: numero mayor a cero 1%, 10%, 20%, etc
     */
    public static calcularPrestamoMaximo(monto: number, porcentajePrestamo: number, porcentajeNegociacion: number): number {
        // return (monto * (porcentajePrestamo / 100)) + (monto * (porcentajePrestamo / 100) * (porcentajeNegociacion / 100));
        return (monto * (porcentajePrestamo / 100)) * (1 + (porcentajeNegociacion / 100));
    }
    /**
     * Redondea un número (Normalmente se utiliza cuando se quiere redondear desde Html)
     * @author Josue
     * @date 2018-08-10
     * @param numero
     * @param decimales
     * @returns string
     */
    public htmlRedondear(numero: any, decimales: any): string {
        return Tools.redondear(numero, decimales);
    }
}

/**
 * Clase para corregir errores de escritura
 * @author Josue
 * @date 2019-05-30
 */
export class SiapCorrector {
    static corregir(text: string): string {
        // text = text.replace(/almacen/g, 'almacén');
        // text = text.replace(/fué /g, 'fue ');
        // text = text.replace(/impresion/g, 'impresión');
        // text = text.replace(/opcion/g, 'opción');
        // text = text.replace(/exito/g, 'éxito');
        // text = text.replace(/codigo/g, 'código');
        // text = text.replace(/descripcion/g, 'descripción');
        text = text.replace(/sesion/g, 'sesión');
        text = text.replace(/encontro/g, 'encontró');
        // text = text.replace(/envio/g, 'envió');
        text = text.replace(/conexion/g, 'conexión');
        return text;
    }
}
