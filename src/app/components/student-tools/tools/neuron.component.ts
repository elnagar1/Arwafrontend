import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

import { Activation, activate, format } from './tools-logic';

@Component({
  selector: 'app-neuron',
  standalone: true,
  imports: [FormsModule, TranslatePipe],
  template: `
    <div class="tool-pills">
      <span>{{ 'TOOLS.NEURON_TRY' | translate }}</span>
      <button type="button" class="tool-pill" (click)="load([1, 1], -1.5)">AND</button>
      <button type="button" class="tool-pill" (click)="load([1, 1], -0.5)">OR</button>
    </div>

    <div class="neuron-inputs">
      @for (input of inputs; track $index) {
        <div class="tool-stat">
          <label>{{ 'TOOLS.NEURON_INPUT' | translate }} <bdi dir="ltr">x{{ $index + 1 }} = {{ input.x() }}</bdi><input type="range" dir="ltr" min="0" max="1" step="0.1" [(ngModel)]="input.x"></label>
          <label>{{ 'TOOLS.NEURON_WEIGHT' | translate }} <bdi dir="ltr">w{{ $index + 1 }} = {{ input.w() }}</bdi><input type="range" dir="ltr" min="-2" max="2" step="0.1" [(ngModel)]="input.w"></label>
        </div>
      }
      <div class="tool-stat">
        <label>{{ 'TOOLS.NEURON_BIAS' | translate }} <bdi dir="ltr">b = {{ bias() }}</bdi><input type="range" dir="ltr" min="-3" max="3" step="0.1" [(ngModel)]="bias"></label>
        <label>{{ 'TOOLS.NEURON_ACTIVATION' | translate }}
          <select dir="ltr" [(ngModel)]="activation">
            <option value="step">Step</option><option value="sigmoid">Sigmoid</option><option value="relu">ReLU</option>
          </select>
        </label>
      </div>
    </div>

    <p class="tool-formula" dir="ltr">
      @for (input of inputs; track $index) { ({{ input.x() }} × {{ input.w() }}) + }
      ({{ bias() }}) = <strong>{{ format(sum(), 3) }}</strong><br>
      {{ names[activation()] }}({{ format(sum(), 3) }}) = <strong>{{ format(output(), 3) }}</strong>
    </p>
    <p class="tool-result">{{ 'TOOLS.NEURON_OUTPUT' | translate }} <strong dir="ltr">{{ format(output(), 3) }}</strong></p>
    <p class="tool-note">{{ 'TOOLS.NEURON_ABOUT_' + activation().toUpperCase() | translate }}</p>
    <p class="tool-note">{{ 'TOOLS.NEURON_NOTE' | translate }}</p>
  `,
  styles: `
    .neuron-inputs { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 15px; margin: 20px 0; }
    input, select { width: 100%; }
    label { display: block; margin-bottom: 8px; }
  `
})
export class NeuronComponent {
  readonly format = format;
  readonly names: Record<Activation, string> = { step: 'Step', sigmoid: 'Sigmoid', relu: 'ReLU' };
  readonly inputs = [[1, 0.8], [0.5, -0.4], [0, 0.6]].map(([x, w]) => ({ x: signal(x), w: signal(w) }));

  bias = signal(-0.3);
  activation = signal<Activation>('sigmoid');
  /** Rounded so that sums like 0.1 + 0.2 don't miss the step at 0. */
  sum = computed(() => Number(this.inputs.reduce((sum, { x, w }) => sum + x() * w(), this.bias()).toFixed(6)));
  output = computed(() => activate(this.sum(), this.activation()));

  /** Loads weights that make the neuron act as a two-input logic gate. */
  load(weights: number[], bias: number) {
    this.inputs.forEach((input, i) => {
      input.w.set(weights[i] ?? 0);
      input.x.set(i === 0 ? 1 : 0);
    });
    this.bias.set(bias);
    this.activation.set('step');
  }
}
