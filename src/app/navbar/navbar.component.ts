import { Component, inject } from '@angular/core';
import { CartService } from '../shared/cart.service';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  hideSignUp = false;

  cart = inject(CartService);
  constructor(private router: Router) {

    this.updateHeader(this.router.url);

    this.router.events
      .pipe(
        filter(
          (event): event is NavigationEnd =>
            event instanceof NavigationEnd
        ),
        takeUntilDestroyed()
      )
      .subscribe(event => {
        this.updateHeader(event.urlAfterRedirects);
      });
  }

  private updateHeader(url: string): void {
    const path = url.split('?')[0].split('#')[0];

    this.hideSignUp =
      path === '/sign-in' ||
      path === '/sign-up';
  }
}
