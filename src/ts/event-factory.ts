/**
 * Method event listener (pub/sub type thing)
 */
export type EventAction = (...args: unknown[]) => void;

export default class EventFactory {
  // Create an object to hold the collection of events
  collection: { [event: string]: EventAction[] } = {};

  // Subscribe a new event
  on(event: string, action: EventAction): void {
    // Create the property array on the collection object
    this.collection[event] = this.collection[event] || [];
    // Push a new action for this event onto the array
    this.collection[event].push(action);
  }

  // Publish (trigger) an event
  trigger(event: string, data?: unknown, ...additionalArgs: unknown[]): void {
    // If this event is in our collection (i.e. anyone's subscribed)
    if (this.collection[event]) {
      // Loop over all the actions for this event
      for (let i = 0; i < this.collection[event].length; i++) {
        // Create array with default data as 1st item, followed by any additional args
        const args = [data, ...additionalArgs];

        // Call each action for this event type, passing the args
        try {
          this.collection[event][i].apply(this.collection, args);
        } catch (e) {
          // What to do? Uncomment the below to show errors in your event actions
          //console.error(e);
        }
      }
    }
  }
}
