import { ChangeDetectionStrategy, Component, afterNextRender, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WEDDING } from '../../data/content';
import { WdBadge, WdButton, WdCard, WdIcon } from '../../ui';

/** Whole days from today (in Budapest) to the wedding day. */
function daysLeft(now = new Date()): number {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en', { timeZone: 'Europe/Budapest', year: 'numeric', month: 'numeric', day: 'numeric' })
      .formatToParts(now).map((x) => [x.type, x.value]),
  );
  const today = Date.UTC(+p['year'], +p['month'] - 1, +p['day']);
  const { year, month, day } = WEDDING.date;
  return Math.max(0, Math.round((Date.UTC(year, month - 1, day) - today) / 864e5));
}

@Component({
  selector: 'wd-details-page',
  imports: [RouterLink, WdBadge, WdButton, WdCard, WdIcon],
  templateUrl: './details-page.html',
  styleUrl: './details-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetailsPage {
  protected readonly w = WEDDING;
  protected readonly days = signal(daysLeft());

  constructor() {
    // A prerendered page carries the build day's number; refresh it in the browser.
    afterNextRender(() => this.days.set(daysLeft()));
  }
}
