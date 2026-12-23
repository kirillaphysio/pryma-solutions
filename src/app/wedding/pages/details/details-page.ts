import { ChangeDetectionStrategy, Component, DOCUMENT, afterNextRender, inject, signal } from '@angular/core';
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
  private readonly document = inject(DOCUMENT);

  constructor() {
    // A prerendered page carries the build day's number; refresh it in the browser.
    afterNextRender(() => this.days.set(daysLeft()));
  }

  /** Downloads an .ics file the phone or computer adds to its calendar. */
  protected addToCalendar() {
    const { start, end, title } = this.w.calendar;
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//pryma-solutions//wedding//HU', 'BEGIN:VEVENT',
      `UID:wedding-${start}@pryma-solutions.hu`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
      `DTSTART:${start}`, `DTEND:${end}`,
      `SUMMARY:${title}`, `LOCATION:${this.w.venue.name}\\, ${this.w.venue.address.replace(/,/g, '\\,')}`,
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = Object.assign(this.document.createElement('a'), { href: url, download: 'eskuvo.ics' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
