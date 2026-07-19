// ContactScreen — three columns (photo / hello / form) with a working (fake) submit + social row.
const { FramedPhoto, TextField, Button, SocialLinks } = window.AllThingsSnazzyDesignSystem_3a7536;

function ContactScreen() {
  const [sent, setSent] = React.useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return (
    <main style={{ background: 'var(--bg-page)', padding: 'var(--pad-container)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'flex-start' }}>
        <div style={{ flex: '0.75 1 200px' }}>
          <FramedPhoto src="../../photos/contact_pic.jpg" alt="Naz" width="100%" />
        </div>
        <div style={{ flex: '1 1 220px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: 'var(--snazzy-purple)', margin: '10px 0' }}>Hello There!</h2>
          <p style={{ fontFamily: 'var(--font-heading)', color: 'var(--snazzy-purple)', fontSize: '1.1rem', lineHeight: 1.35 }}>
            Thanks for visiting my site. I'd love to stay in touch and share news, events, or pics with you. Feel free to drop in your email and say hi!
          </p>
        </div>
        <div style={{ flex: '1.15 1 260px' }}>
          {sent ? (
            <p style={{ fontFamily: 'var(--font-heading)', color: 'green', fontSize: '1.1rem' }}>Thanks for your submission!</p>
          ) : (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column' }}>
              <TextField name="first_name" placeholder="First Name" required />
              <TextField name="last_name" placeholder="Last Name" required />
              <TextField name="email" typeAttr="email" placeholder="Email" required />
              <TextField multiline rows={4} name="comment" placeholder="Comment" required />
              <Button variant="solid" size="lg" type="submit">Submit</Button>
              <p style={{ textAlign: 'center', fontSize: '0.8em', fontFamily: 'var(--font-heading)', color: 'var(--snazzy-purple)' }}>Your personal information will never be shared.</p>
            </form>
          )}
        </div>
      </div>
      <SocialLinks items={[
        { label: 'Twitter', src: 'https://cdn-icons-png.flaticon.com/512/733/733579.png', href: 'https://twitter.com/NazAlibhai' },
        { label: 'Instagram', src: 'https://cdn-icons-png.flaticon.com/512/733/733558.png', href: 'https://www.instagram.com/snazzynazzyart/' },
      ]} />
    </main>
  );
}
window.ContactScreen = ContactScreen;
