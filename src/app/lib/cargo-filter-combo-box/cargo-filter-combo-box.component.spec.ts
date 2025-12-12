import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CargoFilterComboBoxComponent } from './cargo-filter-combo-box.component';

describe('CargoFilterComboBoxComponent', () => {
  let component: CargoFilterComboBoxComponent;
  let fixture: ComponentFixture<CargoFilterComboBoxComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CargoFilterComboBoxComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CargoFilterComboBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
