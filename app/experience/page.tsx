// Generated from the original Jekyll page experience.html; edit freely.
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Couture Experience",
  description: "A deeply personal couture journey — from consultation to the final fitting, every step crafted exclusively for you.",
  alternates: { canonical: "/experience/" },
};

export default function Page() {
  return (
    <>
      <section className="section" style={{ "paddingTop": "calc(7rem + 72px)" }}>
        <div className="section__inner">
          <div className="section__header reveal">
            <span className="label">Exclusively Yours</span>
            <h1 style={{ "fontStyle": "italic" }}>The Couture Experience</h1>
            <p>
              At Ayesa Dream Couture, every piece is made exclusively for you. Our couture process is a deeply personal journey where your vision meets our artistry.
            </p>
          </div>
          <div className="steps">
            <div className="step reveal">
              <span className="step__num">01</span>
              <h3>Consultation</h3>
              <p>
                Understanding your dream, personality, and occasion. This is where your story begins and our vision takes shape.
              </p>
            </div>
            <div className="step reveal" data-delay="100">
              <span className="step__num">02</span>
              <h3>Concept Development</h3>
              <p>
                Moodboards and inspirations crafted uniquely for you — a visual language built around your imagination.
              </p>
            </div>
            <div className="step reveal" data-delay="200">
              <span className="step__num">03</span>
              <h3>Sketching</h3>
              <p>Translating ideas into couture illustrations. Every line drawn with intention and artistry.</p>
            </div>
            <div className="step reveal" data-delay="300">
              <span className="step__num">04</span>
              <h3>Material Selection</h3>
              <p>
                Handpicked fabrics, textures, and embellishments chosen to bring your vision to life with exquisite detail.
              </p>
            </div>
            <div className="step reveal" data-delay="400">
              <span className="step__num">05</span>
              <h3>Creation</h3>
              <p>Detailed craftsmanship and handwork — each stitch placed with care, patience, and passion.</p>
            </div>
            <div className="step reveal" data-delay="500">
              <span className="step__num">06</span>
              <h3>Final Fitting</h3>
              <p>Perfecting the silhouette to your body. The moment your dream becomes a wearable reality.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-banner section--alt">
        <div className="cta-banner__inner">
          <span className="label reveal">Begin Your Journey</span>
          <h2 className="reveal" data-delay="100">Book Your Couture Appointment</h2>
          <p className="reveal" data-delay="200">Every great gown begins with a single conversation.</p>
          <Link href="/custom-order/" className="btn btn--filled reveal" data-delay="300">Book Now</Link>
        </div>
      </section>
    </>
  );
}
