import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectActorsComponent } from './select-actors.component';

describe('SelectActorsComponent', () => {
  let component: SelectActorsComponent;
  let fixture: ComponentFixture<SelectActorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectActorsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectActorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
