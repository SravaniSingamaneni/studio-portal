import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  hideSignUp = false;

  constructor(private router: Router) {

    // Check the current route
    this.updateHeader(this.router.url);

    // Listen for route changes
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
