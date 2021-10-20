import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Actor } from 'src/app/features/actors/models/actors.model';
import { Company } from 'src/app/features/companies/models/companies.model';
import { Movie } from '../../../models/movies.model';

@Component({
  selector: 'app-movies-detail-info',
  templateUrl: './movies-detail-info.component.html',
  styleUrls: ['./movies-detail-info.component.scss']
})
export class MoviesDetailInfoComponent {
  @Input() movie!: Movie;
  @Input() actors: Actor[] = [];
  @Input() companies: Company[] = [];
  @Output() editClick = new EventEmitter();
  @Output() deleteClick = new EventEmitter();

  constructor() {}

  /**
   * Returns actor name from id
   * @param id Id actor
   * @returns Name + lastname
   */
  getActorName(id: number | null): string {
    let actor = this.actors.find(a => a.id === Number(id));
    return `${actor?.first_name} ${actor?.last_name}`;
  }

  /**
   * Returns company name from id
   * @param id Id company
   * @returns CompanyName
   */
  getCompanyName(id: number | null): string {
    return this.companies.find(c => c.id === Number(id))?.name ?? '';
  }
}
