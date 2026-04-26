import { NavLink } from 'react-router-dom';

const mainLinks = [
  ['/', 'Home'],
  ['/contract', 'Contract'],
  ['/survey', 'Survey'],
  ['/gallery', 'Gallery'],
  ['/inventory', 'Inventory'],
  ['/instructions', 'Instructions'],
  ['/highlight', 'Highlight'],
  ['/product', 'Product'],
  ['/cards', 'Cards'],
  ['/documentation', 'Documentation'],
  ['/intro-form', 'Intro Form'],
  ['/slideshow', 'Slideshow'],
];

const secondaryLinks = [
  ['https://bmelara-del.github.io/itis3135/stuff/wEb%20PaGe@.htm', 'Bad Website Example', true],
  ['/website-evaluations', 'Website Evaluations'],
  ['/hobby', 'Hobby'],
];

function SmartLink({ to, children, external = false }) {
  if (external) {
    return (
      <a href={to} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <NavLink to={to} end={to === '/'}>
      {children}
    </NavLink>
  );
}

export default function Header() {
  return (
    <header>
      <h1>Bryan Melara | Bombastic Mouse</h1>

      <nav className="main-nav">
        {mainLinks.map(([to, label]) => (
          <SmartLink key={to} to={to}>
            {label}
          </SmartLink>
        ))}
      </nav>

      <nav className="second-menu">
        {secondaryLinks.map(([to, label, external]) => (
          <SmartLink key={to} to={to} external={external}>
            {label}
          </SmartLink>
        ))}
      </nav>
    </header>
  );
}
