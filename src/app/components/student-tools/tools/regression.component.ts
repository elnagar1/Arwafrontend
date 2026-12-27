import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

import { format, linearRegression, parseNumbers } from './tools-logic';

const PLOT = { left: 50, right: 580, top: 15, bottom: 265 };

@Component({
  selector: 'app-regression',
  standalone: true,
  imports: [FormsModule, TranslatePipe],
  template: `
    <div class="tool-fields">
      <label style="flex: 1 1 260px">{{ 'TOOLS.REG_X' | translate }}<input type="text" dir="ltr" [(ngModel)]="textX"></label>
      <label style="flex: 1 1 260px">{{ 'TOOLS.REG_Y' | translate }}<input type="text" dir="ltr" [(ngModel)]="textY"></label>
    </div>

    @if (model(); as m) {
      <p class="tool-formula" dir="ltr">y = {{ format(m.fit.a, 3) }}x {{ m.fit.b < 0 ? '−' : '+' }} {{ format(abs(m.fit.b), 3) }}</p>

      <svg viewBox="0 0 600 300" role="img" [attr.aria-label]="'TOOLS.REG_CHART' | translate">
        <path class="axis" [attr.d]="'M' + plot.left + ',' + plot.top + 'V' + plot.bottom + 'H' + plot.right" />
        <line class="fit" [attr.x1]="m.line.x1" [attr.y1]="m.line.y1" [attr.x2]="m.line.x2" [attr.y2]="m.line.y2" />
        @for (point of m.points; track $index) {
          <line class="residual" [attr.x1]="point.cx" [attr.x2]="point.cx" [attr.y1]="point.cy" [attr.y2]="point.fitted" />
          <circle [attr.cx]="point.cx" [attr.cy]="point.cy" r="6"><title>({{ point.x }}, {{ point.y }})</title></circle>
        }
        <text [attr.x]="plot.left" y="285">{{ format(m.minX) }}</text>
        <text [attr.x]="plot.right" y="285" text-anchor="end">{{ format(m.maxX) }}</text>
        <text [attr.x]="plot.left - 6" [attr.y]="plot.bottom - 6" text-anchor="end">{{ format(m.minY, 0) }}</text>
        <text [attr.x]="plot.left - 6" [attr.y]="plot.top + 14" text-anchor="end">{{ format(m.maxY, 0) }}</text>
      </svg>
      <div class="legend">
        <span><i style="background: var(--primary-blue); border-radius: 50%"></i>{{ 'TOOLS.REG_POINTS' | translate }}</span>
        <span><i style="background: #ea580c; height: 3px"></i>{{ 'TOOLS.REG_LINE' | translate }}</span>
        <span><i style="border-top: 2px dashed var(--text-secondary); height: 0"></i>{{ 'TOOLS.REG_ERRORS' | translate }}</span>
      </div>

      <div class="tool-stats">
        <div class="tool-stat"><span dir="ltr">R²</span><strong dir="ltr">{{ m.fit.r2 === null ? '—' : format(m.fit.r2, 4) }}</strong><small>{{ 'TOOLS.REG_R2' | translate }}</small></div>
        <div class="tool-stat"><span>RMSE</span><strong dir="ltr">{{ format(m.fit.rmse, 3) }}</strong><small>{{ 'TOOLS.REG_RMSE' | translate }}</small></div>
        <div class="tool-stat"><span>MAE</span><strong dir="ltr">{{ format(m.fit.mae, 3) }}</strong><small>{{ 'TOOLS.REG_MAE' | translate }}</small></div>
      </div>

      <div class="tool-fields">
        <label>{{ 'TOOLS.REG_PREDICT' | translate }}<input type="number" dir="ltr" [(ngModel)]="predictX"></label>
      </div>
      @if (predictX() !== null) {
        <p class="tool-result">{{ 'TOOLS.REG_PREDICTED' | translate }} <bdi dir="ltr">y = {{ format(m.fit.a * predictX()! + m.fit.b) }}</bdi></p>
        @if (predictX()! < m.minX || predictX()! > m.maxX) { <p class="tool-error">{{ 'TOOLS.REG_OUTSIDE' | translate }}</p> }
      }
      <p class="tool-note">{{ 'TOOLS.REG_NOTE' | translate }}</p>
    } @else {
      <p class="tool-error">{{ 'TOOLS.REG_ERR' | translate }}</p>
    }
  `,
  styles: `
    svg { display: block; direction: ltr; width: 100%; max-width: 700px; margin: 20px auto; background: rgba(0, 0, 0, 0.2); border-radius: 12px; }
    .axis { fill: none; stroke: var(--text-secondary); }
    .fit { stroke: #ea580c; stroke-width: 3; }
    .residual { stroke: var(--text-secondary); stroke-dasharray: 4; }
    circle { fill: var(--primary-blue); }
    .legend { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 24px; color: var(--text-secondary); }
    .legend i { display: inline-block; width: 14px; height: 14px; margin-inline-end: 8px; vertical-align: middle; }
    text { fill: var(--text-secondary); font-size: 13px; }
    @media (max-width: 600px) { text { font-size: 22px; } }
  `
})
export class RegressionComponent {
  readonly plot = PLOT;
  readonly format = format;
  readonly abs = Math.abs;

  textX = signal('20, 24, 27, 30, 33, 36');
  textY = signal('110, 150, 172, 210, 228, 265');
  predictX = signal<number | null>(28);

  model = computed(() => {
    const [parsedX, parsedY] = [parseNumbers(this.textX()), parseNumbers(this.textY())];
    const [x, y] = [parsedX, parsedY].map(({ values }) => values.filter((value) => value !== null));
    const complete = x.length === parsedX.values.length && y.length === parsedY.values.length;
    if (!complete || parsedX.invalid.length || parsedY.invalid.length || x.length !== y.length || x.length < 2) {
      return null;
    }
    const fit = linearRegression(x, y);
    if (!fit) {
      return null;
    }
    const predict = (value: number) => fit.a * value + fit.b;
    const [minX, maxX] = [Math.min(...x), Math.max(...x)];
    const heights = [...y, predict(minX), predict(maxX)];
    const [minY, maxY] = [Math.min(...heights), Math.max(...heights)];
    const toX = (value: number) => PLOT.left + 10 + ((PLOT.right - PLOT.left - 20) * (value - minX)) / (maxX - minX);
    const toY = (value: number) => PLOT.bottom - 10 - ((PLOT.bottom - PLOT.top - 20) * (value - minY)) / (maxY - minY || 1);
    return {
      fit, minX, maxX, minY, maxY,
      line: { x1: toX(minX), y1: toY(predict(minX)), x2: toX(maxX), y2: toY(predict(maxX)) },
      points: x.map((value, i) => ({ x: value, y: y[i], cx: toX(value), cy: toY(y[i]), fitted: toY(predict(value)) }))
    };
  });
}
