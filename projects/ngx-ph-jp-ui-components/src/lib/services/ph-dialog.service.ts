import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom, map } from 'rxjs';
import { PhAlertComponent } from '../components/ph-alert/ph-alert.component';
import { PhDialogTypeEnum } from '../enums/ph-dialog-type.enum';
import { PhAlertData, PhConfirmData } from '../interfaces/ph-dialog-data-config';
import { PhConfirmComponent } from '../components/ph-confirm/ph-confirm.component';

@Injectable({
  providedIn: 'root',
})
export class PhDialogService {
  private readonly dialog = inject(MatDialog);

  confirmDialog(title: string, message: string, type?: PhDialogTypeEnum | null): Promise<boolean>;
  confirmDialog(data: PhConfirmData): Promise<boolean>;
  async confirmDialog(
    dataOrTitle: string | PhConfirmData,
    message = '',
    type?: PhDialogTypeEnum | null,
  ): Promise<boolean> {
    const data: PhConfirmData =
      typeof dataOrTitle === 'string' ? { title: dataOrTitle, message, type } : dataOrTitle;

    const ref = this.dialog.open<PhConfirmComponent, PhConfirmData, boolean>(PhConfirmComponent, {
      data,
      width: '500px',
      panelClass: data.panelClass,
      disableClose: true,
    });

    return firstValueFrom(ref.afterClosed().pipe(map((result) => Boolean(result))));
  }

  alertDialog(title: string, message?: string, type?: PhDialogTypeEnum | null): Promise<void>;
  alertDialog(data: PhAlertData): Promise<void>;
  async alertDialog(
    dataOrTitle: string | PhAlertData,
    message?: string,
    type?: PhDialogTypeEnum | null,
  ): Promise<void> {
    const data: PhAlertData =
      typeof dataOrTitle === 'string' ? { title: dataOrTitle, message, type } : dataOrTitle;

    const ref = this.dialog.open<PhAlertComponent, PhAlertData, void>(PhAlertComponent, {
      data,
      width: '500px',
      panelClass: data.panelClass,
      disableClose: true,
    });

    await firstValueFrom(ref.afterClosed());
  }
}
