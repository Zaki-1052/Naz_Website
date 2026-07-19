**MediaCard** — a centered card with purple heading(s), a framed photo, and caption lines; used for the "favorite picture books" and "activities for kids" grids.

```jsx
<MediaCard
  title="Dozens of Doughnuts"
  captions={["Written by Carrie Finison", "Illustrated by Brianne Farley"]}
  src="photos/book2.jpg" alt="Dozens of Doughnuts" />
```

Pass `subtitles` for a multi-line title. Composes `FramedPhoto`. Lay several out inside a `GalleryGrid` or flex columns.
