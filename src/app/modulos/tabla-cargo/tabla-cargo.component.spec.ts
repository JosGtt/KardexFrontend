import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaCargoComponent } from './tabla-cargo.component';

describe('TablaCargoComponent', () => {
  let component: TablaCargoComponent;
  let fixture: ComponentFixture<TablaCargoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TablaCargoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TablaCargoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
