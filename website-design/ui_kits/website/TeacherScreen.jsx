// TeacherScreen — favorite picture books grid, a purple divider, then a kids' activities grid.
const { SectionTitle, MediaCard, PurpleDivider } = window.AllThingsSnazzyDesignSystem_3a7536;

function TeacherScreen() {
  const books = [
    { title: 'Dozens of Doughnuts', captions: ['Written by Carrie Finison', 'Illustrated by Brianne Farley'], src: 'book2' },
    { title: 'Mixed: A Colorful Story', captions: ['Written & Illustrated by Arree Chung'], src: 'book1' },
    { title: "We Don't Eat Our Classmates", captions: ['Written & Illustrated by Ryan T. Higgins'], src: 'book6' },
  ];
  const crafts = [
    { title: 'String Paint Art:', captions: ['Dip string into paint to create 4th of July fireworks.'], src: 'craft5' },
    { title: 'Earth Day Activity:', captions: ['Mixing shaving cream with green and blue paint.'], src: 'craft1' },
  ];
  const grid = { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', maxWidth: 1000, margin: '0 auto' };
  return (
    <main style={{ background: 'var(--bg-page)' }}>
      <section style={{ padding: '2rem 1rem' }}>
        <SectionTitle style={{ marginBottom: '2rem' }}>Some of My Favorite Picture Books</SectionTitle>
        <div style={grid}>
          {books.map((b) => <MediaCard key={b.src} {...b} src={`../../photos/${b.src}.jpg`} imageWidth="70%" />)}
        </div>
      </section>
      <PurpleDivider />
      <section style={{ padding: '2rem 1rem' }}>
        <SectionTitle style={{ marginBottom: '2rem' }}>Some of My Favorite Activities for Kids</SectionTitle>
        <div style={{ ...grid, gridTemplateColumns: 'repeat(2, 1fr)', maxWidth: 720 }}>
          {crafts.map((c) => <MediaCard key={c.src} {...c} src={`../../photos/${c.src}.jpg`} imageWidth="70%" />)}
        </div>
      </section>
    </main>
  );
}
window.TeacherScreen = TeacherScreen;
