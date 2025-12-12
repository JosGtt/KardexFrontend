import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaKardexRetiradosComponent } from './tabla-kardex-retirados.component';

describe('TablaKardexRetiradosComponent', () => {
  let component: TablaKardexRetiradosComponent;
  let fixture: ComponentFixture<TablaKardexRetiradosComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TablaKardexRetiradosComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TablaKardexRetiradosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
