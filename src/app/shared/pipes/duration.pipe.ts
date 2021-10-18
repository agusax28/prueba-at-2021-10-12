import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Pipe({ name: 'duration' })
export class DurationPipe implements PipeTransform {
  constructor(protected translateService: TranslateService) {}

  transform(value: number): string {
    const hours = Math.floor(value / 60);
    const minutes = Math.floor(value % 60);
    let res = '';
    if (hours != 0) {
      res += `${hours}h`;
    }
    if (minutes != 0) {
      res += ` ${minutes}m`;
    }
    return res;
  }
}
