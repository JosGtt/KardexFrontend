import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearArchivoKardexComponent } from './crear-archivo-kardex.component';

describe('CrearArchivoKardexComponent', () => {
  let component: CrearArchivoKardexComponent;
  let fixture: ComponentFixture<CrearArchivoKardexComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CrearArchivoKardexComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CrearArchivoKardexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
