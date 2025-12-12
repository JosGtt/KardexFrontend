import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GridSelectionComponent } from './grid-selection.component';

describe('GridSelectionComponent', () => {
  let component: GridSelectionComponent;
  let fixture: ComponentFixture<GridSelectionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GridSelectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GridSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
