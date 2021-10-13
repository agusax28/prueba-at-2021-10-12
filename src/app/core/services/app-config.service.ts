import { Injectable } from '@angular/core';

interface AppConfig {
  env: {
    name: string;
    version: string;
    api: string;
  };
  language: {
    default: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  private configuration: AppConfig = {
    env: {
      name: 'Prueba Técnica Angular',
      version: '0.0.1',
      api: 'http://localhost:3000'
    },
    language: {
      default: 'es'
    }
  };

  getApi(): string {
    return this.configuration.env.api;
  }

  getLang(): string {
    return this.configuration.language.default || 'es';
  }
}
