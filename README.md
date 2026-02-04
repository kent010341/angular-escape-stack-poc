# Angular Escape Stack POC

A proof-of-concept for exploring stack-based "Escape" key handling and dismissal management in Angular.

[Live Demo](https://kent010341.github.io/angular-escape-stack-poc/)

---

## The Problem

In modern web applications, it's common to have multiple overlapping UI elements like dialogs, popovers, or side panels. A key UX requirement is that the topmost element should be dismissible by pressing the "Escape" key. Managing this behavior can become complex, especially when elements can be opened in any order, leading to bugs where multiple or incorrect elements are closed simultaneously.

## The Solution

This POC implements a centralized, stack-based approach to manage "Escape" key handlers. It ensures that only the last-opened (topmost) component reacts to the Escape key, following a **Last-In, First-Out (LIFO)** principle.

### Core Components

-   `EscapeStack`: A service that maintains a stack of escape handler functions. It is provided at a component level (e.g., a routed page) to create a new stack for each major view. This ensures that when navigating away, the old stack is automatically discarded, preventing state leakage between different parts of the application. It listens for global `keydown.escape` events and invokes only the topmost handler on its stack.
-   `EscapeHandlerBase`: An abstract directive that provides a reusable pattern for connecting any "escapable" component to the `EscapeStack`. It automatically registers and unregisters handlers based on the component's open/close lifecycle.
-   `DemoPanelEscapeHandler`: A concrete implementation of the base directive, demonstrating how to apply the escape behavior to a specific component (`DemoPanel`).

## How to Run Locally

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm start
    ```
4.  Open your browser to `http://localhost:4200/`.
