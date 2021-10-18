import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { Component, Input, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { MatChipInputEvent } from '@angular/material/chips';

@Component({
  selector: 'app-select-genre',
  templateUrl: './select-genre.component.html',
  styleUrls: ['./select-genre.component.scss']
})
export class SelectGenreComponent implements OnInit {
  @Input() formControl: FormControl = new FormControl([], Validators.required);

  selectable = true;
  removable = true;
  addOnBlur = true;
  readonly separatorKeysCodes = [ENTER, COMMA] as const;
  genres: string[] = [];

  constructor() {}

  ngOnInit(): void {
    this.genres = this.formControl.value;
  }

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    if (value) {
      this.genres.push(value);
    }
    event.chipInput!.clear();
    this.formControl.setValue(this.genres);
  }

  remove(value: string): void {
    const index = this.genres.indexOf(value);

    if (index >= 0) {
      this.genres.splice(index, 1);
    }
    this.formControl.setValue(this.genres);
  }
}
