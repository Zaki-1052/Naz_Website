// HomeScreen — the All Things Snazzy landing hero: grey panel, intro text left, framed portrait right.
const { FramedPhoto } = window.AllThingsSnazzyDesignSystem_3a7536;

function HomeScreen() {
  return (
    <section style={{ display: 'flex', flexWrap: 'wrap', background: 'var(--bg-hero)', padding: 'var(--pad-container)', gap: '2rem' }}>
      <div style={{ flex: '0.42 1 300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 1rem' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-title)', color: 'var(--snazzy-purple)', lineHeight: 'var(--lh-loose)', fontWeight: 700, textAlign: 'center', margin: '0 0 .5em' }}>Naz Alibhai</h2>
        <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-body)', color: 'var(--snazzy-purple)', lineHeight: 'var(--lh-tight)', textAlign: 'center', margin: 0 }}>
          Born in Toronto, Canada, Naz now lives in sunny California with her family, where she loves to write children’s books, create illustrations and art, make cake masterpieces, teach, travel, hike, and spend time with family and friends.
        </p>
      </div>
      <div style={{ flex: '1 1 320px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <FramedPhoto src="../../photos/naz_profile_pic.jpg" alt="Naz Alibhai" maxWidth="80%" />
      </div>
    </section>
  );
}
window.HomeScreen = HomeScreen;
