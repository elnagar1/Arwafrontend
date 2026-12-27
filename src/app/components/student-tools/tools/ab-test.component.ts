import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

import { abPValue, abSampleIsEnough, format } from './tools-logic';

const ALPHA = 0.05;

@Component({
  selector: 'app-ab-test',
  standalone: true,
  imports: [FormsModule, TranslatePipe],
  template: `
    <div class="ab-versions">
      @for (version of versions; track version.name) {
        <section class="tool-stat">
          <h3>{{ 'TOOLS.AB_VERSION' | translate }} {{ version.name }}</h3>
          <div class="tool-fields">
            <label>{{ 'TOOLS.AB_SESSIONS' | translate }}<input type="number" min="1" dir="ltr" [(ngModel)]="version.sessions"></label>
            <label>{{ 'TOOLS.AB_BOUNCES' | translate }}<input type="number" min="0" dir="ltr" [(ngModel)]="version.bounces"></label>
            <label>{{ 'TOOLS.AB_CONVERSIONS' | translate }}<input type="number" min="0" dir="ltr" [(ngModel)]="version.conversions"></label>
          </div>
          @if (isValid(version)) {
            <p class="tool-formula" dir="ltr">CVR = {{ version.conversions() }} ÷ {{ version.sessions() }} × 100 = <strong>{{ rate(version.conversions, version) }}%</strong><br>
              Bounce Rate = {{ version.bounces() }} ÷ {{ version.sessions() }} × 100 = <strong>{{ rate(version.bounces, version) }}%</strong></p>
          } @else {
            <p class="tool-error">{{ 'TOOLS.AB_ERR' | translate }}</p>
          }
        </section>
      }
    </div>

    @if (result(); as test) {
      <p class="tool-result">
        @if (test.p === null || test.difference === 0) {
          {{ 'TOOLS.AB_SAME' | translate }}
        } @else {
          {{ 'TOOLS.AB_HIGHER' | translate: { version: test.difference > 0 ? 'B' : 'A' } }}
          @if (!test.enough) {
            {{ 'TOOLS.AB_SMALL' | translate }}
          } @else {
            {{ (test.p <= alpha ? 'TOOLS.AB_SIGNIFICANT' : 'TOOLS.AB_NOT_SIGNIFICANT') | translate }}
            <bdi dir="ltr">(p = {{ test.p < 0.0001 ? '< 0.0001' : format(test.p, 4) }}, α = {{ alpha }})</bdi>
          }
        }
      </p>
    }
    <p class="tool-note">{{ 'TOOLS.AB_NOTE' | translate }}</p>
  `,
  styles: `.ab-versions { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 20px; }`
})
export class AbTestComponent {
  readonly alpha = ALPHA;
  readonly format = format;
  readonly versions = [
    { name: 'A', sessions: signal<number | null>(1000), bounces: signal<number | null>(520), conversions: signal<number | null>(50) },
    { name: 'B', sessions: signal<number | null>(1000), bounces: signal<number | null>(470), conversions: signal<number | null>(75) }
  ];

  isValid({ sessions, bounces, conversions }: (typeof this.versions)[number]): boolean {
    const total = sessions();
    const isCount = (value: number | null) => value !== null && Number.isInteger(value) && value >= 0 && value <= total!;
    return total !== null && total > 0 && isCount(total) && isCount(bounces()) && isCount(conversions());
  }

  rate(count: () => number | null, version: (typeof this.versions)[number]): string {
    return format((count()! / version.sessions()!) * 100);
  }

  result = computed(() => {
    const [a, b] = this.versions;
    if (!this.isValid(a) || !this.isValid(b)) {
      return null;
    }
    const counts = [a.sessions()!, a.conversions()!, b.sessions()!, b.conversions()!] as const;
    return { p: abPValue(...counts), enough: abSampleIsEnough(...counts), difference: counts[3] / counts[2] - counts[1] / counts[0] };
  });
}
