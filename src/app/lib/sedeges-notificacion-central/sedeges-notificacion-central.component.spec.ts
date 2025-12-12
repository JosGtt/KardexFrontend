import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SedegesNotificacionCentralComponent } from './sedeges-notificacion-central.component';

describe('SedegesNotificacionCentralComponent', () => {
  let component: SedegesNotificacionCentralComponent;
  let fixture: ComponentFixture<SedegesNotificacionCentralComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SedegesNotificacionCentralComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SedegesNotificacionCentralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
