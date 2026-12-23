import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, output } from '@angular/core';

/** Selectable chip (dietary needs, teams). <button wdTag [selected]="on" (click)="toggle()">Vegán</button> */
@Component({
  selector: 'button[wdTag]',
  styleUrl: './tag.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content />
    @if (removable()) {
      <span class="wd-tag__x" role="button" aria-label="Eltávolítás" (click)="$event.stopPropagation(); removed.emit()">×</span>
    }`,
  host: { class: 'wd-tag', '[class.is-selected]': 'selected()', '[attr.aria-pressed]': 'selected()', type: 'button' },
})
export class WdTag {
  readonly selected = input(false);
  readonly removable = input(false);
  readonly removed = output<void>();
}
