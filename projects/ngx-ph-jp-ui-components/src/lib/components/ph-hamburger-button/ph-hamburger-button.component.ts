import { Component, input, output, inject, DestroyRef, linkedSignal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { EMPTY, Observable, switchMap } from 'rxjs';

/**
 * @description
 * Hamburger menu button with animation (`<ph-hamburger-button>`), used mostly
 * with a sidenav or drawer toggle.
 *
 * @example
 * ```html
 * <div class="hamburger-btn-container">
 *   <ph-hamburger-button
 *     [initialState]="mode === 'side'"
 *     [isClosed]="sidenav.closedStart"
 *     (trigger)="onSideNavToggle()"
 *   />
 * </div>
 * ```
 */
@Component({
  selector: 'ph-hamburger-button',
  templateUrl: './ph-hamburger-button.component.html',
  styleUrls: ['./ph-hamburger-button.component.scss'],
})
export class PhHamburgerButtonComponent {
  private readonly destroyRef = inject(DestroyRef);

  readonly initialState = input<boolean>(false);

  readonly isClosed = input<Observable<unknown>>();

  readonly trigger = output<void>();

  readonly isActive = linkedSignal(() => this.initialState());

  constructor() {
    toObservable(this.isClosed)
      .pipe(
        switchMap((closed$) => closed$ ?? EMPTY),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.isActive.set(false);
      });
  }

  triggered(): void {
    this.isActive.update((active) => !active);
    this.trigger.emit();
  }
}
