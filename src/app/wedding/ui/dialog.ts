import { ChangeDetectionStrategy, Component, ViewEncapsulation, ElementRef, effect, input, model, viewChild } from '@angular/core';

let nextId = 0;

/**
 * Centered dialog over a plum scrim. Closes on Escape and on a click outside.
 * <wd-dialog [(open)]="sent" title="Találkozunk!">Szöveg <div dialogActions>…gombok…</div></wd-dialog>
 */
@Component({
  selector: 'wd-dialog',
  styleUrl: './dialog.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div class="wd-scrim" [class.wd-scrim--inline]="inline()" (click)="open.set(false)">
        <div #panel class="wd-dialog" role="dialog" aria-modal="true" tabindex="-1"
             [attr.aria-labelledby]="titleId" (click)="$event.stopPropagation()">
          @if (title()) { <h2 class="wd-dialog__title" [id]="titleId">{{ title() }}</h2> }
          <div class="wd-dialog__body"><ng-content /></div>
          <div class="wd-dialog__actions"><ng-content select="[dialogActions]" /></div>
        </div>
      </div>
    }
  `,
  host: { '(document:keydown.escape)': 'open() && open.set(false)' },
})
export class WdDialog {
  readonly open = model(false);
  readonly title = input<string>();
  /** Position inside the nearest positioned parent instead of the viewport. */
  readonly inline = input(false);

  protected readonly titleId = `wd-dialog-${nextId++}`;
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  constructor() {
    effect(() => this.panel()?.nativeElement.focus());
  }
}
