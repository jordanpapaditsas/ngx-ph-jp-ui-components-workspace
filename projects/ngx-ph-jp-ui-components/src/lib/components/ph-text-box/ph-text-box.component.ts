import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  forwardRef,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { A11yModule } from '@angular/cdk/a11y';

/**
 * @description
 * Text input (`<ph-text-box>`) implementing `ControlValueAccessor`
 * for use with `formControl`, `formControlName`, or `value model() which works both ways with input/output`.
 *
 * @example
 * ```html
 * <ph-text-box
 *   placeholder="Enter name"
 *   type="text"
 *   [disabled]="isSaving()"
 *   (keyUpEnter)="onSubmit()"
 * />
 * ```
 *  @example
 * ```html
 * <ph-text-box
 *   placeholder="Enter name"
 *   type="text"
 *   [(value)]="name"
 *   (keyUpEnter)="onSubmit()"
 * />
 * ```
 */
@Component({
  selector: 'ph-text-box',
  templateUrl: './ph-text-box.component.html',
  styleUrls: ['./ph-text-box.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PhTextBoxComponent),
      multi: true,
    },
  ],
  imports: [A11yModule],
})
export class PhTextBoxComponent implements ControlValueAccessor {
  readonly inputEl = viewChild<ElementRef<HTMLInputElement>>('input');
  readonly placeholder = input<string>('');
  readonly readOnly = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly customCss = input<string[]>([]);
  readonly type = input<string>('text');
  readonly autocomplete = input<string>('off');
  readonly tabIndex = input<number>(0);

  readonly value = model<string>('');
  readonly textInput = output<string>();
  readonly keyUpEnter = output<KeyboardEvent>();

  readonly isDisabledByForm = signal<boolean>(false);

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(val: string | null | undefined): void {
    this.value.set(val ?? '');
  }

  registerOnChange(fn: (val: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabledByForm.set(isDisabled);
  }

  handleInput(event: Event): void {
    const nextValue = (event.target as HTMLInputElement).value;
    this.value.set(nextValue);
    this.onChange(nextValue);
    this.textInput.emit(nextValue);
  }

  handleBlur(): void {
    this.onTouched();
  }

  handleEnter(event: Event): void {
    this.keyUpEnter.emit(event as KeyboardEvent);
  }

  focus(): void {
    this.inputEl()?.nativeElement.focus();
  }
}
