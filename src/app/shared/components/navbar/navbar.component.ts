import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { ThemeService } from '../../../core/services/theme.service';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  langService = inject(LanguageService);
  themeService = inject(ThemeService);

  navLabels = {
    DE: {
      home: 'Startseite',
      solutions: 'KI-Lösungen',
      demo: 'Live-Demo',
      contact: 'Kontakt',
      badge: 'Kiel | B2B & Public Sector',
      themeLight: ' 🔆',
      themeDark: ' 🌙 ',
    },

    EN: {
      home: 'Home',
      solutions: 'AI Solutions',
      demo: 'Live Demo',
      contact: 'Contact',
      badge: 'Kiel | B2B & Public Sector',
      themeLight: ' 🔆 ',
      themeDark: ' 🌙 ',
    },
  };
}
