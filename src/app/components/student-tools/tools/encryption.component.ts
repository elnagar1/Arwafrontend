import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

import { caesar, powMod, rsaKeys } from './tools-logic';
import { IconComponent } from '../../../icons/icon.component';

@Component({
  selector: 'app-encryption',
  standalone: true,
  imports: [IconComponent, FormsModule, TranslatePipe],
  template: `
    <div class="tool-pills">
      <button type="button" class="tool-pill" [class.active]="mode() === 'SYMMETRIC'" (click)="mode.set('SYMMETRIC')">{{ 'TOOLS.CRYPTO_SYMMETRIC' | translate }}</button>
      <button type="button" class="tool-pill" [class.active]="mode() === 'PUBLIC'" (click)="mode.set('PUBLIC')">{{ 'TOOLS.CRYPTO_PUBLIC' | translate }}</button>
    </div>

    @if (mode() === 'SYMMETRIC') {
      <p class="tool-note">{{ 'TOOLS.CRYPTO_SYMMETRIC_ABOUT' | translate }}</p>
      <div class="tool-fields">
        <label style="flex: 3 1 240px">{{ 'TOOLS.CRYPTO_MESSAGE' | translate }}<input type="text" dir="auto" [(ngModel)]="message"></label>
        <label>{{ 'TOOLS.CRYPTO_KEY' | translate }}: <span dir="ltr">{{ key() }}</span><input type="range" min="1" max="25" dir="ltr" [(ngModel)]="key"></label>
      </div>
      <div class="crypto-flow">
        <div class="tool-stat"><span><app-icon name="lock" /> {{ 'TOOLS.CRYPTO_ENCRYPTED' | translate }}</span><strong dir="auto">{{ encrypted() || '—' }}</strong></div>
        <div class="tool-stat"><span><app-icon name="lock-open" /> {{ 'TOOLS.CRYPTO_DECRYPTED' | translate: { key: key() } }}</span><strong dir="auto">{{ decrypted() || '—' }}</strong></div>
      </div>
      <button type="button" class="tool-pill" (click)="showAttempts.set(!showAttempts())">{{ (showAttempts() ? 'TOOLS.CRYPTO_HIDE' : 'TOOLS.CRYPTO_BREAK') | translate }}</button>
      @if (showAttempts()) {
        <p class="tool-note">{{ 'TOOLS.CRYPTO_BREAK_NOTE' | translate }}</p>
        <div class="tool-table-wrap">
          <table class="tool-table">
            @for (attempt of attempts(); track attempt.key) {
              <tr [class.highlight]="attempt.key === key()"><td>{{ attempt.key }}</td><td dir="auto">{{ attempt.text }}</td></tr>
            }
          </table>
        </div>
      }
    } @else {
      <p class="tool-note">{{ 'TOOLS.CRYPTO_PUBLIC_ABOUT' | translate }}</p>
      <div class="tool-fields">
        <label>{{ 'TOOLS.CRYPTO_PRIMES' | translate }}
          <select dir="ltr" [(ngModel)]="primes">
            @for (pair of primePairs; track $index) { <option [ngValue]="pair">p = {{ pair[0] }}, q = {{ pair[1] }}</option> }
          </select>
        </label>
        <label>{{ 'TOOLS.CRYPTO_NUMBER' | translate: { max: keys().n - 1 } }}<input type="number" min="0" [max]="keys().n - 1" dir="ltr" [(ngModel)]="number"></label>
      </div>
      <div class="crypto-flow">
        <div class="tool-stat"><span><app-icon name="globe" /> {{ 'TOOLS.CRYPTO_PUBLIC_KEY' | translate }}</span><strong dir="ltr">(e = {{ keys().e }}, n = {{ keys().n }})</strong></div>
        <div class="tool-stat"><span><app-icon name="key-round" /> {{ 'TOOLS.CRYPTO_PRIVATE_KEY' | translate }}</span><strong dir="ltr">(d = {{ keys().d }}, n = {{ keys().n }})</strong></div>
      </div>
      @if (cipher() !== null) {
        <p class="tool-formula" dir="ltr">
          n = {{ keys().p }} × {{ keys().q }} = {{ keys().n }}<br>
          <app-icon name="lock" /> {{ number() }}<sup>{{ keys().e }}</sup> mod {{ keys().n }} = <strong>{{ cipher() }}</strong><br>
          <app-icon name="lock-open" /> {{ cipher() }}<sup>{{ keys().d }}</sup> mod {{ keys().n }} = <strong>{{ opened() }}</strong>
        </p>
      } @else {
        <p class="tool-error">{{ 'TOOLS.CRYPTO_ERR_NUMBER' | translate: { max: keys().n - 1 } }}</p>
      }
      <p class="tool-note">{{ 'TOOLS.CRYPTO_HTTPS_NOTE' | translate }}</p>
    }
  `,
  styles: `
    .crypto-flow { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 15px; margin: 20px 0; }
    .crypto-flow strong { overflow-wrap: anywhere; }
  `
})
export class EncryptionComponent {
  readonly primePairs = [[3, 11], [5, 11], [7, 13], [11, 13]];

  mode = signal<'SYMMETRIC' | 'PUBLIC'>('SYMMETRIC');
  message = signal('Hello مرحبا');
  key = signal(3);
  showAttempts = signal(false);
  encrypted = computed(() => caesar(this.message(), this.key()));
  decrypted = computed(() => caesar(this.encrypted(), -this.key()));
  attempts = computed(() => Array.from({ length: 25 }, (_, i) => ({ key: i + 1, text: caesar(this.encrypted(), -(i + 1)) })));

  primes = signal(this.primePairs[1]);
  number = signal<number | null>(9);
  keys = computed(() => rsaKeys(this.primes()[0], this.primes()[1]));
  cipher = computed(() => {
    const number = this.number();
    const { e, n } = this.keys();
    return number !== null && Number.isInteger(number) && number >= 0 && number < n ? powMod(number, e, n) : null;
  });
  opened = computed(() => powMod(this.cipher() ?? 0, this.keys().d, this.keys().n));
}
