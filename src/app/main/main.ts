import { Component } from '@angular/core';
import { DemoPanel } from '../escapable-panel/demo-panel';
import { EscapeStack } from '../core/escape-stack/escape-stack';
import { DemoPanelEscapeHandler } from '../core/escape-handler/handlers/demo-panel-escape-handler';

/**
 * The main component of the application.
 */
@Component({
    selector: 'app-main',
    imports: [
        DemoPanel,
        DemoPanelEscapeHandler,
    ],
    templateUrl: './main.html',
    styleUrl: './main.scss',
    providers: [
        EscapeStack,
    ]
})
export class Main {

}
