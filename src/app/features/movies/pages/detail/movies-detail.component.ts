import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { combineLatest, iif, Observable, of } from 'rxjs';
import { mergeMap, tap } from 'rxjs/operators';
import { MainHeaderService } from 'src/app/core/services/main-header.service';
import { Actor } from 'src/app/features/actors/models/actors.model';
import { MoviesService } from '../../services/movies.service';
import { SelectField } from './../../../../shared/models/select.model';
import { ActorsService } from './../../../actors/services/actors.service';
import { Company } from './../../../companies/models/companies.model';
import { CompaniesService } from './../../../companies/services/companies.service';
import { Movie } from './../../models/movies.model';

@Component({
  selector: 'app-movies-detail',
  templateUrl: './movies-detail.component.html',
  styleUrls: ['./movies-detail.component.scss'],
  providers: [ActorsService, CompaniesService]
})
export class MoviesDetailComponent implements OnInit {
  all$!: Observable<[Movie, Actor[], Company[]]>;

  isNew = false;
  movieId: number | null = null;
  fg!: FormGroup;
  actorsOptions: SelectField[] = [];
  companiesOptions: SelectField[] = [];
  companies: Company[] = [];

  constructor(
    protected mainHeaderService: MainHeaderService,
    protected moviesService: MoviesService,
    protected actorsService: ActorsService,
    protected companiesService: CompaniesService,
    private spinner: NgxSpinnerService,
    private route: ActivatedRoute
  ) {
    this.mainHeaderService.setBack('/movies');
  }

  ngOnInit(): void {
    this.fg = this.buildFormGroup();

    this.all$ = combineLatest([
      this.getMovie(),
      this.getActors(),
      this.getCompanies()
    ]).pipe(
      tap((res: [Movie, Actor[], Company[]]) => {
        this.spinner.hide();

        this.mainHeaderService.setTitle(
          this.isNew ? 'movies.new' : res[0].title
        );
      })
    );
  }

  onSaveClick(): void {
    this.fg.markAllAsTouched();
    if (!this.fg.valid) {
      return;
    }

    if (this.fg.dirty && this.fg.valid) {
      this.spinner.show();
      this.moviesService.save(this.getValue()).subscribe();
    }
  }

  getFormControl(controlName: string): FormControl {
    return this.fg.get(controlName) as FormControl;
  }

  protected buildFormGroup(): FormGroup {
    return new FormGroup({
      title: new FormControl(null, [Validators.required]),
      poster: new FormControl(null, [Validators.required]),
      genre: new FormControl([], [Validators.required]),
      year: new FormControl(null, [Validators.required]),
      duration: new FormControl(null, [Validators.required]),
      imdbRating: new FormControl(null, [Validators.required]),
      actors: new FormControl([], [Validators.required]),
      company: new FormControl(null, [Validators.required])
    });
  }

  protected getMovie(): Observable<Movie> {
    return this.route.params.pipe(
      tap(params => {
        this.spinner.show();
        this.isNew = params.id ? false : true;
        this.movieId = params.id ?? null;
      }),
      mergeMap(params =>
        iif(
          () => this.isNew,
          of({} as Movie),
          this.moviesService.getById(params.id)
        )
      ),
      tap((movie: Movie) => this.fg.patchValue(movie))
    );
  }

  protected getActors(): Observable<Actor[]> {
    return this.actorsService.getAll().pipe(
      tap((actors: Actor[]) => {
        this.actorsOptions = actors.map(a => ({
          label: `${a.first_name} ${a.last_name}`,
          value: a.id
        }));
      })
    );
  }

  protected getCompanies(): Observable<Company[]> {
    return this.companiesService.getAll().pipe(
      tap((companies: Company[]) => {
        this.companies = companies;
        this.companiesOptions = companies.map(c => ({
          label: c.name,
          value: c.id
        }));
      })
    );
  }

  protected getValue(): Movie {
    let movie: Movie = {
      id: this.movieId,
      title: this.fg.get('title')?.value,
      poster: this.fg.get('poster')?.value,
      genre: this.fg.get('genre')?.value,
      year: this.fg.get('year')?.value,
      duration: this.fg.get('duration')?.value,
      imdbRating: this.fg.get('imdbRating')?.value,
      actors: this.fg.get('actors')?.value
    };
    return movie;
  }
}
