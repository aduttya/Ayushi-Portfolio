import Link from "next/link";

const columns = [
  {
    heading: "Navigate",
    links: [
      { href: "/", label: "Home" },
      { href: "/story/", label: "Our Story" },
      { href: "/collections/", label: "Collections" },
      { href: "/experience/", label: "Experience" },
      { href: "/process/", label: "Process" },
    ],
  },
  {
    heading: "Shop",
    links: [
      { href: "/shop/", label: "Ready to Wear" },
      { href: "/custom-order/", label: "Custom Order" },
      { href: "/contact/", label: "Contact" },
      { href: "/faq/", label: "FAQ" },
    ],
  },
  {
    heading: "Policies",
    links: [
      { href: "/policies/shipping/", label: "Shipping" },
      { href: "/policies/returns/", label: "Returns" },
      { href: "/policies/custom-order-policy/", label: "Custom Order Policy" },
      { href: "/policies/privacy/", label: "Privacy Policy" },
      { href: "/policies/terms/", label: "Terms & Conditions" },
    ],
  },
];

const bottomLinks = [
  { href: "/policies/privacy/", label: "Privacy" },
  { href: "/policies/terms/", label: "Terms" },
  { href: "/policies/shipping/", label: "Shipping" },
  { href: "/policies/returns/", label: "Returns" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__grid">
          <div className="footer__brand">
            <p className="footer__brand-name">Ayesa Dream Couture</p>
            <p className="footer__tagline">Where Nature Blooms into Fairytale Dreams</p>
          </div>

          {columns.map((col) => (
            <div className="footer__col" key={col.heading}>
              <h4>{col.heading}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} Ayesa Dream Couture. All rights reserved.
          </p>
          <div className="footer__policies">
            {bottomLinks.map((l, i) => (
              <span key={l.href} style={{ display: "contents" }}>
                {i > 0 && " "}
                <Link href={l.href}>{l.label}</Link>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
