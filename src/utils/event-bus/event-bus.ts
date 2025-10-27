


export class EventBus<T> {

  private listeners: T[] = []

  constructor() {}

  subscribe(listener: T) {
    this.listeners.push(listener)
    return () => {
      this.unsubscribe(listener)
    }
  }

  unsubscribe(listener: T) {
    this.listeners = this.listeners.filter(l => l !== listener)
  }

  emit(emitter: (listen: T) => void) {
    this.listeners.forEach(listener => emitter(listener))
  }
}