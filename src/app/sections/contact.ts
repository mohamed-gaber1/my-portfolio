import { Component, ElementRef, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { PROFILE } from '../portfolio.data';
import { AppLink } from '../shared/app-link';
import { Icon } from '../shared/icon';
import { Reveal } from '../shared/reveal';

type Field = 'name' | 'email' | 'message';

const minText = (min: number) => (c: AbstractControl): ValidationErrors | null =>
  String(c.value).trim().length >= min ? null : { short: true };

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, AppLink, Icon, Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly p = PROFILE;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [minText(2), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.pattern(/^\s*[^\s@]+@[^\s@]+\.[^\s@]{2,}\s*$/), Validators.maxLength(120)]],
    message: ['', [minText(10), Validators.maxLength(2000)]],
  });
  protected readonly status = signal<{ text: string; error: boolean } | null>(null);
  protected readonly sending = signal(false);

  protected invalid(field: Field): boolean {
    const c = this.form.controls[field];
    return c.invalid && c.touched;
  }

  protected async submit(): Promise<void> {
    this.status.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const first = (['name', 'email', 'message'] as const).find((f) => this.form.controls[f].invalid);
      this.host.nativeElement.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }

    const raw = this.form.getRawValue();
    const data = { name: raw.name.trim(), email: raw.email.trim(), message: raw.message.trim() };

    if (this.p.formEndpoint) {
      this.sending.set(true);
      try {
        const res = await fetch(this.p.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        this.form.reset();
        this.status.set({ text: 'Message sent. Thank you.', error: false });
      } catch {
        this.status.set({ text: "The message couldn't be sent. Please try again, or use LinkedIn.", error: true });
      } finally {
        this.sending.set(false);
      }
    } else if (this.p.email) {
      const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
      location.href = `mailto:${this.p.email}?subject=${subject}&body=${body}`;
      this.status.set({ text: 'Your email app should open with the message ready to send.', error: false });
    } else {
      this.status.set({ text: "This form isn't connected yet, so your message was not sent.", error: true });
    }
  }
}
