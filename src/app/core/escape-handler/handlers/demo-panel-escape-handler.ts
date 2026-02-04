import { Directive, inject } from '@angular/core';
import { EscapeHandlerBase } from '../escape-handler.base';
import { DemoPanel } from '../../../escapable-panel/demo-panel';

/**
 * Concrete escape handler for the DemoPanel component.
 */
@Directive({
    selector: '[demoPanelEscapeHandler]'
})
export class DemoPanelEscapeHandler extends EscapeHandlerBase<DemoPanel> {

    /** The host DemoPanel component instance. */
    protected readonly host = inject(DemoPanel);

    /** The output that emits when the panel is opened. */
    protected readonly onOpenOutput = this.host.onPanelOpen;

    /** The output that emits when the panel is closed. */
    protected readonly onCloseOutput = this.host.onPanelClose;

    /**
     * Handles the escape action by closing the panel.
     */
    protected handleEscape(): void {
        this.host.closePanel();
    }

}
