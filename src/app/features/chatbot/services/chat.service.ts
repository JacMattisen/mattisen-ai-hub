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
  title?: Record<Language, string>;
  message: Record<Language, string>;
  keywords?: Record<Language, string[]>; // opcional: não quebra o app se um nó novo não tiver keywords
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

  //esse é qdo User disse no texto e ainda nao resolveu
  private pendingNodeIds: string[] = [];

  //um helper e usar nos botoes
  private getNodeLabel(node: ChatNode): Record<Language, string> {
    return {
      DE: node.title?.DE ?? node.id,
      EN: node.title?.EN ?? node.id,
    };
  }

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

    //reinicia a conversa da duvida pendente
    this.pendingNodeIds = [];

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

    //retira o nó escolhido da fila se ele estava la
    this.pendingNodeIds = this.pendingNodeIds.filter(
      (id) => id !== option.nextNodeId,
    );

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

    //um botao extra para nao esqeucer a segunda duvida
    const pendingOptions = this.buildPendingOptions();

    const updatedMessages = [...this.messageSubject.value, userMsg, botMsg];
    this.messageSubject.next(updatedMessages);
    this.optionsSubject.next([...pendingOptions, ...nextNode.options]);
  }

  findNodesByQuery(query: string): ChatNode[] {
    const normalized = query.toLowerCase().trim();
    if (!normalized) {
      return [];
    }
    return Object.values(this.tree.nodes).filter((node) => {
      if (!node.keywords) {
        return false;
      }

      //busca tanto DE quanto EN
      const allKeywords = [...node.keywords.DE, ...node.keywords.EN];
      return allKeywords.some((kw) => {
        const normalizedKw = kw.toLowerCase();
        return (
          normalized.includes(normalizedKw) || normalizedKw.includes(normalized)
        );
      });
    });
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

    const matchedNodes = this.findNodesByQuery(trimmedText);

    //1 caso que achou o primeiro tema e ja abre logo nele
    if (matchedNodes.length === 1) {
      const targetNode = matchedNodes[0];

      const choiceOptions: ChatOption[] = matchedNodes.map((node) => ({
        label: this.getNodeLabel(node),
        nextNodeId: node.id,
      }));

      //se so tinah esse tema que o cliente clicou , entao remove
      this.pendingNodeIds = this.pendingNodeIds.filter(
        (id) => id !== targetNode.id,
      );

      const botMsg: ChatMessage = {
        id: crypto.randomUUID(),
        sender: 'bot',
        text: targetNode.message[lang],
        timestamp: new Date(),
      };

      const pendingOptions = this.buildPendingOptions();
      this.messageSubject.next([...this.messageSubject.value, userMsg, botMsg]);
      this.optionsSubject.next([...pendingOptions, ...targetNode.options]);
      return;
    }

    // 2 caso que acha + de 2 temas, guarda o primeiro tema e deixa o User escolher
    if (matchedNodes.length > 1) {
      this.pendingNodeIds = matchedNodes.map((node) => node.id);

      const botMsg: ChatMessage = {
        id: crypto.randomUUID(),
        sender: 'bot',
        text:
          lang === 'DE'
            ? 'Ich habe mehrere passende Themen gefunden. Vomit möchte Sie starten? Das andere Thema merke ich mir für danach.'
            : 'I found multiples matching topics. Which one would you like to start with? I will keep the other one ready for you.',
        timestamp: new Date(),
      };

      const choiceOptions: ChatOption[] = matchedNodes.map((node) => ({
        label: this.getNodeLabel(node),
        nextNodeId: node.id,
      }));

      this.messageSubject.next([...this.messageSubject.value, userMsg, botMsg]);
      this.optionsSubject.next(choiceOptions);
      return;
    }

    //3 caso, que nao achou nenhum tema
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

  private buildPendingOptions(): ChatOption[] {
    return this.pendingNodeIds
      .map((id) => this.tree.nodes[id])
      .filter((node): node is ChatNode => Boolean(node))
      .map((node) => {
        const nodeLabel = this.getNodeLabel(node);
        return {
          label: {
            DE: `Weiter zu: ${nodeLabel.DE}`,
            EN: `Continue to: ${nodeLabel.EN}`,
          },
          nextNodeId: node.id,
        };
      });
  }
}
