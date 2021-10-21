import { AfterViewChecked, Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import {
  BehaviorSubject,
  combineLatest,
  iif,
  Observable,
  of,
  throwError
} from 'rxjs';
import { catchError, map, mergeMap, tap } from 'rxjs/operators';
import { DirtyComponent } from 'src/app/core/guards/dirty.guard';
import { MainHeaderService } from 'src/app/core/services/main-header.service';
import { Actor } from 'src/app/features/actors/models/actors.model';
import { DialogConfirmComponent } from 'src/app/shared/components/dialog-confirm/dialog-confirm.component';
import { MoviesService } from '../../services/movies.service';
import { SnackbarService } from './../../../../core/services/snackbar.service';
import { ActorsService } from './../../../actors/services/actors.service';
import { Company } from './../../../companies/models/companies.model';
import { CompaniesService } from './../../../companies/services/companies.service';
import { Movie } from './../../models/movies.model';
import { MoviesDetailFormComponent } from './form/movies-detail-form.component';

@Component({
  selector: 'app-movies-detail',
  templateUrl: './movies-detail.component.html',
  styleUrls: ['./movies-detail.component.scss'],
  providers: [ActorsService, CompaniesService]
})
export class MoviesDetailComponent
  implements OnInit, AfterViewChecked, DirtyComponent
{
  refresh$: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  all$!: Observable<{ movie: Movie; actors: Actor[]; companies: Company[] }>;
  isNew = false;
  isEdit = false;
  isDirty = false;
  initialMovie!: Movie;
  @ViewChild('form') form!: MoviesDetailFormComponent;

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
    this.all$ = combineLatest([
      this.getMovie(),
      this.actorsService.getAll(),
      this.companiesService.getAll(),
      this.refresh$.asObservable()
    ]).pipe(
      map((res: [Movie, Actor[], Company[], any]) => {
        this.spinner.hide();
        this.mainHeaderService.setTitle(
          this.isNew ? 'movies.new' : res[0].title
        );
        this.initialMovie = res[0];
        return {
          movie: res[0],
          actors: res[1],
          companies: res[2]
        };
      })
    );
  }

  ngAfterViewChecked() {
    if (this.form?.fg) {
      this.isDirty = this.form.fg.dirty;
    }
  }

  canDeactivate(): boolean {
    return this.isDirty;
  }

  /**
   * Save a movie.
   * To reduce the number of requests with a large number of users,
   * the update of actor and company tables should be done in BackEnd with a simple query.
   * @param id Movie id
   */
  onSaveClick(): void {
    const fg = this.form.fg;
    fg.markAllAsTouched();

    if (!fg.valid) {
      this.snackbar.openSnackBar('movies.saved.error');
      return;
    }
    if (fg.dirty && fg.valid) {
      this.spinner.show();
      this.moviesService
        .save(this.form.getValue())
        .pipe(
          catchError(error => {
            this.spinner.hide();
            this.snackbar.openSnackBar('movies.saved.error');
            return throwError(error);
          }),
          tap((movie: Movie) => {
            this.spinner.hide();
            this.isEdit = false;
            this.isDirty = false;
            this.snackbar.openSnackBar('movies.saved');
            this.router.navigate([`/movies/${movie.id}`]);
            this.refresh$.next(null);
          })
        )
        .subscribe();
    }
  }

  /**
   * Cancel editor mode
   */
  onCancelClick(): void {
    const fg = this.form.fg;
    if (!fg.dirty) {
      if (this.isNew) {
        this.router.navigate(['/movies']);
      } else {
        this.isEdit = false;
      }
    } else {
      this.dialog
        .open(DialogConfirmComponent, {
          data: { message: 'movies.cancel.message' }
        })
        .afterClosed()
        .subscribe((confirm: Boolean) => {
          if (confirm) {
            if (this.isNew) {
              this.router.navigate(['/movies']);
            } else {
              this.isEdit = false;
              this.form.fg.patchValue(this.initialMovie);
              this.isDirty = false;
              this.refresh$.next(null);
            }
          }
        });
    }
  }

  onEditClick(): void {
    this.isEdit = true;
  }

  /**
   * Delete a movie from id.
   * To reduce the number of requests with a large number of users,
   * the update of actor and company tables should be done in BackEnd with a simple query.
   * @param id Movie id
   */
  onDeleteClick(id: number | null) {
    this.dialog
      .open(DialogConfirmComponent, {
        data: { title: 'movies.delete.confirm' }
      })
      .afterClosed()
      .pipe(
        mergeMap((confirm: boolean) => {
          if (confirm) {
            this.spinner.show();
          }
          return this.moviesService.delete(Number(id)).pipe(
            tap(() => {
              this.spinner.hide();
              this.mainHeaderService.setBack('');
              this.router.navigate(['/movies']);
            })
          );
        })
      )
      .subscribe();
  }

  /**
   * Get movie from id or empty if new
   * @returns Movie
   */
  protected getMovie(): Observable<Movie> {
    return this.route.params.pipe(
      tap(params => {
        this.spinner.show();
        this.isNew = params.id ? false : true;
      }),
      mergeMap(params =>
        iif(
          () => this.isNew,
          of({} as Movie),
          this.moviesService.getById(params.id)
        )
      )
    );
  }
}
