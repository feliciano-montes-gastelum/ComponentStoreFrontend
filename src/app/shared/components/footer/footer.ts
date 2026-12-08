import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, TranslatePipe],
  template: `
    <footer class="app-footer">
      <p>&copy; {{ year }} Bufalito Electrónico. {{ 'footer.disclaimer' | translate }}</p>
      <nav [attr.aria-label]="'nav.footer' | translate">
        <a routerLink="/" fragment="catalog">{{ 'footer.catalog' | translate }}</a>
        <a routerLink="/login">{{ 'nav.signIn' | translate }}</a>
        <a routerLink="/register">{{ 'nav.register' | translate }}</a>
      </nav>
    </footer>
  `,
  styles: [
    `
      .app-footer {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 1rem;
        padding: 1.5rem clamp(1rem, 4vw, 2.5rem);
        margin-top: 2rem;
        border-top: 1px solid var(--mat-sys-outline-variant);
        color: var(--mat-sys-on-surface-variant);
        font-size: 0.85rem;
      }
      .app-footer p {
        margin: 0;
      }
      .app-footer nav {
        display: flex;
        gap: 1rem;
      }
      .app-footer a {
        color: inherit;
      }
    `,
  ],
})
export class Footer {
  protected readonly year = new Date().getFullYear();
}
