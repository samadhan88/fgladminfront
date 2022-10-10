import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NotifyDepComponent } from './notify-dep.component';

describe('NotifyDepComponent', () => {
  let component: NotifyDepComponent;
  let fixture: ComponentFixture<NotifyDepComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NotifyDepComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NotifyDepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
