import { Component, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnDestroy {
  title = 'mmsite';
  menuOpen = false;

  // Keep this breakpoint in sync with $bp-mobile-max in styles.scss.
  private static readonly mobileQuery = '(max-width: 600px)';
  private readonly mediaQueryList: MediaQueryList;
  private readonly mediaListener = (_event: MediaQueryListEvent) => this.onMediaChange();

  constructor() {
    this.mediaQueryList = window.matchMedia(AppComponent.mobileQuery);
    this.mediaQueryList.addEventListener('change', this.mediaListener);
    this.onMediaChange();
  }

  ngOnDestroy(): void {
    this.mediaQueryList.removeEventListener('change', this.mediaListener);
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  private onMediaChange(): void {
    if (!this.mediaQueryList.matches) {
      this.closeMenu();
    }
  }
}
