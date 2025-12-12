import { Injectable } from '@angular/core';
// import { SiapHttpService } from '../service/siap-http.service';
// import { OptionMenuToolBar } from '../components/siap-header/siap-header.component';

Injectable();
export interface DataDialog {
    /**
     * Objeto que contiene el codigo almacén siap y tipo del programa
     */
    objSistema: ObjectSistema;
    /**
     * Servicio para acceder al PHP
     */
    // service: SiapHttpService;
    /**
     * Id de la sessión
     */
    idSession: string;
    /**
     * La variable this del programa que se está utilizando
     */
    self?: any;
}
export interface SiapModel {
    title?: string; // Nombre de la pantalla (Default: Nombre del programa)
    ready: boolean; // Para saber si la pantalla esta lista (Default: false)
    idSession: string; // Se asigna por GET (Default: string)
    objSistema: ObjectSistema; // Se asigna por GET (Default: ObjectSistema)
    loading: boolean; // Para mostrar una progress-bar (Default: false)
  //  tbMenu: Array<OptionMenuToolBar>; // StringJSON para el menú superior (Default: Tools.arrayObjectToJSONString([OptionMenuToolBar, OptionMenuToolBar, ...]))
    dataService: DataService;

    initActionsMenu(objMenu): void;
    datosPrograma(): void;
    datosProgramaFn(self: this, re: any): void;
    salir(): void;
}

/**
 * Contiene los datos de la tabla glo_service (Normalmente deberia instanciarse con los datos que se retorna de datosPrograma)
 */
export class DataService {
    id: number;
    codigo: string;
    nombre: string;
    decimales: number;
  }

/**
 * Interface para el objeto objSistema en todos los programas
 */
export interface ObjectSistema {
    codigo: string;
    tipo: number;
}
/**
 * Interface para el menú del toolbar en todo los programas
 */
/*export interface OptionMenuToolBar {
    id: any;
    icon?: any;
    iconSiap?: any;
    title: any;
    disable?: boolean;
}*/
/**
 * Interface para los objetos de tipo link desde PHP
 */
export interface ObjectLinkSiapMessage {
    real_message: string;
    link_message?: string;
    program?: string;
    id_session?: string;
    almacen?: string;
    tipo?: string;
}
/**
 * Interface para los items de un combobox
 */
export interface ItemCombobox {
    data: any;
    label: string;
}
export interface ItemComboboxCargo {
    id: any;
    nom_cargo: string;
}
/**
 * Interface para el objeto objCriterioFechas utilizado en los programas que contengan el componente dateFieldRango
 */
export interface ObjectCriterioFechas {
    desde: string;
    hasta: string;
    sw_criterio: boolean;
}
/**
 * Interface para los items de un dialogo de seleccion multiple (Normalmente se utiliza cuando el cliente quiere imprimir)
 */
export interface DialogSelectionOptionItem {
    id: any;
    descrip: string;
    icon?: string;
}

// Interfaces para el grid
/**
 * Template para el componente SiapGrid y SiapGridSelection
 */
export interface SiapGridTemplate {
    /**
     * Título de la columna
     */
    title: string;
    /**
     * Campo que se mostrará en la columna
     */
    label: string;
    /**
     * Ancho de la columna
     */
    width: string;
    /**
     * Alineación de la columna
     */
    align?: string;
    /**
     * Pequeña descripción de los datos de la columna (Se mostrará en un ToolTip)
     */
    description?: string;
}
/**
 * Template para el componente SiapGrid y SiapGridSelection en el modo mobile
 */
export interface SiapGridTemplateMobile {
    /**
     * Campo que se mostrará en la parte superior izquierda
     */
    LT: string;
    /**
     * Campo que se mostrará en la parte inferior izquierda
     */
    LB: string;
    /**
     * Campo que se mostrará en la parte superior derecha
     */
    RT?: string;
    /**
     * Campo que se mostrará en la parte inferior derecha
     */
    RB?: string;
    /**
     * Etiqueta que irá al lado del campo LB
     */
    LBLabel?: string;
    /**
     * Etiqueta que irá al lado del campo LT
     */
    LTLabel?: string;
    /**
     * Etiqueta que irá al lado del campo RB
     */
    RBLabel?: string;
    /**
     * Etiqueta que irá al lado del campo RT
     */
    RTLabel?: string;
    /*
        Etiqueta Extra para el campo
    */ 
    LTBotomI?: string;
    LTLabelBotomI?: string;
    RTBotomD?: string;
    RTLabelBotomD?: string;
}
/**
 * Template para el componente SiapGridImage y SiapGridSelectionImage
 */
