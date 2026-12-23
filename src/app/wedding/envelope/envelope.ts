import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { WEDDING } from '../data/content';

/** Keep both in step with the timeline at the top of envelope.scss. */
const FLIGHT_MS = 2400;
const OPEN_MS = 3600;

/**
 * Closed envelope on a white page. Clicking the seal opens it; the seal floats down to where the
 * front page's setting sun is, the sky turns, and the overlay fades into the identical scene below.
 * <wd-envelope [live]="ready" (opened)="remove()" />
 */
@Component({
  selector: 'wd-envelope',
  templateUrl: './envelope.html',
  styleUrl: './envelope.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'wd-env',
    role: 'dialog',
    tabindex: '-1',
    'aria-modal': 'true',
    '[attr.aria-label]': 'w.envelope.eyebrow',
    '[class.is-live]': 'live()',
    '[class.is-opening]': 'opening()',
  },
})
export class WdEnvelope {
  /** True once running in the browser and staying on screen: locks scrolling and takes focus. */
  readonly live = input(false);
  readonly opened = output<void>();

  protected readonly w = WEDDING;
  protected readonly opening = signal(false);
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly sun = viewChild.required<ElementRef<HTMLElement>>('sun');
  private readonly gold = viewChild.required<ElementRef<HTMLElement>>('gold');
  private readonly dusk = viewChild.required<ElementRef<HTMLElement>>('dusk');
  private readonly ground = viewChild.required<ElementRef<HTMLElement>>('ground');
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => {
      if (this.live()) this.host.nativeElement.focus({ preventScroll: true });
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected open() {
    if (this.opening()) return;
    // The front page is already rendered underneath: its sun is where the seal has to land.
    const find = (s: string) => this.document.querySelector(s)?.getBoundingClientRect();
    scrollTo(0, 0);
    const hero = find('.hero');
    const target = find('.hero__sun');
    const horizon = find('.hero__horizon');
    if (!hero || !target || !horizon || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.opened.emit();
      return;
    }
    this.opening.set(true);
    this.paintScene(hero, horizon);
    this.floatSeal(target);
    this.timer = setTimeout(() => this.opened.emit(), OPEN_MS);
  }

  /** Lines the overlay's sky and ground up with the hero, so the final cross-fade has no seam. */
  private paintScene(hero: DOMRect, horizon: DOMRect) {
    const { top, height } = this.host.nativeElement.getBoundingClientRect();
    // First layer: the hero's gradient. Second: its last colour, on down to the bottom of the screen.
    const below = Math.max(0, top + height - hero.bottom);
    for (const sky of [this.gold().nativeElement, this.dusk().nativeElement]) {
      sky.style.backgroundSize = `100% ${hero.height}px, 100% ${below}px`;
      sky.style.backgroundPosition = `0 ${hero.top - top}px, 0 100%`;
    }
    this.ground().nativeElement.style.top = `${horizon.top - top}px`;
  }

  /** Carries the seal along one unbroken arc, up a little and then down, growing into the sun. */
  private floatSeal(to: DOMRect) {
    const el = this.sun().nativeElement;
    const from = el.getBoundingClientRect();
    const origin = this.host.nativeElement.getBoundingClientRect();
    const x0 = from.left + from.width / 2 - origin.left;
    const y0 = from.top + from.height / 2 - origin.top;
    const x1 = to.left + to.width / 2 - origin.left;
    const y1 = to.top + to.height / 2 - origin.top;
    // Points on a quadratic curve; the easing below runs over the whole path, so it never stalls.
    const lift = Math.min(y0, y1) - 160;
    const frames = Array.from({ length: 31 }, (_, i) => {
      const t = i / 30;
      const size = from.width + (to.width - from.width) * t;
      const cx = x0 + (x1 - x0) * t;
      const cy = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * lift + t ** 2 * y1;
      return {
        left: `${cx - size / 2}px`,
        top: `${cy - size / 2}px`,
        width: `${size}px`,
        height: `${size}px`,
      };
    });
    el.animate(frames, { duration: FLIGHT_MS, delay: 300, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'forwards' });
  }
}
