import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/**
 * Carries the self-hosted @font-face rules (DM Sans, Instrument Serif, Pinyon Script).
 * Rendered once by the wedding shell; kept apart so no single stylesheet passes Angular's style budget.
 */
@Component({
  selector: 'wd-fonts',
  template: '',
  styleUrl: './fonts.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { hidden: '' },
})
export class WdFonts {}
