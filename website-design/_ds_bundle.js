/* @ds-bundle: {"format":4,"namespace":"AllThingsSnazzyDesignSystem_3a7536","components":[{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"TextField","sourcePath":"components/forms/TextField.jsx"},{"name":"PurpleDivider","sourcePath":"components/layout/PurpleDivider.jsx"},{"name":"SectionTitle","sourcePath":"components/layout/SectionTitle.jsx"},{"name":"FramedPhoto","sourcePath":"components/media/FramedPhoto.jsx"},{"name":"GalleryGrid","sourcePath":"components/media/GalleryGrid.jsx"},{"name":"MediaCard","sourcePath":"components/media/MediaCard.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SocialLinks","sourcePath":"components/navigation/SocialLinks.jsx"}],"sourceHashes":{"components/forms/Button.jsx":"14bb4058ca2a","components/forms/TextField.jsx":"c1b82e4be016","components/layout/PurpleDivider.jsx":"3259ec870d0b","components/layout/SectionTitle.jsx":"ea696a182a99","components/media/FramedPhoto.jsx":"54752ad4e3c8","components/media/GalleryGrid.jsx":"f3902d866684","components/media/MediaCard.jsx":"f87f9c259737","components/navigation/NavBar.jsx":"17cf45e244f2","components/navigation/SiteFooter.jsx":"fdfeef569cfa","components/navigation/SocialLinks.jsx":"d933f491e4a9","ui_kits/website/AboutScreen.jsx":"fbf80d4351d6","ui_kits/website/CakesScreen.jsx":"c594488fb439","ui_kits/website/ContactScreen.jsx":"410327bb0242","ui_kits/website/HomeScreen.jsx":"f93f09cac469","ui_kits/website/TeacherScreen.jsx":"e00236db2d8f"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AllThingsSnazzyDesignSystem_3a7536 = window.AllThingsSnazzyDesignSystem_3a7536 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — All Things Snazzy call-to-action.
 * Two looks pulled from the source site:
 *  - "solid": the plain contact-form submit button (default browser-ish, Montserrat)
 *  - "outline": the .homepage-link — purple text, 2px purple border, transparent fill,
 *    inverts background-color on hover.
 */
function Button({
  children,
  variant = 'outline',
  size = 'md',
  as = 'button',
  href,
  onClick,
  disabled = false,
  type = 'button',
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: '0.5em 1em',
      fontSize: 'var(--fs-ui)'
    },
    md: {
      padding: '0.6em 1.4em',
      fontSize: 'var(--fs-ui)'
    },
    lg: {
      padding: '1rem 2rem',
      fontSize: '1rem'
    }
  };
  const base = {
    fontFamily: 'var(--font-ui)',
    fontWeight: 'var(--fw-normal)',
    lineHeight: 1.1,
    letterSpacing: '0.02em',
    display: 'inline-block',
    textAlign: 'center',
    textDecoration: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'var(--transition-ui)',
    boxSizing: 'border-box',
    ...sizes[size]
  };
  const looks = {
    outline: {
      color: 'var(--snazzy-purple)',
      background: 'transparent',
      border: 'var(--border-button)'
    },
    solid: {
      color: 'var(--text-on-purple)',
      background: 'var(--snazzy-purple)',
      border: '2px solid var(--snazzy-purple)'
    }
  };
  const [hover, setHover] = React.useState(false);
  const hoverStyle = !disabled && hover ? variant === 'outline' ? {
    background: 'var(--snazzy-purple)',
    color: 'var(--text-on-purple)'
  } : {
    background: 'var(--purple-700)',
    borderColor: 'var(--purple-700)'
  } : {};
  const props = {
    style: {
      ...base,
      ...looks[variant],
      ...hoverStyle,
      ...style
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: disabled ? undefined : onClick,
    ...rest
  };
  if (as === 'a') return /*#__PURE__*/React.createElement("a", _extends({
    href: href
  }, props), children);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled
  }, props), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TextField — the All Things Snazzy contact-form input.
 * Matches the source: full-width, white fill, thin border, square corners,
 * small font. Renders a single-line input or, when `multiline`, a textarea.
 */
