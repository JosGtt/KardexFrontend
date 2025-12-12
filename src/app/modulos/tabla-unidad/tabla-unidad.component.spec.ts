import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaUnidadComponent } from './tabla-unidad.component';

describe('TablaUnidadComponent', () => {
  let component: TablaUnidadComponent;
  let fixture: ComponentFixture<TablaUnidadComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TablaUnidadComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TablaUnidadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
