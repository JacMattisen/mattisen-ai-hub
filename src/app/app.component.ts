import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { KpiCardsComponent } from './features/dashboard/kpi-cards/kpi-cards.component';
import { SectorCardsComponent } from './features/dashboard/sector-cards/sector-cards.component';
import { ChatWidgetComponent } from './features/chatbot/chat-widget/chat-widget.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    NavbarComponent,
    KpiCardsComponent,
    SectorCardsComponent,
    ChatWidgetComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'mattisen-ai-hub';
}