function TextField({
  as,
  multiline = false,
  rows = 4,
  placeholder,
  value,
  defaultValue,
  onChange,
  name,
  typeAttr = 'text',
  required = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const field = {
    width: '100%',
    boxSizing: 'border-box',
    marginBottom: '1rem',
    padding: '0.5rem',
    fontSize: '0.75rem',
    fontFamily: 'var(--font-ui)',
    color: 'var(--snazzy-purple)',
    background: 'var(--snazzy-white)',
    border: '1px solid #999',
    borderRadius: 'var(--radius-none)',
    outline: 'none',
    resize: multiline ? 'vertical' : undefined,
    ...style
  };
  const shared = {
    name,
    placeholder,
    value,
    defaultValue,
    onChange,
    required,
    disabled,
    style: field,
    ...rest
  };
  const isMultiline = multiline || as === 'textarea';
  if (isMultiline) return /*#__PURE__*/React.createElement("textarea", _extends({
    rows: rows
  }, shared));
  return /*#__PURE__*/React.createElement("input", _extends({
    type: typeAttr
  }, shared));
}
Object.assign(__ds_scope, { TextField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextField.jsx", error: String((e && e.message) || e) }); }

// components/layout/PurpleDivider.jsx
try { (() => {
/**
 * PurpleDivider — the solid 6px purple rule the site uses to separate
 * major sections (e.g. between the books grid and the crafts grid).
 */
function PurpleDivider({
  thickness = 'var(--divider-purple)',
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "separator",
    style: {
      background: 'var(--snazzy-purple)',
      height: thickness,
      width: '100%',
      border: 'none',
      ...style
    }
  });
}
Object.assign(__ds_scope, { PurpleDivider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/PurpleDivider.jsx", error: String((e && e.message) || e) }); }

// components/layout/SectionTitle.jsx
try { (() => {
/**
 * SectionTitle — the centered purple heading atop each content section
 * ("Some of My Cakes", "Procreate Art", "Some News:").
 * `level="display"` uses the big hand-drawn wordmark face for hero moments.
 */
function SectionTitle({
  children,
  level = 'section',
  align = 'center',
  as = 'h2',
  style = {}
}) {
  const looks = {
    display: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-display)'
    },
    section: {
      fontFamily: 'var(--font-heading)',
      fontSize: 'var(--fs-section)'
    },
    sub: {
      fontFamily: 'var(--font-heading)',
      fontSize: 'var(--fs-subhead)'
    }
  };
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, {
    style: {
      color: 'var(--snazzy-purple)',
      textAlign: align,
      margin: 0,
      marginBottom: 'var(--space-4)',
      lineHeight: 'var(--lh-snug)',
      ...looks[level],
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { SectionTitle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/SectionTitle.jsx", error: String((e && e.message) || e) }); }

// components/media/FramedPhoto.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FramedPhoto — THE signature All Things Snazzy device.
 * Every photo on the site wears a 3px solid black border plus a hard, un-blurred
 * offset drop shadow (2px 2px 0 0 black) — a flat scrapbook/sticker look.
 * Optional caption sits centered in purple beneath the frame.
 */
function FramedPhoto({
  src,
  alt = '',
  caption,
  width,
  maxWidth,
  shadow = 'md',
  block = false,
  style = {},
  imgStyle = {},
  ...rest
}) {
  const shadows = {
    md: 'var(--shadow-hard)',
    lg: 'var(--shadow-hard-lg)'
  };
  const img = {
    display: 'block',
    width: width || '100%',
    maxWidth: maxWidth,
    height: 'auto',
    border: 'var(--border-photo)',
    boxShadow: shadows[shadow],
    boxSizing: 'border-box',
    ...imgStyle
  };
  const wrap = {
    display: block ? 'block' : 'inline-block',
    margin: block ? '0 auto' : undefined,
    textAlign: 'center',
    ...style
  };
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: wrap
  }, rest), /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: img,
    loading: "lazy"
  }), caption && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: '0.5rem',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-caption)',
      color: 'var(--snazzy-purple)'
    }
  }, caption));
}
Object.assign(__ds_scope, { FramedPhoto });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/FramedPhoto.jsx", error: String((e && e.message) || e) }); }

// components/media/GalleryGrid.jsx
try { (() => {
/**
 * GalleryGrid — the cakes / art photo wall.
 * The source uses a Masonry column layout; this recreation uses CSS
 * multi-column (a clean, dependency-free approximation) so images of
 * varying heights pack top-to-bottom into evenly-spaced columns.
 * Children are typically <FramedPhoto> or plain <img>.
 */
function GalleryGrid({
  children,
  columns = 4,
  gap = 'var(--gap-grid)',
  maxWidth = 'var(--content-max)',
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      columnCount: columns,
      columnGap: gap,
      width: '100%',
      maxWidth,
      margin: '0 auto',
      ...style
    }
  }, React.Children.map(children, (child, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      breakInside: 'avoid',
      WebkitColumnBreakInside: 'avoid',
      marginBottom: gap
    }
  }, child)));
}
Object.assign(__ds_scope, { GalleryGrid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/GalleryGrid.jsx", error: String((e && e.message) || e) }); }

// components/media/MediaCard.jsx
try { (() => {
/**
 * MediaCard — the teacher-page "book" / "craft" card:
 * a purple centered subheading (one or two lines), a framed photo, and
 * optional purple caption lines beneath. Centered column layout.
 */
function MediaCard({
  title,
  subtitles = [],
  src,
  alt = '',
  captions = [],
  imageWidth = '60%',
  style = {}
}) {
  const arr = x => Array.isArray(x) ? x : x == null ? [] : [x];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      marginBottom: 'var(--space-6)',
      ...style
    }
  }, arr(title).concat(arr(subtitles)).map((line, i) => /*#__PURE__*/React.createElement("h3", {
    key: i,
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 'var(--fs-subhead)',
      color: 'var(--snazzy-purple)',
      margin: 0,
      marginBottom: '0.4rem',
      lineHeight: 'var(--lh-snug)'
    }
  }, line)), /*#__PURE__*/React.createElement(__ds_scope.FramedPhoto, {
    src: src,
    alt: alt,
    width: imageWidth,
    style: {
      marginTop: '0.5rem'
    }
  }), arr(captions).map((c, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-caption)',
      color: 'var(--snazzy-purple)',
      margin: 0,
      marginTop: '0.5rem'
    }
  }, c)));
}
Object.assign(__ds_scope, { MediaCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/MediaCard.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * NavBar — the All Things Snazzy site header: white bar, hand-drawn purple
 * wordmark on the left, horizontal nav on the right. Each link inverts to a
 * black background with white text on hover (the source's signature nav hover).
 */
function NavBar({
  wordmark = 'All Things Snazzy…',
  links = [{
    label: 'HOME',
    href: 'index.html'
  }, {
    label: 'ABOUT',
    href: 'about.html'
  }, {
    label: 'CAKE STUFF',
    href: 'cakes.html'
  }, {
    label: 'TEACHER STUFF',
    href: 'teacher.html'
  }, {
    label: 'ART STUFF',
    href: 'art.html'
  }, {
    label: "WHAT'S NEW",
    href: 'announcements.html'
  }, {
    label: 'CONTACT',
    href: 'contact.html'
  }],
  activeHref,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 'var(--pad-header)',
      background: 'var(--bg-header)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-wordmark)',
      color: 'var(--snazzy-purple)',
      margin: 0,
      fontWeight: 'var(--fw-normal)'
    }
  }, wordmark), /*#__PURE__*/React.createElement("nav", null, /*#__PURE__*/React.createElement("ul", {
    style: {
      display: 'flex',
      listStyle: 'none',
      margin: 0,
      padding: 0
    }
  }, links.map(l => /*#__PURE__*/React.createElement(NavLink, _extends({
    key: l.href
  }, l, {
    active: l.href === activeHref
  }))))));
}
function NavLink({
  label,
  href,
  active
}) {
  const [hover, setHover] = React.useState(false);
  const on = hover || active;
  return /*#__PURE__*/React.createElement("li", {
    style: {
      marginLeft: 'var(--gap-nav)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: 'var(--fs-ui)',
      fontWeight: 300,
      textDecoration: 'none',
      color: on ? 'var(--nav-hover-fg)' : 'var(--text-nav)',
      background: on ? 'var(--nav-hover-bg)' : 'transparent',
      padding: '5px 8px',
      whiteSpace: 'nowrap',
      transition: 'var(--transition-ui)'
    }
  }, label));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
