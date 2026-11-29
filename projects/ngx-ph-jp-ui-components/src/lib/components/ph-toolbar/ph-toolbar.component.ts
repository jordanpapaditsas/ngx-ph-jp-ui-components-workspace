import { Component, input, output } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { PhToolbarItem } from '../../interfaces/ph-toolbar-item';

/**
 * @description
 * Action toolbar component (`<ph-toolbar>`) with edit/view functionality
 * and action outputs.
 *
 * Note: Property position of toolbar can accept only 2 values: 'before' | 'after'
 *
 * @example
 * ```html
 * <ph-toolbar
 *   [title]="pageTitle()"
 *   [toolbarItems]="items()"
 *   [isCalledFromEditScreen]="isEditMode()"
 *   (edit)="onEdit($event)"
 *   (save)="onSave($event)"
 *   (delete)="onDelete($event)"
 *   (deactivate)="onDeactivate($event)"
 *   (exit)="onExit($event)"
 * />
 * ```
 *
 * Build `ToolbarItem[]` in the consuming component and adjust visibility,
 * confirmation dialogs, or actions as needed:
 *
 * @example
 * ```ts
 * const toolbarItems: ToolbarItem[] = [
 *   {
 *     id: 0,
 *     label: 'View',
 *     icon: 'remove_red_eye',
 *     position: 'before',
 *     visible: isEditScreen && canView && !canEdit,
 *     onItemClick: (e: MouseEvent) => onEdit(e),
 *   },
 *   {
 *     id: 1,
 *     label: 'Edit',
 *     icon: 'edit',
 *     position: 'before',
 *     visible: canEdit,
 *     onItemClick: (e: MouseEvent) => onEdit(e),
 *   },
 *   {
 *     id: 2,
 *     label: 'Deactivate',
 *     icon: 'power_off',
 *     position: 'before',
 *     visible: canDeactivate,
 *     onItemClick: async (e: MouseEvent) => {
 *       const confirmed = await dialogService.confirmDialog(
 *         'Confirm Deactivation',
 *         'Are you sure you want to proceed for deactivation? This action can be reversed.',
 *         DialogTypeEnum.Warning,
 *       );
 *       if (confirmed) {
 *         onDeactivate(e);
 *       }
 *     },
 *   },
 *   {
 *     id: 3,
 *     label: 'Delete',
 *     icon: 'delete',
 *     position: 'after',
 *     visible: canDelete,
 *     onItemClick: async (e: MouseEvent) => {
 *       const confirmed = await dialogService.confirmDialog(
 *         'Confirm Deletion',
 *         'Are you sure you want to permanently delete this item? This action cannot be undone.',
 *         DialogTypeEnum.Danger,
 *       );
 *       if (confirmed) {
 *         onDelete(e);
 *       }
 *     },
 *   },
 *   {
 *     id: 4,
 *     label: 'Save',
 *     icon: 'save',
 *     position: 'after',
 *     visible: canSave,
 *     onItemClick: async (e: MouseEvent) => {
 *       const confirmed = await dialogService.confirmDialog(
 *         'Confirm Save',
 *         'Do you want to save the changes?',
 *         DialogTypeEnum.Passive,
 *       );
 *       if (confirmed) {
 *         onSave(e);
 *       }
 *     },
 *   },
 *   {
 *     id: 5,
 *     label: 'Exit',
 *     icon: 'exit_to_app',
 *     position: 'after',
 *     visible: canExit,
 *     onItemClick: (e: MouseEvent) => onExit(e),
 *   },
 * ].sort((a, b) => a.id - b.id);
 * ```
 */
@Component({
  selector: 'ph-toolbar',
  templateUrl: './ph-toolbar.component.html',
  styleUrls: ['./ph-toolbar.component.scss'],
  imports: [MatToolbarModule, MatIconModule, MatTooltipModule],
})
export class PhToolbarComponent {
  readonly toolbarItems = input.required<PhToolbarItem[]>();
  readonly title = input<string>('');
  readonly canExit = input<boolean>(false);
  readonly canEdit = input<boolean>(false);
  readonly canSave = input<boolean>(false);
  readonly canDelete = input<boolean>(false);
  readonly canDeactivate = input<boolean>(false);
  readonly canView = input<boolean>(false);
  readonly isCalledFromEditScreen = input<boolean>(false);

  readonly exit = output<MouseEvent>();
  readonly edit = output<MouseEvent>();
  readonly save = output<MouseEvent>();
  readonly delete = output<MouseEvent>();
  readonly deactivate = output<MouseEvent>();
  readonly itemClick = output<{ item: PhToolbarItem; event: MouseEvent }>();

  onItemClicked(item: PhToolbarItem, event: MouseEvent): void {
    item.onItemClick?.(event);
    this.itemClick.emit({ item, event });
  }
}
