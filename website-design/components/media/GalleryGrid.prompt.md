**GalleryGrid** — a masonry-style photo wall for the cake and art galleries. Children pack top-to-bottom into even columns.

```jsx
<GalleryGrid columns={4}>
  <FramedPhoto src="photos/cake1.jpg" />
  <FramedPhoto src="photos/cake2.jpg" />
  <FramedPhoto src="photos/cake5.jpg" />
</GalleryGrid>
```

Tune `columns` for the surface (source uses ~4 on desktop). Uses CSS multi-column, no JS dependency.
