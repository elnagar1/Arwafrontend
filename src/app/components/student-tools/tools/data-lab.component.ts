import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

import { format, parseNumbers, summarize } from './tools-logic';

@Component({
  selector: 'app-data-lab',
  standalone: true,
  imports: [FormsModule, TranslatePipe],
  template: `
    <div class="tool-fields">
      <label style="flex: 3 1 260px">{{ 'TOOLS.DATA_INPUT' | translate }}<textarea rows="2" dir="ltr" [(ngModel)]="text"></textarea></label>
      <label>{{ 'TOOLS.DATA_MISSING' | translate }}
        <select [(ngModel)]="fill">
          <option value="skip">{{ 'TOOLS.DATA_SKIP' | translate }}</option>
          <option value="mean">{{ 'TOOLS.DATA_MEAN' | translate }}</option>
          <option value="median">{{ 'TOOLS.DATA_MEDIAN' | translate }}</option>
        </select>
      </label>
    </div>

    @if (parsed().invalid.length) {
      <p class="tool-error">{{ 'TOOLS.ERR_NOT_NUMBERS' | translate }} <bdi>{{ parsed().invalid.join(' ، ') }}</bdi></p>
    }
    @if (analysis(); as data) {
      <div class="tool-stats">
        <div class="tool-stat"><span>{{ 'TOOLS.DATA_COUNT' | translate }}</span><strong>{{ data.rows.length }}</strong></div>
        <div class="tool-stat"><span>{{ 'TOOLS.DATA_MISSING_COUNT' | translate }}</span><strong>{{ data.missing }}</strong></div>
        <div class="tool-stat"><span>{{ 'TOOLS.DATA_MEAN' | translate }}</span><strong dir="ltr">{{ format(data.summary.mean) }}</strong></div>
        <div class="tool-stat"><span>{{ 'TOOLS.DATA_MEDIAN' | translate }}</span><strong dir="ltr">{{ format(data.summary.median) }}</strong></div>
        <div class="tool-stat"><span>{{ 'TOOLS.DATA_MIN' | translate }}</span><strong dir="ltr">{{ format(data.summary.min) }}</strong></div>
        <div class="tool-stat"><span>{{ 'TOOLS.DATA_MAX' | translate }}</span><strong dir="ltr">{{ format(data.summary.max) }}</strong></div>
        <div class="tool-stat"><span>{{ 'TOOLS.DATA_SD' | translate }}</span><strong dir="ltr">{{ format(data.summary.sd) }}</strong></div>
      </div>

      <p class="tool-formula" dir="ltr">Min–Max = (x − {{ format(data.summary.min) }}) ÷ ({{ format(data.summary.max) }} − {{ format(data.summary.min) }})<br>
        z = (x − {{ format(data.summary.mean) }}) ÷ {{ format(data.summary.sd) }}</p>
      <div class="tool-table-wrap">
        <table class="tool-table">
          <tr><th>x</th><th>Min–Max (0–1)</th><th>{{ 'TOOLS.DATA_Z' | translate }}</th><th>{{ 'TOOLS.DATA_CHECK' | translate }}</th></tr>
          @for (row of data.rows; track $index) {
            <tr [class.highlight]="row.outlier">
              <td dir="ltr">{{ format(row.x) }}</td><td dir="ltr">{{ row.scaled }}</td><td dir="ltr">{{ row.z }}</td>
              <td>{{ row.filled ? ('TOOLS.DATA_FILLED' | translate) : '' }} {{ row.outlier ? ('TOOLS.DATA_OUTLIER' | translate) : '' }}</td>
            </tr>
          }
        </table>
      </div>
      <p class="tool-note">{{ 'TOOLS.DATA_NOTE' | translate }}</p>
    } @else {
      <p class="tool-error">{{ 'TOOLS.DATA_ERR' | translate }}</p>
    }
  `
})
export class DataLabComponent {
  readonly format = format;
  text = signal('12, 15, 14, ?, 10, 18, 95, 13, 14');
  fill = signal<'skip' | 'mean' | 'median'>('skip');
  parsed = computed(() => parseNumbers(this.text()));

  analysis = computed(() => {
    const { values } = this.parsed();
    const known = values.filter((value) => value !== null);
    if (known.length < 2) {
      return null;
    }
    const fill = this.fill();
    const substitute = fill === 'skip' ? null : summarize(known)[fill];
    const used = values.map((value) => ({ x: value ?? substitute, filled: value === null })).filter((row): row is { x: number; filled: boolean } => row.x !== null);
    const summary = summarize(used.map((row) => row.x));
    // With no spread there is nothing to scale by.
    const scale = (value: number, by: number) => (by === 0 ? '—' : format(value / by, 3));
    return {
      summary,
      missing: values.length - known.length,
      rows: used.map((row) => ({
        ...row,
        scaled: scale(row.x - summary.min, summary.max - summary.min),
        z: scale(row.x - summary.mean, summary.max === summary.min ? 0 : summary.sd),
        outlier: row.x < summary.low || row.x > summary.high
      }))
    };
  });
}
