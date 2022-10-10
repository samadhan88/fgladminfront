import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NotifyWdrComponent } from './notify-wdr.component';

describe('NotifyWdrComponent', () => {
  let component: NotifyWdrComponent;
  let fixture: ComponentFixture<NotifyWdrComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NotifyWdrComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NotifyWdrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
