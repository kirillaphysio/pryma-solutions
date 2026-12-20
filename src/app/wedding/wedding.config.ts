import { InjectionToken } from '@angular/core';

export interface WeddingConfig {
  /**
   * The Google Apps Script web app URL (…/exec) that writes replies into the Google Sheet.
   * Empty: `ng serve` only logs replies to the console, a production build shows a send error.
   * Setup steps are in README.md.
   */
  rsvpEndpoint: string;
}

export const WEDDING_CONFIG = new InjectionToken<WeddingConfig>('WEDDING_CONFIG', {
  providedIn: 'root',
  factory: () => ({ rsvpEndpoint: '' }),
});
