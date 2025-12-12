import { Component, OnInit, Input, EventEmitter, Output, ViewChild, SimpleChanges } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { ObjectRango, ObjectSistema } from 'src/app/tool/siap-model';
import { MatSelect } from '@angular/material/select';
import { MatDialog } from '@angular/material/dialog';
import { startWith, map } from 'rxjs/operators';
import { Tools } from 'src/app/tool/tools';

class Cargo {
  id: number = null;
  nom_cargo = '';
}
@Component({
  selector: 'app-cargo-filter-combo-box',
  templateUrl: './cargo-filter-combo-box.component.html',
  styleUrls: ['./cargo-filter-combo-box.component.css']
})
export class CargoFilterComboBoxComponent implements OnInit {

  public fcTextFilter: FormControl = new FormControl();
  public arrPersona: Array<any> = [];

  // public arrCargo = [{id:1, cargo: 'Encargado de sistemas'}, {id:1, cargo: 'Jefe de Activos Fijos'}];
  // public arrCargo: Cargo = {id: null, nom_cargo: ''}; 
  public arrCargo =  new Array<Cargo>();
  
  public obsFiltroPersona: Observable<any[]>;
  public ngmPersona: number;
  public loading = false;
  // public objRango: ObjectRango = {rango: 20, rangoIni: 0};
  public maxItemsPersona = 0;
  public objPersonaSelect: Cargo;
  // TODO comment_Sergio on 2021-04-11: Verificar cuando se limpia el valor desde un formulario 
  // (Desde la segunda vez deja de validar el campo)
  @Input() idSession: string;
  @Input() objSistema: ObjectSistema; // Por el momento no se va utilizar ya que no esta habilitado en la base de datos
  @Input() serviceName: string;
  @Input() modelFilter = []; // Array de campos con los que se realizará el filtro
  @Input() width = '100%';
  @Input() personaTipo = null; // Por default es de tipo persona (Verificar la tabla glo_persona_tipo para saber que id utilizar)
  @Input() placeholder: string; // Si no se envia este campo, busca en la base de datos y muestra el correspondiente con la variable personaTipo
  @Input() image = false;
  @Input() required = false;
  @Input() swfilterAutomatic = false; // Define si el filtro será instantaneamente en la misma lista (Al momento de escribir en el input de filtro)
  @Input() appearance = '';
  @Input() buttonAdd = false; // Muestra un boton para adicionar una nueva persona
  @Input() disabled = false;
  @Input() swModoVista = false; // Cuando es true entonces ya no se muestra el combo sino solo la vista del cliente
  @Input() moreOptions = false; // Muestra más opciones que pueden utilizarce con el cliente seleccionado
  @Output() actionButtonAdd = new EventEmitter();
  @ViewChild('cmptPersonaFilter') cbxPersona: MatSelect;
  
 // Para Habilitar las imagenes 

 // @ViewChild('imageCombobox') imageCombobox: SiapImagePreload;
 // @ViewChild('imageModoVista') imageModoVista: SiapImagePreload;
  
  constructor(public dialog: MatDialog) { }

  ngOnInit(): void {
    if (this.placeholder) { // Si el campo placeholder tiene un valor asignado entonces ya no se busca en la DB
      this.cargar();
    } else {
      this.datosComponent();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.personaTipo && !changes.personaTipo.firstChange && changes.personaTipo.previousValue) {
      this.arrCargo = [];
      this.ngmPersona = null;
      this.objPersonaSelect = null;
      // Se cargara a futuro una imagen
      // this.loadImage();
      this.datosComponent(); // Se vuelve a cargar porque si cambia el tipo tambien cambia el placeholder y otros datos
    }
  }

  datosComponent(){
    this.arrCargo.push({id:1,nom_cargo:'Jefe de Sistemas'});
    this.arrCargo.push({id:1,nom_cargo:'Jefe de Activos Fijos'});
    this.arrCargo.push({id:1,nom_cargo:'Jefe de comunicacion'});
  }

  cargar(swLimpiar?: boolean): void{
    if (swLimpiar) {
      this.arrCargo = [];
    }
    //this.arrCargo = [];
    this.arrCargo.push({id:1,nom_cargo:'Jefe de Sistemas'});
    this.arrCargo.push({id:1,nom_cargo:'Jefe de Activos Fijos'});
    this.arrCargo.push({id:1,nom_cargo:'Jefe de comunicacion'});

    this.obsFiltroPersona = this.fcTextFilter.valueChanges.pipe(
      startWith(''),
      map(textFilter => this.swfilterAutomatic && textFilter ? Tools.filterInArray(textFilter as string, this.arrCargo, this.modelFilter) : this.arrCargo.slice())
    );
  }


  public cbxPersonaClick() {
    if (!this.ngmPersona && this.arrPersona.length === 0) {
      this.cargar(true);
    }
  }

  /**
   * Retorna todos los registros que contiene el combobox
   */
  public getModel(): Array<Cargo> {
    return this.arrCargo;
  }

  onChange: (_: any) => void = (_: any) => {};
  onTouched: () => void = () => {};


  // Verificar que hace despues 
  updateChanges() {
    this.objPersonaSelect = Tools.cbxGetItemForDialogCargo(this.arrCargo, this.ngmPersona, 'id');
    // this.loadImage();
    this.onChange(this.ngmPersona);
  }



}
