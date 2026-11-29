import { PhDialogTypeEnum } from '../enums/ph-dialog-type.enum';

export interface PhDialogStyleConfig {
  borderTopColor?: string;
  borderTopWidth?: string;
  backgroundColor?: string;
  titleColor?: string;
  messageColor?: string;
  titleFontSize?: string;
  messageFontSize?: string;
  borderRadius?: string;
  confirmBackground?: string;
  confirmColor?: string;
  cancelBackground?: string;
  cancelColor?: string;
  panelClass?: string | string[];
}

export interface PhAlertData extends PhDialogStyleConfig {
  title: string;
  message?: string;
  confirmText?: string;
  type?: PhDialogTypeEnum | null;
}

export interface PhConfirmData extends PhDialogStyleConfig {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: PhDialogTypeEnum | null;
}
