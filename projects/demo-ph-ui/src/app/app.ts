import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  PhButtonComponent,
  PhContainerComponent,
  PhLoadingSpinnerComponent,
  PhPopupComponent,
  PhTextBoxComponent,
  PhToolbarComponent,
  PhToolbarItem,
} from 'ngx-ph-jp-ui-components';
import { timer } from 'rxjs';

@Component({
  imports: [
    PhButtonComponent,
    PhContainerComponent,
    PhLoadingSpinnerComponent,
    PhPopupComponent,
    PhTextBoxComponent,
    PhToolbarComponent,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private destroyRef = inject(DestroyRef);

  protected readonly title = signal('demo-ph-ui');
  protected toolbarItems = signal<PhToolbarItem[]>([]);
  protected showSpinner = signal<boolean>(false);
  protected showPopupModal = signal<boolean>(false);
  protected name = signal<string>('Test');

  ngOnInit(): void {
    this.constructToolbarItems();
  }

  onShowSpinner() {
    this.showSpinner.set(true);

    timer(2000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.showSpinner.set(false);
      });
  }

  showPopup() {
    this.showPopupModal.set(true);
  }

  constructToolbarItems() {
    this.toolbarItems.set([
      {
        id: 0,
        icon: 'close',
        visible: true,
        label: '',
        position: 'after',
        onItemClick: () => {
          //
        },
      },
    ]);
  }
}
