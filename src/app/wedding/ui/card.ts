import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

export type WdCardVariant = 'plain' | 'raised' | 'blush' | 'cream' | 'sunset' | 'dusk' | 'arch';

/** Rounded 28px surface. `arch` for the arched-window motif, `sunset`/`dusk` for feature moments. */
@Component({
  selector: 'wd-card, [wdCard]',
  template: '<ng-content />',
  styleUrl: './card.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"wd-card" + (variant() !== "plain" ? " wd-card--" + variant() : "")' },
})
export class WdCard {
  readonly variant = input<WdCardVariant>('plain');
}
