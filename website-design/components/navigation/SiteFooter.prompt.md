**SiteFooter** — the lilac footer on every page; optional partner-logo row + copyright + the "Designed by / Hosted on" credit.

```jsx
<SiteFooter copyright="© 2012–2026 Naz Alibhai. All rights reserved." />
<SiteFooter logos={[{src:'photos/logo1.jpg', href:'https://scbwi.org'}]} />
```

Lilac background, credit block right-aligned in tiny Montserrat. Pins to the bottom via `margin-top:auto` in a flex-column page.
