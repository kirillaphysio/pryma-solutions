import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/**
 * Checkbox, radio and switch around a native input, so Angular forms bind to the input itself:
 * <label wdRadio><input type="radio" formControlName="attending" value="yes" /> Örömmel jövök</label>
 * <label wdCheckbox><input type="checkbox" formControlName="shuttle" /> Kérek transzfert</label>
 * <label wdSwitch><input type="checkbox" formControlName="songs" /> Dalkérés</label>
 */
@Component({
  selector: 'label[wdCheckbox]',
  styleUrl: './choice.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content select="input" /><span class="wd-choice__box" aria-hidden="true"></span><ng-content />`,
  host: { class: 'wd-choice wd-choice--check' },
})
export class WdCheckbox {}

@Component({
  selector: 'label[wdRadio]',
  styleUrl: './choice.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content select="input" /><span class="wd-choice__box" aria-hidden="true"></span><ng-content />`,
  host: { class: 'wd-choice wd-choice--radio' },
})
export class WdRadio {}

@Component({
  selector: 'label[wdSwitch]',
  styleUrl: './choice.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content select="input" /><span class="wd-switch__track" aria-hidden="true"></span><ng-content />`,
  host: { class: 'wd-switch' },
})
export class WdSwitch {}
