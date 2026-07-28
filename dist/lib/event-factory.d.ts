/**
 * Method event listener (pub/sub type thing)
 */
export type EventAction = (...args: unknown[]) => void;
export default class EventFactory {
    collection: {
        [event: string]: EventAction[];
    };
    on(event: string, action: EventAction): void;
    trigger(event: string, data?: unknown, ...additionalArgs: unknown[]): void;
}
