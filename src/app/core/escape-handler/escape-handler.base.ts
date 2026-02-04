import { Directive, inject, OnDestroy, OnInit, OutputRef } from "@angular/core";
import { EscapeStack } from "../escape-stack/escape-stack";

/**
 * Base directive for handling escape key presses to close a component.
 * @template T The type of the host component.
 */
@Directive()
export abstract class EscapeHandlerBase<T> implements OnInit, OnDestroy {

    /** The escape stack service. */
    private readonly escapeStack = inject(EscapeStack);

    /** The host component instance. */
    protected readonly abstract host: T;

    /** The output that emits when the host component is opened. */
    protected readonly abstract onOpenOutput: OutputRef<any>;

    /** The output that emits when the host component is closed. */
    protected readonly abstract onCloseOutput: OutputRef<any>;

    /** The ID of the registered escape handler. */
    protected escapeHandlerId?: symbol;

    ngOnInit(): void {
        this.onOpenOutput.subscribe(() => this.registerEscapeHandler());
        this.onCloseOutput.subscribe(() => this.unregisterEscapeHandler());
    }

    ngOnDestroy(): void {
        this.unregisterEscapeHandler();
    }

    /**
     * Registers an escape handler with the escape stack.
     */
    private registerEscapeHandler(): void {
        this.escapeHandlerId = this.escapeStack.register(() => this.handleEscape());
    }

    /**
     * Unregisters the escape handler from the escape stack.
     */
    private unregisterEscapeHandler(): void {
        if (this.escapeHandlerId) {
            this.escapeStack.unregister(this.escapeHandlerId);
            this.escapeHandlerId = undefined;
        }
    }

    /**
     * The action to perform when the escape key is pressed.
     */
    protected abstract handleEscape(): void;

}
