import { Component, OnInit, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { Tools } from '../../tool/tools';
import { SiapGridTemplate, SiapGridTemplateMobile, ObjectRango } from '../../tool/siap-model';
import { SiapAnimationGridFadeIn } from '../../tool/siap.animation';
@Component({
  selector: 'app-sdg-grid-selection',
  templateUrl: './sdg-grid-selection.component.html',
  styleUrls: ['./sdg-grid-selection.component.css'],
  animations: [SiapAnimationGridFadeIn]
})
export class SdgGridSelectionComponent implements OnInit {

  public loading = false;
  public verMas = false;
  
  // Se añadio filtro con PIPE
  // @Input() filterPost = '';

  @Input() objRango: ObjectRango = null;
  @Input() template: Array<SiapGridTemplate> = []; // Template del grid (Columnas y definición de campos)
  @Input() templateMobile: SiapGridTemplateMobile; // Definición de campos para la vista mobile
  @Input() model: Array<any> = []; // Array de objetos que contienen los datos que serán mostrados
  @Input() itemsSelect: Array<any> = []; // Array de items seleccionados (OJO Aún esta pendiente, debe utilizar el método getSelectedItem() hasta que se revise)
  @Input() multiSelect = true; // Define si el grid tendrá selección multiple
  @Input() height = '100%'; // Altura del grid (Default 100%)
  @Input() filter = ''; // input (txtBuscar.value) o variable de tipo string que contendrá los datos que se quiere filtrar
  @Input() templateFilter: Array<string> = []; // Array de campos con los que se realizará el filtrado en tiempo real
  @Input() selectionInstant = false; // Selección Instantánea (Realiza una acción al momento de hacer click en un item)
  @Input() titlesExtra = []; // titulos extra que se quiere mostrar arriba del grid principal
  @Output() actionSelectionInstant = new EventEmitter(); // Evento de la seleccion instantánea
  @Output() actionClickVerMas = new EventEmitter(); // Evento al presionar el botón "ver más" (Cuando se utilizan rangos)
  //public tools = new Tools();
  public tools = new Tools();
  constructor() { }

  ngOnInit(): void {
    if (this.template === undefined || this.template.length === 0) {
      console.error('SiapGrid: El parámetro template se encuentra vacio');
      return;
    }
    if (this.templateMobile === undefined) {
      console.error('SiapGrid: El parámetro templateMobile se encuentra vacio');
      return;
    }
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes.multiSelect) { // Esto es para que se limpie si la opcion multiSelect es cambiada desde el componente que lo llama
      if (this.itemsSelect.length > 1) {
        this.itemsSelect = [this.itemsSelect[0]];
      }
    }
  }
  public buscar(row) {
    if (Tools.empty(this.filter)) { // Si no se asigna un valor a la variable filter entonces no realiza ninguna acción
      return true;
    }
    let encontrado = false;
    if (this.templateFilter.length > 0) {
      this.templateFilter.forEach(filt => {
        if ((this.filter !== '' && ((row[filt].toLowerCase().indexOf(this.filter.toLowerCase()) !== -1)))) {
          encontrado = true;
        }
      });
    } else { // Si no se envia el templateFilter entonces se toma por default todos los campos
      if ((this.filter !== '' && ((Tools.arrayObjectToJSONString(row).toLowerCase().indexOf(this.filter.toLowerCase()) !== -1)))) {
        encontrado = true;
      }
    }
    return encontrado;
  }
  public getSelectedItem(): Array<any> {
    return this.itemsSelect;
  }
  public onSelectionChangeList(event): void {
    if (!this.multiSelect) {
      this.itemsSelect = [];
      this.itemsSelect = [event.option.value];
    } if (this.selectionInstant) {
      this.actionSelectionInstant.emit(this.itemsSelect[0]);
      this.limpiar();
    }
  }
  
  public limpiar(): void {
    this.model = [];
  }
  public cargarXRango() {
    this.actionClickVerMas.emit(this.objRango);
  }
}
