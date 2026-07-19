// CakesScreen — "Some of My Cakes" gallery wall.
const { SectionTitle, GalleryGrid, FramedPhoto } = window.AllThingsSnazzyDesignSystem_3a7536;

function CakesScreen() {
  const cakes = ['cake1', 'cake2', 'cake5', 'cake10', 'cake13', 'cake18'];
  return (
    <main style={{ background: 'var(--bg-page)', padding: '1.5rem 1rem 2.5rem' }}>
      <SectionTitle style={{ marginBottom: '1.5rem' }}>Some of My Cakes</SectionTitle>
      <GalleryGrid columns={3}>
        {cakes.map((c) => <FramedPhoto key={c} src={`../../photos/${c}.jpg`} alt="Cake" />)}
      </GalleryGrid>
    </main>
  );
}
window.CakesScreen = CakesScreen;