/**
 * SiteFooter — the lilac footer used across the site. Optional partner-logo row,
 * optional copyright line, and the "Designed by / Hosted on" credit block
 * (right-aligned, tiny type) that appears on every page.
 */
function SiteFooter({
  logos = [],
  copyright,
  designerName = 'Zakir Alibhai',
  designerHref = '#',
  hostName = 'GitHub Pages',
  hostHref = '#',
  style = {}
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--bg-footer)',
      padding: 'var(--pad-footer)',
      marginTop: 'auto',
      ...style
    }
  }, logos.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '20px',
      marginBottom: '1rem'
    }
  }, logos.map((l, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: l.href || '#',
    target: "_blank",
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement("img", {
    src: l.src,
    alt: l.alt || 'Logo',
    style: {
      width: 100,
      height: 100,
      objectFit: 'contain'
    }
  })))), copyright && /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: 'center',
      color: 'var(--text-copyright)',
      fontFamily: 'var(--font-ui)',
      fontSize: 'var(--fs-fine)',
      margin: '0 0 0.5rem'
    }
  }, copyright), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right',
      fontSize: 'var(--fs-fine)',
      paddingRight: '10px',
      fontFamily: 'var(--font-ui)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, "Designed by ", /*#__PURE__*/React.createElement("a", {
    href: designerHref,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      color: 'var(--snazzy-black)',
      textDecoration: 'none'
    }
  }, designerName)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontStyle: 'italic'
    }
  }, "Hosted on ", /*#__PURE__*/React.createElement("a", {
    href: hostHref,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      color: 'var(--snazzy-black)',
      textDecoration: 'none'
    }
  }, hostName))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SocialLinks.jsx
