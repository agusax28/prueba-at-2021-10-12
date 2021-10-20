import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { AppModule } from './../../../../app.module';
import { MoviesModule } from './../../movies.module';
import { MoviesListComponent } from './movies-list.component';

describe('MoviesListComponent', () => {
  let component: MoviesListComponent;
  let fixture: ComponentFixture<MoviesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MoviesListComponent],
      imports: [AppModule, MoviesModule]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MoviesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('exist button add', () => {
    let btn = fixture.debugElement.query(By.css('.add-button'));
    expect(btn).toBeTruthy();
  });

  it('click button add', () => {
    fixture.detectChanges();
    let btn = fixture.debugElement.query(By.css('.add-button'));

    spyOn(component, 'onAddClick');
    btn.triggerEventHandler('click', null);
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(component.onAddClick).toHaveBeenCalled();
    });
  });

  it('exist movies', () => {
    fixture.detectChanges();
    let cards = fixture.debugElement.queryAll(By.css('card'));
    expect(cards).toBeTruthy();
    fixture.detectChanges();
  });
});
