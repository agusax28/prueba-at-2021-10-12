import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { combineLatest, iif, Observable, of, throwError } from 'rxjs';
import { catchError, concatMap, mergeMap, tap } from 'rxjs/operators';
import { MainHeaderService } from 'src/app/core/services/main-header.service';
import { Actor } from 'src/app/features/actors/models/actors.model';
import { DialogConfirmComponent } from 'src/app/shared/components/dialog-confirm/dialog-confirm.component';
import { MoviesService } from '../../services/movies.service';
import { SnackbarService } from './../../../../core/services/snackbar.service';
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
  readMovie!: Movie;
  fg!: FormGroup;
  actorsOptions: SelectField[] = [];
  companiesOptions: SelectField[] = [];
  actors: Actor[] = [];
  companies: Company[] = [];

  //Objects to update
  updatedCompany!: Company;

  constructor(
    protected mainHeaderService: MainHeaderService,
    protected moviesService: MoviesService,
    protected actorsService: ActorsService,
    protected companiesService: CompaniesService,
    private spinner: NgxSpinnerService,
    private route: ActivatedRoute,
    private snackbar: SnackbarService,
    private router: Router,
    private dialog: MatDialog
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
      this.snackbar.openSnackBar('movies.saved.error');
      return;
    }

    if (this.fg.dirty && this.fg.valid) {
      let movie = this.getValue();
      this.spinner.show();
      this.moviesService
        .save(this.getValue())
        .pipe(
          catchError(error => {
            this.snackbar.openSnackBar('movies.saved.error');
            return throwError(error);
          }),
          concatMap((movie: Movie) => {
            this.movieId = movie.id;
            if (!this.updatedCompany.movies.find(c => c === movie.id)) {
              this.updatedCompany.movies.push(movie.id ?? 0);
            }
            return this.companiesService.save(this.updatedCompany);
          }),
          tap(_ => {
            this.spinner.hide();
            this.snackbar.openSnackBar('movies.saved');
            this.router.navigate([`/movies/${this.movieId}`]);
          })
        )
        .subscribe();
    }
  }

  getFormControl(controlName: string): FormControl {
    return this.fg.get(controlName) as FormControl;
  }

  onDeleteClick(id: number | null) {
    this.dialog
      .open(DialogConfirmComponent, {
        data: { title: 'movies.delete.confirm' }
      })
      .afterClosed()
      .subscribe((confirm: Boolean) => {
        if (confirm) {
          this.spinner.show();
          this.moviesService
            .delete(Number(id))
            .pipe(
              catchError(error => {
                this.spinner.hide();
                return throwError(error);
              }),
              tap(res => {
                this.spinner.hide();
                this.mainHeaderService.setBack('');
                this.router.navigate(['/movies']);
              })
            )
            .subscribe();
        }
      });
  }

  protected buildFormGroup(): FormGroup {
    return new FormGroup({
      title: new FormControl(null, [Validators.required]),
      poster: new FormControl(null),
      genre: new FormControl([]),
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
      tap((movie: Movie) => {
        this.readMovie = movie;
        this.fg.patchValue(movie);
      })
    );
  }

  protected getActors(): Observable<Actor[]> {
    return this.actorsService.getAll().pipe(
      tap((actors: Actor[]) => {
        this.actors = actors;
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

  /**
   * Returns movie after form complete
   * @returns Form movie
   */
  protected getValue(): Movie {
    this.updatedCompany =
      this.companies.find(c => c.id === this.fg.get('company')?.value) ??
      ({} as Company);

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
