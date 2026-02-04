import { DestroyRef, inject, Injectable } from '@angular/core';
import { filter, fromEvent, Subject, takeUntil } from 'rxjs';

/**
 * Service to manage a stack of escape handlers.
 * This allows for a last-in, first-out (LIFO) handling of the "Escape" key.
 */
@Injectable()
export class EscapeStack {

    /** DestroyRef instance from where this service is injected. */
    private readonly destroyRef = inject(DestroyRef);

    /** The stack of registered escape handlers. */
    private readonly stack: EscapeEntry[] = [];

    /** A subject that emits when the service is destroyed. */
    private readonly destroy$ = new Subject<void>();

    constructor() {
        fromEvent<KeyboardEvent>(document, 'keydown').pipe(
            takeUntil(this.destroy$),
            filter(event => event.key === 'Escape')
        ).subscribe(() => this.handleEscape());

        this.destroyRef.onDestroy(() => {
            this.destroy$.next();
            this.destroy$.complete();
        });
    }

    /**
     * Registers an escape handler.  
     * Called when an escapable "thing" (e.g., panel of select, dialog) is opened.
     *
     * @param onEscape The function to close the escapable "thing".
     * @returns The unique ID of the registered escape handler.
     */
    register(onEscape: () => void): symbol {
        const newEntry: EscapeEntry = {
            id: Symbol('escape-handler'),
            onEscape
        };

        this.stack.push(newEntry);
        return newEntry.id;
    }

    /**
     * Unregisters an escape handler by its ID.  
     * Called when:
     * - The escapable "thing" (e.g., panel of select, dialog) is closed by a non-escape action.
     * - The component hosting the escapable "thing" is destroyed.
     *
     * @param id The unique ID of the escape handler to unregister.
     */
    unregister(id: symbol): void {
        const index = this.stack.findIndex(entry => entry.id === id);
        if (index !== -1) {
            this.stack.splice(index, 1);
        }
    }

    /**
     * Handles the "Escape" key press by invoking the last registered handler.
     */
    private handleEscape() {
        const entry = this.stack.pop();
        entry?.onEscape();
    }

}

/**
 * Represents an entry in the escape stack.
 */
interface EscapeEntry {

    /** A unique identifier for the escape handler. */
    id: symbol;

    /** The function to call when the escape key is pressed. */
    onEscape: () => void;

}
