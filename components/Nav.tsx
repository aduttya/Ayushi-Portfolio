import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/story/", label: "Our Story" },
  { href: "/collections/", label: "Collections" },
  { href: "/experience/", label: "Experience" },
  { href: "/process/", label: "Process" },
  { href: "/shop/", label: "Shop" },
  { href: "/contact/", label: "Contact" },
];

// Menu toggle and scroll state are handled in SiteScripts.
export default function Nav() {
  return (
    <nav className="nav" id="nav">
      <Link className="nav__logo" href="/">
        Ayesa Dream Couture
      </Link>

      <button className="nav__toggle" aria-label="Toggle menu" aria-expanded="false">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul className="nav__links">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
        <li>
          <Link href="/custom-order/" className="nav__cta">
            Custom Order
          </Link>
        </li>
      </ul>
    </nav>
  );
}
