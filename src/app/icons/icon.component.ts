import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

import { ICONS, IconName } from './icons';

/** Icons that point somewhere, so they turn around with the page's direction. */
const DIRECTIONAL: IconName[] = ['arrow-left', 'arrow-right', 'log-out'];

/** A line icon as tall as the text beside it, in the same colour. It is decoration: name the button or link itself. */
@Component({
  selector: 'app-icon',
  standalone: true,
  template: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" [class.solid]="name() === 'whatsapp'" [class.directional]="directional()" [innerHTML]="shapes()"></svg>`,
  styles: `
    :host { display: inline-block; flex-shrink: 0; width: 1.15em; height: 1.15em; vertical-align: -0.2em; }
    svg { display: block; width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
    .solid { fill: currentColor; stroke: none; }
    :host-context([dir="rtl"]) .directional { transform: scaleX(-1); }
  `
})
export class IconComponent {
  private sanitizer = inject(DomSanitizer);

  name = input.required<IconName>();
  directional = computed(() => DIRECTIONAL.includes(this.name()));
  // Our own constants, never user input.
  shapes = computed(() => this.sanitizer.bypassSecurityTrustHtml(ICONS[this.name()]));
}
