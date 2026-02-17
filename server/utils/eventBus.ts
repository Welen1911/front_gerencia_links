import { EventEmitter } from 'node:events'

const globalForEventBus = globalThis as typeof globalThis & {
  __webhookEventBus?: EventEmitter
}

export const eventBus =
  globalForEventBus.__webhookEventBus ??
  (globalForEventBus.__webhookEventBus = new EventEmitter().setMaxListeners(100))
