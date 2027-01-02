import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../../icons/icon.component';

const STORAGE_KEY = 'web_playground';

type Code = Record<'html' | 'css' | 'js', string>;

const EXAMPLE: Code = {
  html: `<header>
  <h1>My School</h1>
</header>
<main>
  <p id="message">Hello!</p>
  <button id="button">Click me</button>
</main>
<footer>2027</footer>`,
  css: `body { font-family: sans-serif; text-align: center; }
header { background: #3b82f6; color: white; padding: 16px; }
main { padding: 24px; }
button { padding: 10px 20px; font-size: 16px; }

/* Responsive design: small screens */
@media (max-width: 400px) {
  header { background: #f97316; }
  button { width: 100%; }
}`,
  js: `let clicks = 0;
const message = document.getElementById("message");

document.getElementById("button").addEventListener("click", () => {
  clicks = clicks + 1;
  message.textContent = "Clicks: " + clicks;
});`
};

/** Shows script errors on the page, since students won't have the browser console open. */
const ERROR_REPORTER = `<script>addEventListener('error', (event) => {
  const box = document.createElement('pre');
  box.style.cssText = 'color:#b91c1c;background:#fee2e2;padding:10px;text-align:left;white-space:pre-wrap;direction:ltr';
  box.textContent = event.message;
  document.body.append(box);
});</script>`;

@Component({
  selector: 'app-web-playground',
  standalone: true,
  imports: [IconComponent, FormsModule, TranslatePipe],
  template: `
    <div class="web-layout" dir="ltr">
      <div>
        <div class="tool-pills" style="justify-content: flex-start">
          @for (part of parts; track part.id) {
            <button type="button" class="tool-pill" [class.active]="tab() === part.id" (click)="tab.set(part.id)">{{ part.label }}</button>
          }
        </div>
        <textarea class="tool-code" rows="16" spellcheck="false" autocapitalize="off" [attr.aria-label]="tab()"
                  [ngModel]="code()[tab()]" (ngModelChange)="edit($event)"></textarea>
      </div>
      <div>
        <div class="tool-pills" style="justify-content: flex-start">
          <button type="button" class="tool-pill" [class.active]="!phone()" (click)="phone.set(false)"><app-icon name="monitor" /> {{ 'TOOLS.WEB_WIDE' | translate }}</button>
          <button type="button" class="tool-pill" [class.active]="phone()" (click)="phone.set(true)"><app-icon name="smartphone" /> {{ 'TOOLS.WEB_PHONE' | translate }}</button>
        </div>
        <!-- The sandbox keeps the student's code away from this site and its storage. -->
        <iframe sandbox="allow-scripts" [srcdoc]="page()" [title]="'TOOLS.WEB_RESULT' | translate" [style.max-width]="phone() ? '320px' : '100%'"></iframe>
      </div>
    </div>
    <p class="tool-note">{{ 'TOOLS.WEB_ROLE_' + tab().toUpperCase() | translate }}</p>
    <div class="tool-pills">
      <button type="button" class="edu-button" (click)="run()"><app-icon name="play" /> {{ 'TOOLS.WEB_RUN' | translate }}</button>
      <button type="button" class="tool-pill" (click)="restore()">{{ 'TOOLS.WEB_RESTORE' | translate }}</button>
    </div>
  `,
  styles: `
    .web-layout { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 20px; }
    .web-layout > div { min-width: 0; }
    iframe { display: block; width: 100%; height: 400px; margin: 0 auto; background: white; border: 0; border-radius: 12px; }
    .tool-code { height: 400px; }
  `
})
export class WebPlaygroundComponent {
  private sanitizer = inject(DomSanitizer);

  readonly parts = [{ id: 'html', label: 'HTML' }, { id: 'css', label: 'CSS' }, { id: 'js', label: 'JavaScript' }] as const;
  tab = signal<keyof Code>('html');
  phone = signal(false);
  code = signal<Code>(this.readSaved());
  page = signal(this.build());

  edit(text: string) {
    this.code.update((code) => ({ ...code, [this.tab()]: text }));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.code()));
    } catch {}
  }

  /** Only on request: running on every key press would freeze the page on a half-written loop. */
  run() {
    this.page.set(this.build());
  }

  restore() {
    this.code.set(EXAMPLE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    this.run();
  }

  private build() {
    const { html, css, js } = this.code();
    return this.sanitizer.bypassSecurityTrustHtml(
      `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">${ERROR_REPORTER}<style>${css}</style>${html}<script>${js}</script>`
    );
  }

  private readSaved(): Code {
    try {
      return { ...EXAMPLE, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') };
    } catch {
      return EXAMPLE;
    }
  }
}
