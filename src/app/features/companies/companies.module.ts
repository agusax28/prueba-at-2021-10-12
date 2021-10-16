import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { CompaniesRoutingModule } from './companies-routing.module';
import { CompaniesListComponent } from './pages/list/companies-list.component';

@NgModule({
  declarations: [CompaniesListComponent],
  imports: [CommonModule, CompaniesRoutingModule, SharedModule]
})
export class CompaniesModule {}
