import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { WD_ICONS, WdIconName } from './icons';

/** Lucide line icon, 2px stroke, tinted with currentColor. Decorative unless a `label` is given. */
@Component({
  selector: 'wd-icon',
  template: '',
  styleUrl: './icon.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'wd-icon-svg',
    '[innerHTML]': 'svg()',
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
    '[style.color]': 'color()',
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label() ?? null',
    '[attr.aria-hidden]': 'label() ? null : "true"',
  },
})
export class WdIcon {
  readonly name = input.required<WdIconName>();
  readonly size = input(20);
  readonly color = input<string>();
  readonly label = input<string>();

  private readonly sanitizer = inject(DomSanitizer);
  // The markup comes only from the fixed WD_ICONS table, never from user input.
  protected readonly svg = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${WD_ICONS[this.name()]}</svg>`,
    ),
  );
}
