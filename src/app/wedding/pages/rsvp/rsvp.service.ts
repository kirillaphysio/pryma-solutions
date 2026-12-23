import { Injectable, inject, isDevMode } from '@angular/core';
import { WEDDING_CONFIG } from '../../wedding.config';

export interface RsvpReply {
  name: string;
  email: string;
  attending: 'yes' | 'no';
  guests: string;
  diet: string[];
  message: string;
  /** Honeypot: people never see or fill it; bots do. */
  website: string;
}

@Injectable({ providedIn: 'root' })
export class RsvpService {
  private readonly config = inject(WEDDING_CONFIG);

  /**
   * Posts the reply to the Apps Script web app. Sent as text/plain, which needs no CORS preflight
   * (Apps Script cannot answer one). Resolves only when the script itself answers `{ ok: true }`.
   */
  async send(reply: RsvpReply): Promise<void> {
    const url = this.config.rsvpEndpoint;
    if (!url) {
      // In production a missing address must show the error, not the "we got it" dialog.
      if (!isDevMode()) throw new Error('[wedding] rsvpEndpoint is not set');
      console.warn('[wedding] rsvpEndpoint is not set; reply not sent:', reply);
      await new Promise((r) => setTimeout(r, 500));
      return;
    }
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...reply, sentAt: new Date().toISOString() }),
    });
    // A script error or a wrong deployment answers with an HTML page, which fails to parse.
    const result = await response.json();
    if (!response.ok || result?.ok !== true) throw new Error('[wedding] the reply was not saved');
  }
}
