import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, ViewEncapsulation, afterNextRender, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { WEDDING } from './data/content';
import { WdEnvelope } from './envelope/envelope';
import { WdButton, WdFonts } from './ui';

/** sessionStorage key: the envelope is opened once per browsing session. */
const OPENED = 'wd-envelope-opened';

/**
 * Frame of every /wedding page: its own header, and the design system's styles.
 * Encapsulation is off on purpose: wedding-shell.scss puts every rule under .wd-root,
 * so the styles reach the pages below without touching the rest of the site.
 */
@Component({
  selector: 'wd-wedding-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, WdButton, WdFonts, WdEnvelope],
  templateUrl: './wedding-shell.html',
  styleUrl: './wedding-shell.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeddingShell {
  protected readonly w = WEDDING;

  /**
   * Only visitors arriving on the front page get the envelope; a link to a subpage goes straight in.
   * Decided on the server too, so the prerendered page is covered from the first paint.
   */
  protected readonly envelope = signal(/^\/wedding\/?$/.test(inject(Location).path().split(/[?#]/)[0]));
  /** Set in the browser once the envelope is really staying: the page behind it goes inert. */
  protected readonly sealed = signal(false);

  constructor() {
    afterNextRender(() => {
      if (!this.envelope()) return;
      let seen = false;
      try { seen = !!sessionStorage.getItem(OPENED); } catch { /* storage blocked: show it */ }
      if (seen) this.envelope.set(false);
      else this.sealed.set(true);
    });

    const title = inject(Title);
    const meta = inject(Meta);
    const previousTitle = title.getTitle();
    title.setTitle(`${WEDDING.couple.a} és ${WEDDING.couple.b} · ${WEDDING.dateShort}`);
    // A private invitation: keep it out of search engines.
    meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    meta.updateTag({ property: 'og:title', content: `${WEDDING.couple.a} és ${WEDDING.couple.b} esküvője` });
    meta.updateTag({ property: 'og:description', content: `${WEDDING.dateLabel} · ${WEDDING.venue.name}` });
    inject(DestroyRef).onDestroy(() => {
      title.setTitle(previousTitle);
      meta.removeTag('name="robots"');
      meta.removeTag('property="og:title"');
      meta.removeTag('property="og:description"');
    });
  }

  protected onOpened() {
    this.envelope.set(false);
    this.sealed.set(false);
    try { sessionStorage.setItem(OPENED, '1'); } catch { /* it just shows again next time */ }
  }
}
