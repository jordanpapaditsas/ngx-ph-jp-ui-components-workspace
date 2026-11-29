import { Component, ChangeDetectionStrategy, input } from '@angular/core';

/**
 * @description
 * Wrapper container (`<ph-container>`) that projects inner content with the use of
 * `<ng-content>` and applies custom CSS classes or falls back to `.ph-container`
 *
 * @example
 * ```html
 * <ph-container [customCss]="['ph-container']">
 *   <p>Projected content goes here.</p>
 * </ph-container>
 * ```
 *
 * @example
 * ```html
 * <ph-container [customCss]="['page-wrapper', 'extra-padding']">
 *   <router-outlet />
 * </ph-container>
 * ```
 */
@Component({
  selector: 'ph-container',
  templateUrl: './ph-container.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./ph-container.component.scss'],
})
export class PhContainerComponent {
  customCss = input<string[]>(['ph-container']);
}
