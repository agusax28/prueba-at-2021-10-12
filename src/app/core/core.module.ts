import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { MainHeaderComponent } from './components/main-header/main-header.component';
import { MainMenuComponent } from './components/main-menu/main-menu.component';

@NgModule({
  declarations: [MainHeaderComponent, MainMenuComponent],
  imports: [CommonModule, SharedModule],
  exports: [MainHeaderComponent, MainMenuComponent]
})
export class CoreModule {}
