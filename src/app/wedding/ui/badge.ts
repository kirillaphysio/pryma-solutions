import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

/** Small uppercase pill for eyebrows and statuses. <wd-badge tone="apricot">A nagy nap</wd-badge> */
@Component({
  selector: 'wd-badge',
  template: '<ng-content />',
  styleUrl: './badge.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"wd-badge wd-badge--" + tone()' },
})
export class WdBadge {
  readonly tone = input<'blush' | 'apricot' | 'berry' | 'ink' | 'sage'>('blush');
}
