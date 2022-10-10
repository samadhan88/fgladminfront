import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientProfitLossComponent } from './client-profit-loss.component';

describe('ClientProfitLossComponent', () => {
  let component: ClientProfitLossComponent;
  let fixture: ComponentFixture<ClientProfitLossComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClientProfitLossComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClientProfitLossComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
