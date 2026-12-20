import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';
import { WdIcon } from './icon';
import { WdIconName } from './icons';

/** Circular icon-only button, at least 40px. <button wdIconButton icon="music" label="Zene"></button> */
@Component({
  selector: 'button[wdIconButton]',
  imports: [WdIcon],
  styleUrl: './icon-button.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<wd-icon [name]="icon()" [size]="size() === 'lg' ? 24 : 20" />`,
  host: { '[class]': 'classes()', '[attr.aria-label]': 'label()', type: 'button' },
})
export class WdIconButton {
  readonly icon = input.required<WdIconName>();
  readonly label = input.required<string>();
  readonly variant = input<'primary' | 'soft' | 'ghost'>('soft');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  protected readonly classes = computed(
    () => `wd-iconbtn wd-iconbtn--${this.variant()}` + (this.size() !== 'md' ? ` wd-iconbtn--${this.size()}` : ''),
  );
}
