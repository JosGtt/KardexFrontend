import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearDocumentosKardexComponent } from './crear-documentos-kardex.component';

describe('CrearDocumentosKardexComponent', () => {
  let component: CrearDocumentosKardexComponent;
  let fixture: ComponentFixture<CrearDocumentosKardexComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CrearDocumentosKardexComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CrearDocumentosKardexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
