// AboutScreen — full-width header photo + centered purple bio copy.
const { FramedPhoto } = window.AllThingsSnazzyDesignSystem_3a7536;

function AboutScreen() {
  const para = { fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body)', color: 'var(--snazzy-purple)', lineHeight: 'var(--lh-tight)', margin: '0 0 1em' };
  return (
    <main style={{ background: 'var(--bg-page)', padding: '2rem 1rem' }}>
      <div style={{ width: '80%', margin: '0 auto 2rem' }}>
        <FramedPhoto src="../../photos/about_pic.jpg" alt="Naz teaching" block width="100%" />
      </div>
      <div style={{ width: '80%', margin: '0 auto', textAlign: 'center' }}>
        <p style={para}>Welcome to my site…</p>
        <p style={para}>All Things Snazzy, where I share my passion for teaching, writing children's books, illustration, art, and cake design.</p>
        <p style={para}>I was born and raised in Toronto, Canada, with an East Indian-East African heritage. I lived in Dubai for a short time, where I found my passion for cake design and teaching cake art. Read about the first kids' cooking camp I started in Dubai <a href="#" style={{ color: 'var(--snazzy-purple)' }}>HERE</a> from TimeOutDubai.</p>
        <p style={para}>After Dubai, I headed to California with my family and continued to fill my creative soul. After competing and winning many cake competitions, I pursued my passion for teaching young kids. I currently find joy in teaching elementary school kids, while also pursuing children's writing and illustrating. I am a member of SCBWI and 12x12 Challenge, where I'm learning and perfecting my craft…and so my journey continues…</p>
      </div>
    </main>
  );
}
window.AboutScreen = AboutScreen;
