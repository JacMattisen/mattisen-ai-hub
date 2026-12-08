import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';

export type TargetSector = 'public' | 'enterprise';

interface SectorCardItem {
  id: TargetSector;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  targetRoute: string;
}

@Component({
  selector: 'app-sector-cards',
  imports: [],
  templateUrl: './sector-cards.component.html',
  styleUrl: './sector-cards.component.scss',
})
export class SectorCardsComponent {
  private langService = inject(LanguageService);
  private router = inject(Router);

  content = computed(() => {
    const lang = this.langService.currentLang();

    if (lang === 'DE') {
      return {
        sectionTitle: 'Zielbranchen & Einsatzszenarien',
        sectionSubtitle:
          'Maßgeschneiderte KI-Workflows für den öffentlichen Sektor in Norddeutschland und mittelständische IT-Teams.',
        cards: [
          {
            id: 'public',
            bagde: 'Öffentlicher Sektor',
            title: 'Kommunen & Behörden',
            description:
              'Digitale Bürgeassistenz für Meldatm, Anträge und Öffungszeiten – mit Fokus auf Datenschutz und Barrierefreiheit.',
            highlights: [
              'DSGVO-konforme Verarbeitung',
              'Entlastung von Bürgerbüros',
              'Geführte Entscheidungsbäume',
            ],
            ctaLabel: 'Szenario öffnen',
            targetRoute: '/solutions',
          },
          {
            id: 'enterprise',
            badge: 'B2B & IT-Operations',
            title: ' Unternehmen & IT-Support',
            description:
              'Schnelle Selbsthilfe für Mitarbeitende bei Onboarding, VPN/Zugriffen, Richtlinien und internen Service-Tickets.',
            highlights: [
              '1st-Level-IT & HR entlasten',
              'Strukturierte  Fehlendiagnose',
              'Nahtlose Mehrsprachigkeit (DE/EN)',
            ],
            ctaLabel: 'Szenario öffnen',
            targetRoute: '/demo',
          },
        ] as SectorCardItem[],
      };
    }

    return {
      sectionTitle: 'Target Sectors & Use Cases',
      sectionSubtitle:
        'Tailored AI workflows for the public sector in Northern Germany and mid-sized IT teams.',
      cards: [
        {
          id: 'public',
          bagde: 'Public Sector',
          title: 'Municipalities & Authorities',
          description:
            'Digital citizen assistance for reporting, applications and opening hours – with a focus on data protection and accessibility.',
          highlights: [
            'GDPR-aligned architecture',
            'Reduces front-desk queues',
            'Guided decision trees',
          ],
          ctaLabel: 'Open scenario',
          targetRoute: '/solutions',
        },
        {
          id: 'enterprise',
          badge: 'B2B & IT Operations',
          title: 'Enterprises & IT Support',
          description:
            'Fast self-service for employees on onboarding, access requests, company policies, and internal service tickets.',
          highlights: [
            'Relieves 1st-level IT & HR',
            'Structured troubleshooting',
            'Built-in DE / EN support',
          ],
          ctaLabel: 'Open scenario',
          targetRoute: '/demo',
        },
      ] as SectorCardItem[],
    };
  });

  selectSector(card: SectorCardItem): void {
    this.router.navigate([card.targetRoute], {
      queryParams: { sector: card.id },
    });
  }
}
