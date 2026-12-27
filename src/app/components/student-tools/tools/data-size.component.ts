import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

import { SIZE_UNITS, SizeUnit, bestUnit, format, fromBits, toBits } from './tools-logic';

@Component({
  selector: 'app-data-size',
  standalone: true,
  imports: [FormsModule, TranslatePipe],
  template: `
    <div class="tool-pills">
      @for (kind of kinds; track kind) {
        <button type="button" class="tool-pill" [class.active]="mode() === kind" (click)="mode.set(kind)">{{ 'TOOLS.SIZE_MODE_' + kind | translate }}</button>
      }
    </div>

    <div class="tool-fields">
      @switch (mode()) {
        @case ('UNITS') {
          <label>{{ 'TOOLS.SIZE_VALUE' | translate }}<input type="number" min="0" dir="ltr" [(ngModel)]="value"></label>
          <label>{{ 'TOOLS.SIZE_UNIT' | translate }}
            <select dir="ltr" [(ngModel)]="unit">
              @for (option of units; track option) { <option [value]="option">{{ option }}</option> }
            </select>
          </label>
        }
        @case ('IMAGE') {
          <label>{{ 'TOOLS.SIZE_WIDTH' | translate }}<input type="number" min="0" dir="ltr" [(ngModel)]="width"></label>
          <label>{{ 'TOOLS.SIZE_HEIGHT' | translate }}<input type="number" min="0" dir="ltr" [(ngModel)]="height"></label>
          <label>{{ 'TOOLS.SIZE_DEPTH' | translate }}
            <select dir="ltr" [(ngModel)]="depth">
              @for (option of [1, 4, 8, 16, 24, 32]; track option) { <option [ngValue]="option">{{ option }} bit</option> }
            </select>
          </label>
        }
        @case ('AUDIO') {
          <label>{{ 'TOOLS.SIZE_RATE' | translate }}<input type="number" min="0" dir="ltr" [(ngModel)]="rate"></label>
          <label>{{ 'TOOLS.SIZE_BITS' | translate }}
            <select dir="ltr" [(ngModel)]="sampleBits">
              @for (option of [8, 16, 24]; track option) { <option [ngValue]="option">{{ option }} bit</option> }
            </select>
          </label>
          <label>{{ 'TOOLS.SIZE_CHANNELS' | translate }}
            <select [(ngModel)]="channels">
              <option [ngValue]="1">{{ 'TOOLS.SIZE_MONO' | translate }}</option>
              <option [ngValue]="2">{{ 'TOOLS.SIZE_STEREO' | translate }}</option>
            </select>
          </label>
          <label>{{ 'TOOLS.SIZE_SECONDS' | translate }}<input type="number" min="0" dir="ltr" [(ngModel)]="seconds"></label>
        }
      }
      <label>{{ 'TOOLS.SIZE_SPEED' | translate }}<input type="number" min="0" dir="ltr" [(ngModel)]="speed"></label>
    </div>

    @if (bits() !== null) {
      @if (formula()) { <p class="tool-formula" dir="ltr">{{ formula() }}</p> }
      <div class="tool-stats">
        @for (row of conversions(); track row.unit) {
          <div class="tool-stat" [class.highlight]="row.unit === best()"><span dir="ltr">{{ row.unit }}</span><strong dir="ltr">{{ row.value }}</strong></div>
        }
      </div>
      @if (transferSeconds() !== null) {
        <p class="tool-result">{{ 'TOOLS.SIZE_TIME' | translate }} <strong dir="ltr">{{ transferSeconds() }}</strong> {{ 'TOOLS.SIZE_SECOND_UNIT' | translate }}</p>
      }
    } @else {
      <p class="tool-error">{{ 'TOOLS.ERR_POSITIVE' | translate }}</p>
    }
    <p class="tool-note">{{ 'TOOLS.SIZE_NOTE' | translate }}</p>
  `
})
export class DataSizeComponent {
  readonly kinds = ['UNITS', 'IMAGE', 'AUDIO'] as const;
  readonly units = SIZE_UNITS;

  mode = signal<(typeof this.kinds)[number]>('UNITS');
  value = signal<number | null>(1);
  unit = signal<SizeUnit>('GB');
  width = signal<number | null>(1920);
  height = signal<number | null>(1080);
  depth = signal(24);
  rate = signal<number | null>(44100);
  sampleBits = signal(16);
  channels = signal(2);
  seconds = signal<number | null>(60);
  speed = signal<number | null>(20);

  private factors = computed(() => ({
    UNITS: [this.value()],
    IMAGE: [this.width(), this.height(), this.depth()],
    AUDIO: [this.rate(), this.sampleBits(), this.channels(), this.seconds()]
  })[this.mode()]);

  bits = computed(() => {
    const factors = this.factors();
    if (factors.some((factor) => factor === null || factor < 0)) {
      return null;
    }
    return this.mode() === 'UNITS' ? toBits(factors[0]!, this.unit()) : factors.reduce<number>((product, factor) => product * factor!, 1);
  });
  best = computed(() => bestUnit(this.bits() ?? 0));
  conversions = computed(() => SIZE_UNITS.map((unit) => ({ unit, value: format(fromBits(this.bits() ?? 0, unit), 4) })));
  formula = computed(() => {
    const bits = this.bits()!;
    return this.mode() === 'UNITS' ? '' : `${this.factors().join(' × ')} = ${format(bits)} bit ÷ 8 = ${format(bits / 8)} B`;
  });
  /** Network speeds use 1 Mbps = 1,000,000 bits a second. */
  transferSeconds = computed(() => {
    const speed = this.speed();
    return speed && speed > 0 ? format(this.bits()! / (speed * 1_000_000), 3) : null;
  });
}
