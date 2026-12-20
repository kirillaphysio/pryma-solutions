import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';
import { WdIcon } from './icon';
import { WdIconName } from './icons';

/** Plum pill notification. Position it yourself. <wd-toast>Válasz elmentve</wd-toast> */
@Component({
  selector: 'wd-toast',
  imports: [WdIcon],
  styleUrl: './toast.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="wd-toast__dot"><wd-icon [name]="icon() ?? (tone() === 'error' ? 'x' : 'check')" [size]="16" /></span><ng-content />`,
  host: { class: 'wd-toast', '[class.wd-toast--error]': 'tone() === "error"', '[attr.role]': 'tone() === "error" ? "alert" : "status"' },
})
export class WdToast {
  readonly tone = input<'success' | 'error'>('success');
  readonly icon = input<WdIconName>();
}
