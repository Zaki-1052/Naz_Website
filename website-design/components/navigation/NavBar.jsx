import React from 'react';

/**
 * NavBar — the All Things Snazzy site header: white bar, hand-drawn purple
 * wordmark on the left, horizontal nav on the right. Each link inverts to a
 * black background with white text on hover (the source's signature nav hover).
 */
export function NavBar({
  wordmark = 'All Things Snazzy…',
  links = [
    { label: 'HOME', href: 'index.html' },
    { label: 'ABOUT', href: 'about.html' },
    { label: 'CAKE STUFF', href: 'cakes.html' },
    { label: 'TEACHER STUFF', href: 'teacher.html' },
    { label: 'ART STUFF', href: 'art.html' },
    { label: "WHAT'S NEW", href: 'announcements.html' },
    { label: 'CONTACT', href: 'contact.html' },
  ],
  activeHref,
  style = {},
}) {
  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 'var(--pad-header)',
      background: 'var(--bg-header)',
      ...style,
    }}>
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'var(--fs-wordmark)',
        color: 'var(--snazzy-purple)',
        margin: 0,
        fontWeight: 'var(--fw-normal)',
      }}>{wordmark}</h1>
      <nav>
        <ul style={{
          display: 'flex',
          listStyle: 'none',
          margin: 0,
          padding: 0,
        }}>
          {links.map((l) => (
            <NavLink key={l.href} {...l} active={l.href === activeHref} />
          ))}
        </ul>
      </nav>
    </header>
  );
}

function NavLink({ label, href, active }) {
  const [hover, setHover] = React.useState(false);
  const on = hover || active;
  return (
    <li style={{ marginLeft: 'var(--gap-nav)' }}>
      <a
        href={href}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          fontFamily: 'var(--font-ui)',
          fontSize: 'var(--fs-ui)',
          fontWeight: 300,
          textDecoration: 'none',
          color: on ? 'var(--nav-hover-fg)' : 'var(--text-nav)',
          background: on ? 'var(--nav-hover-bg)' : 'transparent',
          padding: '5px 8px',
          whiteSpace: 'nowrap',
          transition: 'var(--transition-ui)',
        }}
      >{label}</a>
    </li>
  );
}
