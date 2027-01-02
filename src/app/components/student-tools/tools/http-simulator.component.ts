import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../../icons/icon.component';

interface Scenario {
  id: string;
  method: 'GET' | 'POST';
  path: string;
  send?: object;
  status: 200 | 404 | 500;
  reply: object;
}

const SCENARIOS: Scenario[] = [
  { id: 'WEATHER', method: 'GET', path: '/api/weather?city=Cairo', status: 200, reply: { city: 'Cairo', temperature: 31 } },
  { id: 'LOGIN', method: 'POST', path: '/api/login', send: { username: 'mona', password: 'secret123' }, status: 200, reply: { message: 'Welcome, Mona' } },
  { id: 'MISSING', method: 'GET', path: '/old-page', status: 404, reply: { error: 'Not Found' } },
  { id: 'BROKEN', method: 'GET', path: '/api/results', status: 500, reply: { error: 'Internal Server Error' } }
];
const STATUS_TEXT = { 200: 'OK', 404: 'Not Found', 500: 'Internal Server Error' };

@Component({
  selector: 'app-http-simulator',
  standalone: true,
  imports: [IconComponent, FormsModule, TranslatePipe],
  template: `
    <div class="tool-pills">
      @for (option of scenarios; track option.id) {
        <button type="button" class="tool-pill" [class.active]="scenario() === option" (click)="scenario.set(option)">{{ 'TOOLS.HTTP_DO_' + option.id | translate }}</button>
      }
    </div>
    <div class="tool-pills">
      <button type="button" class="tool-pill" [class.active]="!secure()" (click)="secure.set(false)">HTTP</button>
      <button type="button" class="tool-pill" [class.active]="secure()" (click)="secure.set(true)"><app-icon name="lock" /> HTTPS</button>
    </div>

    <div class="http-flow">
      <section><h3>{{ 'TOOLS.HTTP_REQUEST' | translate }}</h3><pre class="tool-code" dir="ltr">{{ request() }}</pre>
        <p class="tool-note">{{ 'TOOLS.HTTP_ABOUT_' + scenario().method | translate }}</p></section>
      <section><h3>{{ 'TOOLS.HTTP_RESPONSE' | translate }}</h3><pre class="tool-code" dir="ltr">{{ response() }}</pre>
        <p class="tool-note">{{ 'TOOLS.HTTP_ABOUT_' + scenario().status | translate }}</p></section>
      <section><h3><app-icon name="eye" /> {{ 'TOOLS.HTTP_SPY' | translate }}</h3><pre class="tool-code" dir="ltr">{{ intercepted() }}</pre>
        <p class="tool-note">{{ (secure() ? 'TOOLS.HTTP_SPY_HTTPS' : 'TOOLS.HTTP_SPY_HTTP') | translate }}</p></section>
    </div>

    <h3>{{ 'TOOLS.JSON_TITLE' | translate }}</h3>
    <textarea class="tool-code" dir="ltr" rows="6" spellcheck="false" [attr.aria-label]="'TOOLS.JSON_TITLE' | translate" [(ngModel)]="json"></textarea>
    @if (parsed(); as result) {
      <p class="tool-result"><app-icon name="check" /> {{ 'TOOLS.JSON_VALID' | translate }}</p>
      @if (result.rows.length) {
        <div class="tool-table-wrap">
          <table class="tool-table">
            <tr><th>{{ 'TOOLS.JSON_KEY' | translate }}</th><th>{{ 'TOOLS.JSON_VALUE' | translate }}</th><th>{{ 'TOOLS.JSON_TYPE' | translate }}</th></tr>
            @for (row of result.rows; track row.key) { <tr dir="ltr"><td>{{ row.key }}</td><td>{{ row.value }}</td><td>{{ row.type }}</td></tr> }
          </table>
        </div>
      }
    } @else {
      <p class="tool-error">{{ 'TOOLS.JSON_INVALID' | translate }}</p>
    }
  `,
  styles: `
    .http-flow { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 20px; margin: 20px 0; }
    section { min-width: 0; }
    pre { min-height: 190px; white-space: pre-wrap; overflow-wrap: anywhere; }
  `
})
export class HttpSimulatorComponent {
  readonly scenarios = SCENARIOS;
  scenario = signal(SCENARIOS[0]);
  secure = signal(true);
  json = signal('{\n  "city": "Cairo",\n  "temperature": 31\n}');

  request = computed(() => {
    const { method, path, send } = this.scenario();
    return `${method} ${path}\nHost: school.example${send ? `\nContent-Type: application/json\n\n${JSON.stringify(send, null, 2)}` : ''}`;
  });
  response = computed(() => {
    const { status, reply } = this.scenario();
    return `${status} ${STATUS_TEXT[status]}\nContent-Type: application/json\n\n${JSON.stringify(reply, null, 2)}`;
  });
  /** Scrambled characters stand in for the encrypted data. */
  intercepted = computed(() => this.secure()
    ? `school.example\n\n${[...this.request()].map((char, i) => ((char.charCodeAt(0) * 31 + i * 47) % 256).toString(16).padStart(2, '0')).join(' ').slice(0, 260)}…`
    : this.request());

  parsed = computed(() => {
    try {
      const data: unknown = JSON.parse(this.json());
      const isObject = typeof data === 'object' && data !== null;
      const typeOf = (value: unknown) => (value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value);
      return { rows: isObject ? Object.entries(data).map(([key, value]) => ({ key, value: JSON.stringify(value), type: typeOf(value) })) : [] };
    } catch {
      return null;
    }
  });
}
