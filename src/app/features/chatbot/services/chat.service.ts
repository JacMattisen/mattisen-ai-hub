import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import chatbotTreeData from '../data/chatbot-tree.json';
import {
  Language,
  LanguageService,
} from '../../../core/services/language.service';

export interface ChatOption {
  label: Record<Language, string>;
  nextNodeId: string;
}

export interface ChatNode {
  id: string;
  message: Record<Language, string>;
  options: ChatOption[];
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
}

export interface ChatbotTree {
  startNodeId: string;
  nodes: Record<string, ChatNode>;
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private langService = inject(LanguageService);
  private tree = chatbotTreeData as ChatbotTree;

  private messageSubject = new BehaviorSubject<ChatMessage[]>([]);
  private optionsSubject = new BehaviorSubject<ChatOption[]>([]);

  message$ = this.messageSubject.asObservable();
  currentOptions$ = this.optionsSubject.asObservable();

  constructor() {
    this.startConversation();
  }

  startConversation(): void {
    const startNode = this.tree.nodes[this.tree.startNodeId];

    if (!startNode) {
      return;
    }

    const lang = this.langService.currentLang();
    const initialMessage: ChatMessage = {
      id: crypto.randomUUID(),
      sender: 'bot',
      text: startNode.message[lang],
      timestamp: new Date(),
    };

    this.messageSubject.next([initialMessage]);
    this.optionsSubject.next(startNode.options);
  }

  selectOption(option: ChatOption): void {
    const lang = this.langService.currentLang();

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      sender: 'user',
      text: option.label[lang],
      timestamp: new Date(),
    };

    const nextNode =
      this.tree.nodes[option.nextNodeId] ??
      this.tree.nodes[this.tree.startNodeId];

    const botMsg: ChatMessage = {
      id: crypto.randomUUID(),
      sender: 'bot',
      text: nextNode.message[lang],
      timestamp: new Date(),
    };

    const updatedMessages = [...this.messageSubject.value, userMsg, botMsg];
    this.messageSubject.next(updatedMessages);
    this.optionsSubject.next(nextNode.options);
  }

  sendFreeTextMessage(text: string): void {
    const trimmedText = text.trim();
    if (!trimmedText) {
      return;
    }

    const lang = this.langService.currentLang();

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      sender: 'user',
      text: trimmedText,
      timestamp: new Date(),
    };

    const fallbackTest =
      lang === 'DE'
        ? 'Danke für Ihre Nachricht! Wählen Sien unten eine Option aus dem Entscheidungsbaum oder starten Sie neu.'
        : 'Thanks for your message! Pick an Option from the decision tree below or restart the flow';

    const botMsg: ChatMessage = {
      id: crypto.randomUUID(),
      sender: 'bot',
      text: fallbackTest,
      timestamp: new Date(),
    };

    this.messageSubject.next([...this.messageSubject.value, userMsg, botMsg]);
  }
}
