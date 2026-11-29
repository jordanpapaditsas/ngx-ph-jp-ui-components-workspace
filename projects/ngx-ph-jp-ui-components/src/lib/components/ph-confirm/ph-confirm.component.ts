import { Component, computed, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PhDialogTypeEnum } from '../../enums/ph-dialog-type.enum';
import { PhConfirmData } from '../../interfaces/ph-dialog-data-config';

/**
 * Displays a modal confirmation dialog with a title, message, and both
 * confirm and cancel actions, resolving to `true` when confirmed or `false`
 * when cancelled.
 *
 * Opened with `PhDialogService.confirmDialog(...)` using `MatDialog` and
 * `MAT_DIALOG_DATA` (`PhConfirmData`).
 *
 * @Example
 * ### Basic usage with `PhDialogService`
 * ```ts
 * const confirmed = await this.dialogService.confirmDialog(
 *   'Confirm Deactivation',
 *   'Are you sure you want to proceed for deactivation? This action can be reversed.',
 *   DialogTypeEnum.Warning,
 * );
 *
 * if (confirmed) {
 *   // Handle confirmation
 * }
 * ```
 *
 * ### Customized usage with `PhConfirmData`
 * ```ts
 * const confirmed = await this.dialogService.confirmDialog({
 *   title: 'Delete Workspace',
 *   message: 'This action cannot be undone.',
 *   confirmText: 'Delete',
 *   cancelText: 'Keep',
 *   type: DialogTypeEnum.Danger,
 *   borderTopColor: '#dc2626',
 *   borderTopWidth: '0.5rem',
 *   backgroundColor: '#111827',
 *   titleColor: '#f9fafb',
 *   messageColor: '#d1d5db',
 *   titleFontSize: '1.3rem',
 *   messageFontSize: '0.95rem',
 *   borderRadius: '0.5rem',
 *   confirmBackground: '#dc2626',
 *   confirmColor: '#ffffff',
 *   cancelBackground: '#374151',
 *   cancelColor: '#f9fafb',
 *   panelClass: 'custom-confirm-panel',
 * });
 * ```
 *
 * ### Global theme CSS custom properties
 * You can set `--ph-warning`, `--ph-danger`, `--ph-passive`, `--ph-success`,
 * `--ph-fontSize-large`, `--ph-fontSize-medium`, or `--ph-dialog-*` /
 * `--ph-confirm-*` / `--ph-cancel-*` variables in your global stylesheet to theme
 * confirmation dialogs app-wide.
 */
@Component({
  selector: 'ph-confirm',
  templateUrl: './ph-confirm.component.html',
  styleUrls: ['./ph-confirm.component.scss'],
})
export class PhConfirmComponent {
  private readonly dialogRef = inject(MatDialogRef<PhConfirmComponent, boolean>);
  readonly data = inject<PhConfirmData>(MAT_DIALOG_DATA);

  readonly confirmText = computed(() => this.data.confirmText ?? 'Confirm');
  readonly cancelText = computed(() => this.data.cancelText ?? 'Cancel');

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
    '--ph-cancel-bg': this.data.cancelBackground,
    '--ph-cancel-color': this.data.cancelColor,
  }));

  onConfirm(): void {
    this.dialogRef.close(true);
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
