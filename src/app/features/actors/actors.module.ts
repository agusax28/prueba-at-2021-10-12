import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { ActorsRoutingModule } from './actors-routing.module';
import { ActorsListComponent } from './pages/list/actors-list.component';
import { ActorsService } from './services/actors.service';

@NgModule({
  declarations: [ActorsListComponent],
  imports: [CommonModule, ActorsRoutingModule, SharedModule],
  providers: [ActorsService]
})
export class ActorsModule {}
