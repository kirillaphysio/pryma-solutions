import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';
import { WdIcon } from './icon';
import { WdIconName } from './icons';

export type WdButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'sun' | 'on-dark';

/**
 * Pill button; one filled primary per view.
 * <button wdButton size="lg" iconRight="arrow-right">Visszajelzés</button>
 * <a wdButton variant="outline" icon="map-pin" href="…">Térkép</a>
 */
@Component({
  selector: 'button[wdButton], a[wdButton]',
  imports: [WdIcon],
  styleUrl: './button.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (icon(); as i) { <wd-icon [name]="i" [size]="iconSize()" /> }
    <ng-content />
    @if (iconRight(); as i) { <wd-icon [name]="i" [size]="iconSize()" /> }
  `,
  host: { '[class]': 'classes()' },
})
export class WdButton {
  readonly variant = input<WdButtonVariant>('primary');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly icon = input<WdIconName>();
  readonly iconRight = input<WdIconName>();

  protected readonly iconSize = computed(() => (this.size() === 'lg' ? 20 : 18));
  protected readonly classes = computed(
    () => `wd-btn wd-btn--${this.variant()}` + (this.size() !== 'md' ? ` wd-btn--${this.size()}` : ''),
  );
}
