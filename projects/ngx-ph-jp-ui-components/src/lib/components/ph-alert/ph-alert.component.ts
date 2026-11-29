import { Component, computed, inject } from '@angular/core';
import { PhAlertData } from '../../interfaces/ph-dialog-data-config';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PhDialogTypeEnum } from '../../enums/ph-dialog-type.enum';

/**
 * @description
 * Displays a modal alert dialog with a title, optional message, and a single
 * confirmation/dismiss button (defaults to `'OK'`).
 *
 * Opened with `PhDialogService.alertDialog(...)` using `MatDialog` and
 * `MAT_DIALOG_DATA` (`PhAlertData`).
 *
 * @Example
 * ### Basic usage with `PhDialogService`
 * ```ts
 * await this.dialogService.alertDialog(
 *   'Session Expired',
 *   'Please sign in again to continue.',
 *   DialogTypeEnum.Warning,
 * );
 * ```
 * @Example
 * ### Customized usage with `PhAlertData`
 * ```ts
 * await this.dialogService.alertDialog({
 *   title: 'Maintenance Notice',
 *   message: 'Scheduled downtime tonight at 02:00.',
 *   confirmText: 'Got it',
 *   type: DialogTypeEnum.Passive,
 *   borderTopColor: '#0ea5e9',
 *   borderTopWidth: '0.5rem',
 *   backgroundColor: '#0f172a',
 *   titleColor: '#f8fafc',
 *   messageColor: '#cbd5e1',
 *   titleFontSize: '1.35rem',
 *   messageFontSize: '1rem',
 *   borderRadius: '0.75rem',
 *   confirmBackground: '#0284c7',
 *   confirmColor: '#ffffff',
 *   panelClass: 'custom-alert-panel',
 * });
 * ```
 * @description
 * ### Global theme CSS custom properties
 * You can set `--ph-warning`, `--ph-danger`, `--ph-passive`, `--ph-success`,
 * `--ph-fontSize-large`, `--ph-fontSize-medium`, or `--ph-dialog-*` /
 * `--ph-confirm-*` variables in your global stylesheet to theme alerts app-wide.
 */
@Component({
  selector: 'ph-alert',
  templateUrl: './ph-alert.component.html',
  styleUrls: ['./ph-alert.component.scss'],
})
export class PhAlertComponent {
  private readonly dialogRef = inject(MatDialogRef<PhAlertComponent>);
  readonly data = inject<PhAlertData>(MAT_DIALOG_DATA);

  readonly confirmText = computed(() => this.data.confirmText ?? 'OK');

  readonly typeClass = computed(() => {
    switch (this.data.type) {
      case PhDialogTypeEnum.Warning:
        return 'ph-warning';
      case PhDialogTypeEnum.Danger:
        return 'ph-danger';
      case PhDialogTypeEnum.Passive:
        return 'ph-passive';
      default:
        return '';
    }
  });

  readonly customStyles = computed<Record<string, string | undefined>>(() => ({
    '--ph-dialog-border-top-color': this.data.borderTopColor,
    '--ph-dialog-border-top': this.data.borderTopWidth,
    '--ph-dialog-bg': this.data.backgroundColor,
    '--ph-dialog-title-color': this.data.titleColor,
    '--ph-dialog-message-color': this.data.messageColor,
    '--ph-dialog-title-size': this.data.titleFontSize,
    '--ph-dialog-message-size': this.data.messageFontSize,
    '--ph-dialog-radius': this.data.borderRadius,
    '--ph-confirm-bg': this.data.confirmBackground,
    '--ph-confirm-color': this.data.confirmColor,
  }));

  onConfirm(): void {
    this.dialogRef.close();
  }
}
