import { Component, Input, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { SelectField } from './../../../models/select.model';

@Component({
  selector: 'app-select-actors',
  templateUrl: './select-actors.component.html',
  styleUrls: ['./select-actors.component.scss']
})
export class SelectActorsComponent implements OnInit {
  @Input() actorsOption: SelectField[] = [];
  @Input() formControl: FormControl = new FormControl([], Validators.required);
  chipsValues: string[] = [];

  constructor() {}

  ngOnInit(): void {}

  onChangeValue(values: number[]): void {
    console.log(values);
  }

  getActorName(id: number): string {
    return this.actorsOption.find(a => a.value === id)?.label ?? '';
  }
}
