import { makeAutoObservable } from 'mobx';

export type SnackbarType = 'success' | 'error' | 'info' | 'warning';

export interface SnackbarMessage {
  message: string;
  type: SnackbarType;
  duration?: number;
}

export class SnackbarService {
  private messages: SnackbarMessage[] = [];
  private isVisible = false;

  constructor() {
    makeAutoObservable(this);
  }

  show(message: string, type: SnackbarType = 'info', duration: number = 5000) {
    const snackbarMessage: SnackbarMessage = {
      message,
      type,
      duration,
    };

    this.messages.push(snackbarMessage);
    this.isVisible = true;

    setTimeout(() => {
      this.hide();
    }, duration);
  }

  success(message: string, duration?: number) {
    this.show(message, 'success', duration);
  }

  error(message: string, duration?: number) {
    this.show(message, 'error', duration);
  }

  info(message: string, duration?: number) {
    this.show(message, 'info', duration);
  }

  warning(message: string, duration?: number) {
    this.show(message, 'warning', duration);
  }

  hide() {
    this.messages.shift();
    this.isVisible = this.messages.length > 0;
  }

  get currentMessage(): SnackbarMessage | undefined {
    return this.messages[0];
  }

  get visible(): boolean {
    return this.isVisible;
  }
} 