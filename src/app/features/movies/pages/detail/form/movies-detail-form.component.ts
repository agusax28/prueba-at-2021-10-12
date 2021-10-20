import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Actor } from 'src/app/features/actors/models/actors.model';
import { Company } from 'src/app/features/companies/models/companies.model';
import { SelectField } from 'src/app/shared/models/select.model';
import { Movie } from '../../../models/movies.model';

@Component({
  selector: 'app-movies-detail-form',
  templateUrl: './movies-detail-form.component.html',
  styleUrls: ['./movies-detail-form.component.scss']
})
export class MoviesDetailFormComponent implements OnInit {
  @Input() isNew: boolean = false;
  @Input() isEdit: boolean = false;
  @Input() movie!: Movie;
  @Input() actors: Actor[] = [];
  @Input() companies: Company[] = [];
  @Output() cancelClick = new EventEmitter();
  @Output() saveClick = new EventEmitter();

  fg!: FormGroup;
  actorsOptions: SelectField[] = [];
  companiesOptions: SelectField[] = [];

  constructor() {}

  ngOnInit(): void {
    this.fg = this.buildFormGroup();
    this.fillOptions();
    this.fg.patchValue(this.movie);
    if (this.movie.id) {
      let companyId = this.companies.find(c =>
        c.movies.find(id => id === this.movie.id)
      )?.id;
      this.fg.get('company')?.setValue(companyId);
    }
  }

  /**
   * Returns form control from form control name
   * @param controlName Form control name
   * @returns FormControl
   */
  getFormControl(controlName: string): FormControl {
    return this.fg.get(controlName) as FormControl;
  }

  /**
   * Returns movie after form complete
   * @returns Form movie
   */
  getValue(): Movie {
    let movie: Movie = {
      id: this.movie.id ?? null,
      title: this.fg.get('title')?.value,
      poster: this.fg.get('poster')?.value,
      genre: this.fg.get('genre')?.value,
      year: this.fg.get('year')?.value,
      duration: this.fg.get('duration')?.value,
      imdbRating: this.fg.get('imdbRating')?.value,
      actors: this.fg.get('actors')?.value,
      company: this.fg.get('company')?.value
    };
    return movie;
  }

  /**
   * Build and returns formgroup
   * @returns FormGroup
   */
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

  /**
   * Fill options arrays to use in selects
   */
  protected fillOptions(): void {
    this.actorsOptions = this.actors.map(a => ({
      label: `${a.first_name} ${a.last_name}`,
      value: a.id
    }));

    this.companiesOptions = this.companies.map(c => ({
      label: c.name,
      value: c.id
    }));
  }
}
