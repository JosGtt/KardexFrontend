import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MsgSiapComponent } from './msg-siap.component';

describe('MsgSiapComponent', () => {
  let component: MsgSiapComponent;
  let fixture: ComponentFixture<MsgSiapComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MsgSiapComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MsgSiapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
