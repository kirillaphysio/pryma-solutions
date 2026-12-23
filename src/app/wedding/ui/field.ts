import { ChangeDetectionStrategy, Component, ViewEncapsulation, Directive, input } from '@angular/core';

/**
 * Labelled field (48px tall, 12px radius). Works with any native control and Angular forms:
 * <label wdField label="Teljes név" [error]="nameError()"><input wdControl formControlName="name" /></label>
 * Same for <select wdControl> and <textarea wdControl>.
 */
@Component({
  selector: 'label[wdField]',
  styleUrl: './field.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (label()) { <span class="wd-field__label">{{ label() }}</span> }
    <ng-content />
    @if (error() || hint()) { <span class="wd-field__hint" [attr.role]="error() ? 'alert' : null">{{ error() || hint() }}</span> }
  `,
  host: { class: 'wd-field', '[class.is-error]': '!!error()' },
})
export class WdField {
  readonly label = input<string>();
  readonly hint = input<string>();
  /** Replaces the hint and turns the field red. */
  readonly error = input<string | null>();
}

@Directive({
  selector: 'input[wdControl], select[wdControl], textarea[wdControl]',
  host: { class: 'wd-field__control' },
})
export class WdControl {}
