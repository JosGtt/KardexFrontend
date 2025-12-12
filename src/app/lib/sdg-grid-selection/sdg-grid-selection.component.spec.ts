import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SdgGridSelectionComponent } from './sdg-grid-selection.component';

describe('SdgGridSelectionComponent', () => {
  let component: SdgGridSelectionComponent;
  let fixture: ComponentFixture<SdgGridSelectionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SdgGridSelectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SdgGridSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
