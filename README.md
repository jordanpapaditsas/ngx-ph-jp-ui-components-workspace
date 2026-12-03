# ngx-ph-jp-ui-components

[![npm version](https://img.shields.io/npm/v/ngx-ph-jp-ui-components)](https://www.npmjs.com/package/ngx-ph-jp-ui-components)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://opensource.org/licenses/MIT)

Angular UI component library built for Angular 22+ (Signals included) and Angular Material.

## Installation

Install the package from [npm](https://www.npmjs.com/package/ngx-ph-jp-ui-components):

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
import { PhToolbarComponent, PhTextBoxComponent, ToolbarItem } from 'ngx-ph-jp-ui-components';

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

  items: ToolbarItem[] = [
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

- Build library: `ng build ngx-ph-jp-ui-components`
- Run demo app: `ng serve`