export interface SiapGridImageTemplate {
    /**
     * Ancho de la imagen (Si no se envia nada, el ancho por default es 7em)
     */
    imageWidth?: string;
    /**
     * Define si la imagen sera redonda
     */
    imageRound?: boolean;
    /**
     * URL de la imagen que se mostrará cuando la imagen del item no existe (Si no se le envia nada mostrará la imagen por default)
     */
    imageEmpty?: string;
    /**
     * Alto del item (Si no se envia nada, la altura por default es 7em)
     */
    height?: string;
    /**
     * Datos que se mostrarán en el item
     */
    data: Array<SiapGridImageDataTemplate>;
}
/**
 * Template auxiliar de la interface SiapGridImageTemplate (Para los datos que contendrá el item)
 */
export interface SiapGridImageDataTemplate {
    /**
     * Label que acompaña al dato mostrado
     */
    labelFor: string;
    /**
     * Campo que se mostrará
     */
    label: string;
    /**
     * Texto que se mostrará (Si este atributo tiene algún valor ya no se toma en cuenta el title ni el label)
     */
    text?: string;
}
/**
 * Template para el componente SiapGridInnerbody (Es posible asignar hasta 10 campos por linea en un item del grid)
 */
export interface SiapGridTemplateInner {
    // Nombres de los campos de un determinado objeto del cuál se quiere visualizar los datos
    campo1: string;
    campo2?: string;
    campo3?: string;
    campo4?: string;
    campo5?: string;
    campo6?: string;
    campo7?: string;
    campo8?: string;
    campo9?: string;
    campo10?: string;
    // Etiqueta para mostrar una descripción de lo que representa el campo (Equivale a un labelFor)
    label1?: string;
    label2?: string;
    label3?: string;
    label4?: string;
    label5?: string;
    label6?: string;
    label7?: string;
    label8?: string;
    label9?: string;
    label10?: string;
}
/**
 * Template para el componente SiapGridInnerbody
 */
export interface SiapGridTemplateInnerBody {
    /**
     * Icono del item
     */
    iconDefault?: string;
    /**
     * Campos o nombres de los atributos de un objeto del cuál se mostrarán los datos
     */
    campos: Array<string>;
    /**
     * Forma de separación de los campos del item (Ej: Si el valor es ", " entonces se mostrará "campo1, campo2, ...")
     */
    separator: string;
}
/**
 * Template para las filas que son importantes (Funciona con todos los grids que tengan el parámetro "templateRowImportant")
 */
export interface SiapGridTemplateRowImportant {
    /**
     * Nombre del campo con el que se compara el valor
     */
    campo: string;
    /**
     * Valor que será comparado con los datos del grid
     */
    value: any;
    /**
     * Color de la marca que se mostrará para resaltar el item
     */
    colorMark: string;
    /**
     * Descripción de cada marca
     */
    label: string;
}
/**
 * Rangos para grids
 */
export interface ObjectRango {
    /**
     * Rango inicial (Desde que registro se mostrará en el grid)
     */
    rangoIni: number;
    /**
     * Rango (Cantidad de registros que se quiere mostrar)
     */
    rango: number;
}
/**
 * Variables para las teclas presionadas (Normalmente se usa con el componente SiapHeader para los Hotkeys)
 */
export class SiapKey {
    static CTRL = 'Ctrl';
    static ALT = 'Alt';
    static SHIFT = 'Shift';
    static DELETE = 'Delete';
    static INSERT = 'Insert';
    static RePag = 'PageUp';
    static AvPag = 'PageDown';
    static F1 = 'F1';
    static F2 = 'F2';
    static F3 = 'F3';
    static F4 = 'F4';
    static F5 = 'F5';
    static F6 = 'F6';
    static F7 = 'F7';
    static F8 = 'F8';
    static F9 = 'F9';
    static F10 = 'F10';
    static F11 = 'F11';
    static F12 = 'F12';
}
