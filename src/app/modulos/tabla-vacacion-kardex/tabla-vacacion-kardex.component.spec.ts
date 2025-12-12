import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaVacacionKardexComponent } from './tabla-vacacion-kardex.component';

describe('TablaVacacionKardexComponent', () => {
  let component: TablaVacacionKardexComponent;
  let fixture: ComponentFixture<TablaVacacionKardexComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TablaVacacionKardexComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TablaVacacionKardexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
