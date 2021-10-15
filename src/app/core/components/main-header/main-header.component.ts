import { Component, EventEmitter, Output } from '@angular/core';
import { MainHeaderService } from '../../services/main-header.service';

@Component({
  selector: 'app-main-header',
  templateUrl: './main-header.component.html',
  styleUrls: ['./main-header.component.scss']
})
export class MainHeaderComponent {
  @Output() toggleMenu = new EventEmitter();

  constructor(public mainBarData: MainHeaderService) {}

  onMenuClick(): void {
    this.toggleMenu.emit();
  }

  changeLanguage(code: string) {
    localStorage.setItem('locale', code);
    window.location.reload();
  }
}