try { (() => {
/**
 * SocialLinks — the centered row of social icons from the contact page.
 * The source uses white flaticon PNGs on Twitter/Instagram; icons are passed
 * in as image URLs so no glyphs are hand-drawn.
 */
function SocialLinks({
  items = [],
  size = 40,
  gap = '2rem',
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap,
      marginTop: '1.2rem',
      ...style
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: it.href,
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": it.label
  }, /*#__PURE__*/React.createElement("img", {
    src: it.src,
    alt: it.label || '',
    style: {
      width: size,
      height: size,
      objectFit: 'contain'
    }
  }))));
}
Object.assign(__ds_scope, { SocialLinks });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SocialLinks.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AboutScreen.jsx
try { (() => {
// AboutScreen — full-width header photo + centered purple bio copy.
const {
  FramedPhoto
} = window.AllThingsSnazzyDesignSystem_3a7536;
function AboutScreen() {
  const para = {
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--fs-body)',
    color: 'var(--snazzy-purple)',
    lineHeight: 'var(--lh-tight)',
    margin: '0 0 1em'
  };
  return /*#__PURE__*/React.createElement("main", {
    style: {
      background: 'var(--bg-page)',
      padding: '2rem 1rem'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '80%',
      margin: '0 auto 2rem'
    }
  }, /*#__PURE__*/React.createElement(FramedPhoto, {
    src: "../../photos/about_pic.jpg",
    alt: "Naz teaching",
    block: true,
    width: "100%"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '80%',
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: para
  }, "Welcome to my site\u2026"), /*#__PURE__*/React.createElement("p", {
    style: para
  }, "All Things Snazzy, where I share my passion for teaching, writing children's books, illustration, art, and cake design."), /*#__PURE__*/React.createElement("p", {
    style: para
  }, "I was born and raised in Toronto, Canada, with an East Indian-East African heritage. I lived in Dubai for a short time, where I found my passion for cake design and teaching cake art. Read about the first kids' cooking camp I started in Dubai ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--snazzy-purple)'
    }
  }, "HERE"), " from TimeOutDubai."), /*#__PURE__*/React.createElement("p", {
    style: para
  }, "After Dubai, I headed to California with my family and continued to fill my creative soul. After competing and winning many cake competitions, I pursued my passion for teaching young kids. I currently find joy in teaching elementary school kids, while also pursuing children's writing and illustrating. I am a member of SCBWI and 12x12 Challenge, where I'm learning and perfecting my craft\u2026and so my journey continues\u2026")));
}
window.AboutScreen = AboutScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AboutScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CakesScreen.jsx
try { (() => {
// CakesScreen — "Some of My Cakes" gallery wall.
const {
  SectionTitle,
  GalleryGrid,
  FramedPhoto
} = window.AllThingsSnazzyDesignSystem_3a7536;
function CakesScreen() {
  const cakes = ['cake1', 'cake2', 'cake5', 'cake10', 'cake13', 'cake18'];
  return /*#__PURE__*/React.createElement("main", {
    style: {
      background: 'var(--bg-page)',
      padding: '1.5rem 1rem 2.5rem'
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    style: {
      marginBottom: '1.5rem'
    }
  }, "Some of My Cakes"), /*#__PURE__*/React.createElement(GalleryGrid, {
    columns: 3
  }, cakes.map(c => /*#__PURE__*/React.createElement(FramedPhoto, {
    key: c,
    src: `../../photos/${c}.jpg`,
    alt: "Cake"
  }))));
}
window.CakesScreen = CakesScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CakesScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactScreen.jsx
try { (() => {
// ContactScreen — three columns (photo / hello / form) with a working (fake) submit + social row.
const {
  FramedPhoto,
  TextField,
  Button,
  SocialLinks
} = window.AllThingsSnazzyDesignSystem_3a7536;
function ContactScreen() {
  const [sent, setSent] = React.useState(false);
  const submit = e => {
    e.preventDefault();
    setSent(true);
  };
  return /*#__PURE__*/React.createElement("main", {
    style: {
      background: 'var(--bg-page)',
      padding: 'var(--pad-container)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '1.5rem',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0.75 1 200px'
    }
  }, /*#__PURE__*/React.createElement(FramedPhoto, {
    src: "../../photos/contact_pic.jpg",
    alt: "Naz",
    width: "100%"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 220px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: '2rem',
      color: 'var(--snazzy-purple)',
      margin: '10px 0'
    }
  }, "Hello There!"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-heading)',
      color: 'var(--snazzy-purple)',
      fontSize: '1.1rem',
      lineHeight: 1.35
    }
  }, "Thanks for visiting my site. I'd love to stay in touch and share news, events, or pics with you. Feel free to drop in your email and say hi!")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1.15 1 260px'
    }
  }, sent ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-heading)',
      color: 'green',
      fontSize: '1.1rem'
    }
  }, "Thanks for your submission!") : /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(TextField, {
    name: "first_name",
    placeholder: "First Name",
    required: true
  }), /*#__PURE__*/React.createElement(TextField, {
    name: "last_name",
    placeholder: "Last Name",
    required: true
  }), /*#__PURE__*/React.createElement(TextField, {
    name: "email",
    typeAttr: "email",
    placeholder: "Email",
    required: true
  }), /*#__PURE__*/React.createElement(TextField, {
    multiline: true,
    rows: 4,
    name: "comment",
    placeholder: "Comment",
    required: true
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "solid",
    size: "lg",
    type: "submit"
  }, "Submit"), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: 'center',
      fontSize: '0.8em',
      fontFamily: 'var(--font-heading)',
      color: 'var(--snazzy-purple)'
    }
  }, "Your personal information will never be shared.")))), /*#__PURE__*/React.createElement(SocialLinks, {
    items: [{
      label: 'Twitter',
      src: 'https://cdn-icons-png.flaticon.com/512/733/733579.png',
      href: 'https://twitter.com/NazAlibhai'
    }, {
      label: 'Instagram',
      src: 'https://cdn-icons-png.flaticon.com/512/733/733558.png',
      href: 'https://www.instagram.com/snazzynazzyart/'
    }]
  }));
}
window.ContactScreen = ContactScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
// HomeScreen — the All Things Snazzy landing hero: grey panel, intro text left, framed portrait right.
const {
  FramedPhoto
} = window.AllThingsSnazzyDesignSystem_3a7536;
function HomeScreen() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      background: 'var(--bg-hero)',
      padding: 'var(--pad-container)',
      gap: '2rem'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0.42 1 300px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '0 1rem'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 'var(--fs-title)',
      color: 'var(--snazzy-purple)',
      lineHeight: 'var(--lh-loose)',
      fontWeight: 700,
      textAlign: 'center',
      margin: '0 0 .5em'
    }
  }, "Naz Alibhai"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 'var(--fs-body)',
      color: 'var(--snazzy-purple)',
      lineHeight: 'var(--lh-tight)',
      textAlign: 'center',
      margin: 0
    }
  }, "Born in Toronto, Canada, Naz now lives in sunny California with her family, where she loves to write children\u2019s books, create illustrations and art, make cake masterpieces, teach, travel, hike, and spend time with family and friends.")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 320px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(FramedPhoto, {
    src: "../../photos/naz_profile_pic.jpg",
    alt: "Naz Alibhai",
    maxWidth: "80%"
  })));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/TeacherScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// TeacherScreen — favorite picture books grid, a purple divider, then a kids' activities grid.
