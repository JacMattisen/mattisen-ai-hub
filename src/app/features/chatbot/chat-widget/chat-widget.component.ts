import {
  Component,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { ChatOption, ChatService } from '../services/chat.service';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-chat-widget',
  imports: [FormsModule],
  templateUrl: './chat-widget.component.html',
  styleUrl: './chat-widget.component.scss',
})
export class ChatWidgetComponent {
  chatService = inject(ChatService);
  langService = inject(LanguageService);

  isOpen = signal(false);

  draftMessage = signal('');

  //isso aqui converte os Observables em Signals reativos
  messages = toSignal(this.chatService.message$, { initialValue: [] });
  options = toSignal(this.chatService.currentOptions$, { initialValue: [] });

  ui = computed(() => {
    const isDe = this.langService.currentLang() === 'DE';
    return {
      launcherLabel: isDe ? 'KI-Assistent testen' : 'Test AI Assistant',
      headerTitle: 'MattisenAI Assistante',
      headerStatus: isDe
        ? 'Online | Entscheidungsbaum-Demo'
        : 'Online | Decision-Tree Demo',
      restartTitle: isDe ? 'Gespräch neu starten' : 'Restart conversation',
      placeholder: isDe ? 'Frage eingeben...' : 'Type a message...',
      sendLabel: isDe ? 'Senden' : 'Send',
    };
  });

  constructor() {
    effect(() => {
      this.langService.currentLang();
      untracked(() => this.chatService.startConversation());
    });
  }

  toggleChat(): void {
    this.isOpen.update((open) => !open);
  }

  onSelectOption(option: ChatOption): void {
    this.chatService.selectOption(option);
  }

  onSendMessage(): void {
    const text = this.draftMessage();
    if (!text.trim()) {
      return;
    }
    this.chatService.sendFreeTextMessage(text);
    this.draftMessage.set('');
  }
}
