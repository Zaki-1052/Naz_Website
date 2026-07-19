**NavBar** — the site header: white bar, purple hand-drawn wordmark, horizontal nav. Links invert to black-background/white-text on hover.

```jsx
<NavBar activeHref="cakes.html" />
<NavBar wordmark="All Things Snazzy…" links={[{label:'HOME',href:'index.html'}, ...]} />
```

Ships the site's default 7-item menu. Pass `activeHref` to mark the current page. Sits full-width at the top of every screen.
