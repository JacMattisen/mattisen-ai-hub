import { Injectable, signal } from '@angular/core';

export type Language = 'DE' | 'EN';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  //signal ele guarda o valor atual do idioma, quando muda avisa os componentes que estão escutando essa mudança

  currentLang = signal<Language>('DE');

  toggleLang(): void {
    this.currentLang.set(this.currentLang() === 'DE' ? 'EN' : 'DE');
  }

  setLanguage(lang: Language): void {
    this.currentLang.set(lang);
  }
}
