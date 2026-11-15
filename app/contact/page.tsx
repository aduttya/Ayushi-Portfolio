// Generated from the original Jekyll page contact.html; edit freely.
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ayesa Dream Couture — we would love to hear from you.",
  alternates: { canonical: "/contact/" },
};

export default function Page() {
  return (
    <>
      <div className="contact-page">
        <span className="label reveal">Get in Touch</span>
        <h1 className="reveal" data-delay="100">
          We Would Love to
          <br />
          Hear from You
        </h1>
        <p className="reveal" data-delay="200">
          Whether you have a question, a dream, or simply want to say hello.
        </p>
        <div className="contact-links">
          <a href="mailto:hello@ayesadreamcouture.com" className="contact-link reveal">
            <span className="contact-link__type">Email</span>
            {" "}
            <span className="contact-link__value">hello@ayesadreamcouture.com</span>
            {" "}
            <span className="contact-link__arrow">→</span>
          </a>
          {" "}
          <a href="https://instagram.com/ayesadreamcouture" target="_blank" rel="noopener" className="contact-link reveal" data-delay="100">
            <span className="contact-link__type">Instagram</span>
            {" "}
            <span className="contact-link__value">@ayesadreamcouture</span>
            {" "}
            <span className="contact-link__arrow">→</span>
          </a>
          <div className="contact-link reveal" data-delay="200">
            <span className="contact-link__type">Location</span>
            {" "}
            <span className="contact-link__value">Available upon consultation</span>
          </div>
        </div>
        {/* SIZE CHART */}
        <div className="size-chart reveal" id="size-chart">
          <span className="label">Size Guide</span>
          <h2>Size Chart</h2>
          <p style={{ "textAlign": "center", "marginBottom": "0", "fontStyle": "italic", "fontFamily": "var(--font-serif)" }}>
            Measurements in inches / cm
          </p>
          <table className="size-table">
            <thead>
              <tr>
                <th>Size</th>
                <th>Bust (in / cm)</th>
                <th>Waist (in / cm)</th>
                <th>Hip (in / cm)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>XXS</td>
                <td>30 / 76</td>
                <td>24 / 61</td>
                <td>34 / 86</td>
              </tr>
              <tr>
                <td>XS</td>
                <td>32 / 81</td>
                <td>26 / 66</td>
                <td>36 / 91</td>
              </tr>
              <tr>
                <td>S</td>
                <td>34 / 86</td>
                <td>28 / 71</td>
                <td>38 / 97</td>
              </tr>
              <tr>
                <td>M</td>
                <td>36 / 91</td>
                <td>30 / 76</td>
                <td>40 / 102</td>
              </tr>
              <tr>
                <td>L</td>
                <td>38 / 97</td>
                <td>32 / 81</td>
                <td>42 / 107</td>
              </tr>
              <tr>
                <td>XL</td>
                <td>40 / 102</td>
                <td>34 / 86</td>
                <td>44 / 112</td>
              </tr>
            </tbody>
          </table>
          <p style={{ "marginTop": "1.5rem", "fontSize": "0.82rem", "textAlign": "center" }}>
            Between sizes? We recommend going up. For a perfect fit, consider a{" "}
            <Link href="/custom-order/" style={{ "color": "var(--color-rose-dark)", "borderBottom": "1px solid var(--color-rose)" }}>
              custom order
            </Link>
            .
          </p>
          {/* MEASUREMENT GUIDE */}
          <div className="measure-guide reveal">
            <h3>How to Take Your Measurements</h3>
            <div className="measure-layout">
              <div className="measure-diagram">
                <img src="/assets/images/how-to-measure.jpeg" alt="How to take measurements — Bust, Waist, Hip diagram" />
              </div>
              <div className="measure-steps">
                <div className="measure-step">
                  <strong>Bust</strong>
                  <p>Measure around the fullest part of your bust, keeping the tape straight across your back.</p>
                </div>
                <div className="measure-step">
                  <strong>Waist</strong>
                  <p>Measure around your natural waistline — the smallest part of your waist.</p>
                </div>
                <div className="measure-step">
                  <strong>Hips</strong>
                  <p>Measure around the fullest part of your hips, usually 7–9 inches below the waist.</p>
                </div>
              </div>
            </div>
            <p className="measure-note">
              For the most flawless fit, we recommend choosing our made-to-measure service.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
