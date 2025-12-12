import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearTablaDocumentosKardexComponent } from './crear-tabla-documentos-kardex.component';

describe('CrearTablaDocumentosKardexComponent', () => {
  let component: CrearTablaDocumentosKardexComponent;
  let fixture: ComponentFixture<CrearTablaDocumentosKardexComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CrearTablaDocumentosKardexComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CrearTablaDocumentosKardexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
