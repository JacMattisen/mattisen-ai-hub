import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

interface KpiMetric {
  value: string;
  label: string;
  detail: string;
  trend: string;
}

@Component({
  selector: 'app-kpi-cards',
  imports: [],
  templateUrl: './kpi-cards.component.html',
  styleUrl: './kpi-cards.component.scss',
})
export class KpiCardsComponent {
  private langService = inject(LanguageService);

  content = computed(() => {
    const lang = this.langService.currentLang();

    if (lang === 'DE') {
      return {
        eyebrow: 'MESABARE ERGNISSE FÜR UNTERNEHMEN 6 VERWALTUNG',
        title: 'Digitale Entlansung in Echtzeit',
        subtitle:
          ' Unsere KI-Assitenten beantworten wiederkehtende Bürer- und Mitarbeiteranfragen rund um die Uhr - DSGVO-konform und nahtlos integriert',
        metrics: [
          {
            value: '85%',
            label: 'Automatiserungsquote',
            detail: 'Standardanfragen ohne manuelle Bearbeitung gelöst',
            trend: '+14 % vs. Vorjahr',
          },
          {
            value: '40%',
            label: 'Entlastung für HR & IT',
            detail: 'Weniger wiederkehrende Ticket im First-Level-Support',
            trend: '12 Std./Woche gespart',
          },

          {
            value: '4,8 / 5',
            label: 'Nutzerzufriedenheit',
            detail: 'Sofortige Antworten in Deutsch & English ohne Wartezeiten',
            trend: 'Made in Norddeutschland',
          },
        ] as KpiMetric[],
      };
    }

    return {
      eyebrow: 'MEASURABLE IMPACT FOR ENTERPRISES & PUBLIC SECTOR',
      title: 'Digital Workload Relief in Real Time',
      subtitle:
        'Our AI assistants resolve recurring citizen and employee inquiries 24/7 — fully GDPR-compliant and seamlessly integrated.',
      metrics: [
        {
          value: '85%',
          label: 'Automation Rate',
          detail: 'Standard inquiries resolved without manual intervention',
          trend: '+14% YoY',
        },
        {
          value: '40%',
          label: 'HR & IT Relief',
          detail: 'Fewer repetitive tickets in first-level support',
          trend: 'Avg. 12 hrs/week saved',
        },
        {
          value: '4.8 / 5',
          label: 'User Satisfaction',
          detail: 'Instant responses in German & English with zero wait time',
          trend: '24/7 Availability',
        },
        {
          value: '100%',
          label: 'GDPR Compliance',
          detail: 'Hosted in certified German data centers (ISO 27001)',
          trend: 'Built in Northern Germany',
        },
      ] as KpiMetric[],
    };
  });
}
