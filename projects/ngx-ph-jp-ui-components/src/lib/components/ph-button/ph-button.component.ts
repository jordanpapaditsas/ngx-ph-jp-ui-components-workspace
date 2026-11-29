import { Component, input, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

/**
 * @description
 * Action button (`<ph-button>`) that applies `.default-button-style`
 * by default unless custom CSS classes are provided via `customCss`.
 * Can combine text with material icons.
 *
 * Uses `--ph-mainColor` for background (falling back to `hsl(202, 66%, 38%)`) and
 * `--ph-fontSize-normal` (falling back to `1rem`) when defined in global styles.
 *
 * @example
 * ```html
 * <ph-button
 *   text="Save"
 *   type="button"
 *   [disabled]="false"
 *   (btnClick)="onSave($event)"
 * />
 * ```
 *
 * @example
 * ```html
 * <ph-button
 *   text="Custom Action"
 *   icon="'close'"
 *   [customCss]="['my-custom-btn']"
 *   (btnClick)="onCustomClick($event)"
 * />
 * ```
 */
@Component({
  selector: 'ph-button',
  templateUrl: './ph-button.component.html',
  styleUrls: ['./ph-button.component.scss'],
  imports: [MatIcon],
})
export class PhButtonComponent {
  text = input<string>('');
  icon = input<string>('');
  type = input<'button' | 'submit' | 'reset'>('button');
  disabled = input<boolean>(false);
  customCss = input<string[]>([]);

  btnClick = output<Event>();

  onClick(e: Event) {
    this.btnClick.emit(e);
  }
}
