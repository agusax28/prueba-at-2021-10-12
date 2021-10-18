import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MaterialModule } from './../material.module';
import { SelectActorsComponent } from './forms/select-actors/select-actors.component';
import { SelectGenreComponent } from './forms/select-genre/select-genre.component';
import { SnackbarComponent } from './snackbar/snackbar.component';
import { DialogConfirmComponent } from './dialog-confirm/dialog-confirm.component';

@NgModule({
  declarations: [SelectActorsComponent, SelectGenreComponent, SnackbarComponent, DialogConfirmComponent],
  imports: [CommonModule, MaterialModule, TranslateModule, ReactiveFormsModule],
  exports: [SelectActorsComponent, SelectGenreComponent]
})
export class ComponentsModule {}
