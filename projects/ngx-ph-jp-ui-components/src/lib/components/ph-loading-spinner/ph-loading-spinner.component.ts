import { Component, input } from '@angular/core';

/**
 * @description
 * Hourglass loading indicator with animation (`<ph-loading-spinner>`).
 * If you don't add any style input values, the component fallback to default styles
 *
 * @example
 * ```html
 * <div class="loading-spinner-outer">
 *  <div class=loading-spinner-inner>
 *   <ph-loading-spinner
 *     color="#2563eb"
 *     size="48px"
 *     duration="0.9s"
 *   />
 *  </div>
 * </div>
 * ```
 */
@Component({
  selector: 'ph-loading-spinner',
  template: '<div class="ph-lds-hourglass"></div>',
  styleUrls: ['./ph-loading-spinner.component.scss'],
  host: {
    '[style.--ph-spinner-color]': 'color() ?? null',
    '[style.--ph-spinner-size]': 'size() ?? null',
    '[style.--ph-spinner-duration]': 'duration() ?? null',
  },
})
export class PhLoadingSpinnerComponent {
  readonly color = input<string>();

  readonly size = input<string>();

  readonly duration = input<string>();
}
