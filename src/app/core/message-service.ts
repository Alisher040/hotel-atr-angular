import { Injectable, OnDestroy, signal } from '@angular/core';

export type MessageType = 'success' | 'error' | 'info';

export interface ToastMessage {
  title: string;
  text: string;
  type: MessageType;
}

@Injectable({ providedIn: 'root' })
export class MessageService implements OnDestroy {
  private readonly currentMessage = signal<ToastMessage | null>(null);
  readonly message = this.currentMessage.asReadonly();
  private timer?: ReturnType<typeof setTimeout>;

  
  show(message: ToastMessage, duration = 5000): void {
    this.clearTimer();
    this.currentMessage.set({ ...message });
    if (duration > 0) {
      this.timer = setTimeout(() => this.close(), duration);
    }
  }

  success(text: string, title = 'Успешно', duration = 5000): void {
    this.show({ title, text, type: 'success' }, duration);
  }

  error(text: string, title = 'Не удалось выполнить действие', duration = 0): void {
    this.show({ title, text, type: 'error' }, duration);
  }

  info(text: string, title = 'Уведомление', duration = 5000): void {
    this.show({ title, text, type: 'info' }, duration);
  }

  close(): void {
    this.clearTimer();
    this.currentMessage.set(null);
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  private clearTimer(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
  }
}
