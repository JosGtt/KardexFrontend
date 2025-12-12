import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SiapNotificationComponent } from './siap-notification.component';

describe('SiapNotificationComponent', () => {
  let component: SiapNotificationComponent;
  let fixture: ComponentFixture<SiapNotificationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SiapNotificationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SiapNotificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
