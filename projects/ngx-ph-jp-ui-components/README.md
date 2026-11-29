# ngx-ph-jp-ui-components

Angular UI component library built for Angular 22+ (Signals included) and Angular Material.

## Installation

Install the package from npm:

```bash
npm install ngx-ph-jp-ui-components
```

Install the required peer dependencies in your Angular project:

```bash
npm install @angular/cdk @angular/common @angular/core @angular/material @angular/forms rxjs
```

## Components

- `ph-alert`
- `ph-button`
- `ph-confirm`
- `ph-container`
- `ph-hamburger-button`
- `ph-loading-spinner`
- `ph-popup`
- `ph-text-box`
- `ph-toolbar`

## Usage

Import the components and types you need into your standalone component:

```ts
import { Component, signal } from '@angular/core';
import { PhToolbarComponent, PhTextBoxComponent, PhToolbarItem } from 'ngx-ph-jp-ui-components';

@Component({
  selector: 'app-example',
  imports: [PhToolbarComponent, PhTextBoxComponent],
  template: `
    <ph-toolbar title="Example" [toolbarItems]="items" [canExit]="true" (exit)="onExit()" />
    <ph-text-box [(value)]="name" />
  `,
})
export class ExampleComponent {
  name = signal('');

  items: PhToolbarItem[] = [
    {
      id: 1,
      label: 'Save',
      icon: 'save',
      position: 'after',
      visible: true,
    },
  ];

  onExit(): void {}
}
```

## Workspace Commands

- Build library: `npm run build:lib` (or `ng build ngx-ph-jp-ui-components`)
- Run demo app: `ng serve`

## License

MIT
