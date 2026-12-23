import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING } from '../../data/content';
import { WdBadge, WdButton, WdCard } from '../../ui';

/** Where to sleep after the party: the couple's recommendation near the venue. */
@Component({
  selector: 'wd-stay-page',
  imports: [WdBadge, WdButton, WdCard],
  templateUrl: './stay-page.html',
  styleUrl: './stay-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StayPage {
  protected readonly t = WEDDING.stay;
}
