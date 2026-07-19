**TextField** — the All Things Snazzy contact-form input; single-line by default, `multiline` for a textarea.

```jsx
<TextField name="first_name" placeholder="First Name" required />
<TextField name="email" typeAttr="email" placeholder="Email" required />
<TextField multiline rows={4} name="comment" placeholder="Comment" required />
```

Full-width, white fill, thin grey border, square corners, small (0.75rem) text. Pair with `<Button variant="solid">` for the submit.
