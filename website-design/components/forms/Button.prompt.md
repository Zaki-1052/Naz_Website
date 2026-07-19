**Button** — an All Things Snazzy call-to-action; use `outline` for in-page navigation links and `solid` for form submits.

```jsx
<Button variant="outline" as="a" href="index.html">Return to About Me</Button>
<Button variant="solid" size="lg" type="submit">Submit</Button>
```

Variants: `outline` (purple 2px border, transparent, inverts to filled purple on hover — the site's `.homepage-link`), `solid` (filled purple, darkens on hover). Sizes: `sm` / `md` / `lg`. Square corners always. Renders as `<button>` or `<a>` via `as`.
