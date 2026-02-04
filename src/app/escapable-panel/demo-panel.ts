import { Component, output, signal } from '@angular/core';

/**
 * A demo panel component that can be opened and closed.
 */
@Component({
    selector: 'app-demo-panel',
    imports: [],
    templateUrl: './demo-panel.html',
    styleUrl: './demo-panel.scss',
})
export class DemoPanel {

    /** Signal to track the open/closed state of the panel. */
    protected readonly isPanelOpen = signal(false);

    /** Emits when the panel is opened. */
    readonly onPanelOpen = output<void>();

    /** Emits when the panel is closed. */
    readonly onPanelClose = output<void>();

    /**
     * Opens the panel.
     */
    openPanel() {
        this.isPanelOpen.set(true);
        this.onPanelOpen.emit();
    }

    /**
     * Closes the panel.
     */
    closePanel() {
        this.isPanelOpen.set(false);
        this.onPanelClose.emit();
    }

}
