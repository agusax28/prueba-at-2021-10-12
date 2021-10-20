import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { MainHeaderService } from '../../services/main-header.service';

@Component({
  selector: 'app-main-header',
  templateUrl: './main-header.component.html',
  styleUrls: ['./main-header.component.scss']
})
export class MainHeaderComponent {
  @Output() toggleMenu = new EventEmitter();
  appLang: string = 'es';

  constructor(public mainBarData: MainHeaderService, protected router: Router) {
    this.appLang = localStorage.getItem('locale') ?? 'es';
  }

  onMenuClick(): void {
    this.toggleMenu.emit();
  }

  changeLanguage(code: string) {
    localStorage.setItem('locale', code);
    window.location.reload();
  }

  onBackClick(url: string): void {
    this.router.navigate([url]);
    this.mainBarData.setBack('');
  }
}
