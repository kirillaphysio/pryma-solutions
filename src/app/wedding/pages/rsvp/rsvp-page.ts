import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WEDDING } from '../../data/content';
import { WdBadge, WdButton, WdCard, WdControl, WdDialog, WdField, WdRadio, WdTag, WdToast } from '../../ui';
import { RsvpService } from './rsvp.service';

@Component({
  selector: 'wd-rsvp-page',
  imports: [ReactiveFormsModule, WdBadge, WdButton, WdCard, WdControl, WdDialog, WdField, WdRadio, WdTag, WdToast],
  templateUrl: './rsvp-page.html',
  styleUrl: './rsvp-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RsvpPage {
  protected readonly t = WEDDING.rsvp;
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly rsvp = inject(RsvpService);

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    attending: this.fb.control<'yes' | 'no'>('yes'),
    guests: [this.t.guests[0]],
    dietOther: ['', Validators.maxLength(100)],
    message: ['', Validators.maxLength(1000)],
    website: [''], // honeypot
  });
  protected readonly otherDiet = 'Egyéb';
  protected readonly diet = signal<string[]>([]);
  protected readonly attending = toSignal(this.form.controls.attending.valueChanges, { initialValue: 'yes' as const });
  protected readonly sending = signal(false);
  protected readonly failed = signal(false);
  protected readonly sent = signal(false);
  private readonly submitted = signal(false);

  // A new object on every edit, so the errors below follow each keystroke. The status alone can stay 'INVALID'.
  private readonly value = toSignal(this.form.valueChanges, { initialValue: this.form.value });
  protected readonly nameError = computed(() =>
    this.submitted() && this.value() && this.form.controls.name.invalid ? 'Kérjük, add meg a neved.' : null);
  protected readonly emailError = computed(() =>
    this.submitted() && this.value() && this.form.controls.email.invalid ? 'Kérjük, adj meg egy érvényes e-mail-címet.' : null);

  protected toggleDiet(d: string) {
    this.diet.update((list) => (list.includes(d) ? list.filter((x) => x !== d) : [...list, d]));
  }

  protected async submit() {
    this.submitted.set(true);
    this.form.updateValueAndValidity();
    if (this.form.invalid || this.sending()) return;
    this.sending.set(true);
    this.failed.set(false);
    const { dietOther, ...v } = this.form.getRawValue();
    const yes = v.attending === 'yes';
    // What the guest typed travels with the choice, so it needs no column of its own.
    const other = dietOther.trim();
    const diet = this.diet().map((d) => (d === this.otherDiet && other ? `${d}: ${other}` : d));
    try {
      await this.rsvp.send({ ...v, guests: yes ? v.guests : '', diet: yes ? diet : [] });
      this.sent.set(true);
    } catch {
      this.failed.set(true);
    } finally {
      this.sending.set(false);
    }
  }
}
