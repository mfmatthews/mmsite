import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { RouterTestingModule } from '@angular/router/testing';
import { MatButtonModule } from '@angular/material/button';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let capturedQuery = '';
  let mediaMatches = false;
  let capturedMediaListener: ((event: MediaQueryListEvent) => void) | undefined;

  const stubMatchMedia = (): void => {
    spyOn(window, 'matchMedia').and.callFake((query: string) => {
      capturedQuery = query;
      return {
        get matches(): boolean { return mediaMatches; },
        addEventListener: (_t: string, l: (e: MediaQueryListEvent) => void) => { capturedMediaListener = l; },
        removeEventListener: () => undefined,
        addListener: (l: (e: MediaQueryListEvent) => void) => { capturedMediaListener = l; },
        removeListener: () => undefined,
        dispatchEvent: () => true
      } as unknown as MediaQueryList;
    });
  };

  const createComponent = (): { fixture: ComponentFixture<AppComponent>; component: AppComponent } => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    return { fixture, component: fixture.componentInstance };
  };

  beforeEach(async () => {
    capturedQuery = '';
    mediaMatches = false;
    capturedMediaListener = undefined;
    stubMatchMedia();

    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, MatButtonModule],
      declarations: [AppComponent],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  it('should create the app', () => {
    const { component } = createComponent();
    expect(component).toBeTruthy();
  });

  it(`should have as title 'mmsite'`, () => {
    const { component } = createComponent();
    expect(component.title).toEqual('mmsite');
  });

  it('should render the nav link list with every destination', () => {
    const { fixture } = createComponent();
    const links = Array.from(fixture.nativeElement.querySelectorAll('.nav-links a')) as HTMLAnchorElement[];
    expect(links.map(a => a.textContent?.trim()))
      .toEqual(['Home', 'Contact', 'Capabilities', 'Webtiers', 'LinkedIn']);
  });

  it('should open external links in a new tab', () => {
    const { fixture } = createComponent();
    const external = fixture.nativeElement.querySelectorAll('.nav-links a[target="_blank"]') as NodeListOf<HTMLAnchorElement>;
    expect(external.length).toBe(2);
    expect(Array.from(external).some(a => a.textContent?.includes('LinkedIn'))).toBeTrue();
    expect(Array.from(external).some(a => a.textContent?.includes('Webtiers'))).toBeTrue();
  });

  it('should not apply the open state to the nav list while the menu is closed', () => {
    const { fixture, component } = createComponent();
    expect(component.menuOpen).toBeFalse();
    expect(fixture.nativeElement.querySelector('.nav-links.open')).toBeNull();
  });

  it('should apply the open state when the menu is toggled', () => {
    const { fixture, component } = createComponent();
    component.toggleMenu();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.nav-links.open')).not.toBeNull();
  });

  it('should close the menu via closeMenu', () => {
    const { fixture, component } = createComponent();
    component.toggleMenu();
    component.closeMenu();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.nav-links.open')).toBeNull();
  });

  it('should close the menu when the viewport leaves the mobile breakpoint', () => {
    const { component } = createComponent();
    component.toggleMenu();
    expect(component.menuOpen).toBeTrue();

    expect(capturedQuery).toBe('(max-width: 600px)');
    expect(capturedMediaListener).toBeDefined();
    mediaMatches = false;
    capturedMediaListener!({ matches: false } as MediaQueryListEvent);

    expect(component.menuOpen).toBeFalse();
  });

  it('should keep the menu state untouched while the viewport stays mobile', () => {
    const { component } = createComponent();
    component.toggleMenu();

    mediaMatches = true;
    capturedMediaListener!({ matches: true } as MediaQueryListEvent);

    expect(component.menuOpen).toBeTrue();
  });
});
