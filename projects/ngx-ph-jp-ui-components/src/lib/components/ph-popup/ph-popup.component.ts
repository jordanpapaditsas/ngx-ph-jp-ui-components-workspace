import { CommonModule } from '@angular/common';
import { Component, computed, ElementRef, input, output, viewChild } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

/**
 * @description
 * Modal popup component (`<ph-popup>`) with backdrop, sizing controls,
 * fullscreen mode, and optional outside-click dismissal.
 *
 * @example
 * ```html
 * @if (showModal()) {
 *   <ph-popup
 *     title="Settings"
 *     width="500px"
 *     height="360px"
 *     [isToolbarVisible]="true"
 *     [hideOnOutsideClick]="true"
 *     [isFullScreenMode]="false"
 *     (hidePopup)="showModal.set(false)"
 *   >
 *     <p>Popup body content</p>
 *   </ph-popup>
 * }
 * ```
 */
@Component({
  selector: 'ph-popup',
  templateUrl: './ph-popup.component.html',
  styleUrls: ['./ph-popup.component.scss'],
  imports: [CommonModule, MatIcon],
})
export class PhPopupComponent {
  // OLD FUNCTIONALITY
  // readonly popupContent = viewChild<ElementRef>('popupContent');
  // title = input<string>('');
  // width = input<string>('600px');
  // height = input<string>('600px');
  // hideOnOutsideClick = input<boolean>(true);
  // isFullScreenMode = input<boolean>(false);
  // hidePopup = output<void>();

  // popupWidth = computed(() => (this.isFullScreenMode() ? '100dvw' : this.width()));
  // popupHeight = computed(() => (this.isFullScreenMode() ? '100dvh' : this.height()));

  // private closePopup() {
  //   this.hidePopup.emit();
  // }

  // @HostListener('document:click', ['$event'])
  // onOutsideClick(event: MouseEvent) {
  //   if (!this.hideOnOutsideClick()) {
  //     return;
  //   }
  //   const clickedInside = this.popupContent()?.nativeElement?.contains(event.target);

  //   if (!clickedInside) {
  //     this.closePopup();
  //   }
  // }

  readonly popupContent = viewChild<ElementRef<HTMLElement>>('popupContent');

  readonly title = input<string>('');
  readonly isToolbarVisible = input<boolean>(false);
  readonly width = input<string>('600px');
  readonly height = input<string>('600px');
  readonly hideOnOutsideClick = input<boolean>(true);
  readonly isFullScreenMode = input<boolean>(false);

  readonly hidePopup = output<void>();

  readonly popupWidth = computed(() => (this.isFullScreenMode() ? '100dvw' : this.width()));

  readonly popupHeight = computed(() => (this.isFullScreenMode() ? '100dvh' : this.height()));

  onBackdropClick(): void {
    if (this.hideOnOutsideClick()) {
      this.hidePopup.emit();
    }
  }

  onEscape(): void {
    if (this.hideOnOutsideClick()) {
      this.hidePopup.emit();
    }
  }
}
