import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

/** Hover/focus bubble above the child. <wd-tooltip label="Térkép"><button wdIconButton …></button></wd-tooltip> */
@Component({
  selector: 'wd-tooltip',
  styleUrl: './tooltip.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content /><span class="wd-tip__bubble" role="tooltip">{{ label() }}</span>`,
  host: { class: 'wd-tip' },
})
export class WdTooltip {
  readonly label = input.required<string>();
}