const {
  SectionTitle,
  MediaCard,
  PurpleDivider
} = window.AllThingsSnazzyDesignSystem_3a7536;
function TeacherScreen() {
  const books = [{
    title: 'Dozens of Doughnuts',
    captions: ['Written by Carrie Finison', 'Illustrated by Brianne Farley'],
    src: 'book2'
  }, {
    title: 'Mixed: A Colorful Story',
    captions: ['Written & Illustrated by Arree Chung'],
    src: 'book1'
  }, {
    title: "We Don't Eat Our Classmates",
    captions: ['Written & Illustrated by Ryan T. Higgins'],
    src: 'book6'
  }];
  const crafts = [{
    title: 'String Paint Art:',
    captions: ['Dip string into paint to create 4th of July fireworks.'],
    src: 'craft5'
  }, {
    title: 'Earth Day Activity:',
    captions: ['Mixing shaving cream with green and blue paint.'],
    src: 'craft1'
  }];
  const grid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1.5rem',
    maxWidth: 1000,
    margin: '0 auto'
  };
  return /*#__PURE__*/React.createElement("main", {
    style: {
      background: 'var(--bg-page)'
    }
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '2rem 1rem'
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    style: {
      marginBottom: '2rem'
    }
  }, "Some of My Favorite Picture Books"), /*#__PURE__*/React.createElement("div", {
    style: grid
  }, books.map(b => /*#__PURE__*/React.createElement(MediaCard, _extends({
    key: b.src
  }, b, {
    src: `../../photos/${b.src}.jpg`,
    imageWidth: "70%"
  }))))), /*#__PURE__*/React.createElement(PurpleDivider, null), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '2rem 1rem'
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    style: {
      marginBottom: '2rem'
    }
  }, "Some of My Favorite Activities for Kids"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...grid,
      gridTemplateColumns: 'repeat(2, 1fr)',
      maxWidth: 720
    }
  }, crafts.map(c => /*#__PURE__*/React.createElement(MediaCard, _extends({
    key: c.src
  }, c, {
    src: `../../photos/${c.src}.jpg`,
    imageWidth: "70%"
  }))))));
}
window.TeacherScreen = TeacherScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/TeacherScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.TextField = __ds_scope.TextField;

__ds_ns.PurpleDivider = __ds_scope.PurpleDivider;

__ds_ns.SectionTitle = __ds_scope.SectionTitle;

__ds_ns.FramedPhoto = __ds_scope.FramedPhoto;

__ds_ns.GalleryGrid = __ds_scope.GalleryGrid;

__ds_ns.MediaCard = __ds_scope.MediaCard;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SocialLinks = __ds_scope.SocialLinks;

})();
