import { Directive, ElementRef, effect, inject, NgZone, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import { LanguageService } from '../../core/i18n/language.service';

@Directive({
  selector: '[appTranslateHost]',
})
export class TranslateHostDirective {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly language = inject(LanguageService);
  private readonly zone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private observer: MutationObserver | null = null;

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    effect(() => {
      const current = this.language.language();
      this.zone.runOutsideAngular(() => queueMicrotask(() => this.translateTree(current)));
    });

    queueMicrotask(() => {
      this.translateTree(this.language.language());
      this.observer = new MutationObserver(() => this.translateTree(this.language.language()));
      this.observer.observe(this.host.nativeElement, { childList: true, subtree: true, characterData: true });
    });
  }

  private translateTree(language: 'es' | 'en'): void {
    const node = this.host.nativeElement;
    for (const element of Array.from(node.querySelectorAll('*'))) {
      if (!(element instanceof HTMLElement)) continue;
      for (const attribute of ['aria-label', 'title', 'placeholder', 'alt']) {
        const value = element.getAttribute(attribute)?.trim();
        if (value) {
          const translated = this.language.translateText(value, language);
          if (translated !== value) element.setAttribute(attribute, translated);
        }
      }
    }
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let textNode = walker.nextNode();

    while (textNode) {
      const value = textNode.textContent?.trim();
      if (value) {
        const translated = this.language.translateText(value, language);
        if (translated !== value) textNode.textContent = textNode.textContent!.replace(value, translated);
      }
      textNode = walker.nextNode();
    }
  }
}
