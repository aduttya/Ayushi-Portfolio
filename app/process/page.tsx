// Generated from the original Jekyll page process.html; edit freely.
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "From Dream to Dress",
  description: "The Ayesa Dream Couture design process — from inspiration and moodboards to the final handcrafted look.",
  alternates: { canonical: "/process/" },
};

export default function Page() {
  return (
    <>
      <section className="section" style={{ "paddingTop": "calc(7rem + 72px)" }}>
        <div className="section__inner">
          <div className="section__header reveal">
            <span className="label">Design Process</span>
            <h1 style={{ "fontStyle": "italic" }}>From Dream to Dress</h1>
            <p>
              Every couture piece begins as a dream and transforms into a masterpiece through a detailed artistic journey.
            </p>
          </div>
          <div className="timeline">
            <div className="tl-item reveal">
              <div className="tl-num">01</div>
              <div className="tl-line"></div>
              <div className="tl-content">
                <h3>Inspiration</h3>
                <p>
                  Nature, butterflies, flowers, emotions, and fantasy worlds. The universe around us becomes the first sketch.
                </p>
              </div>
            </div>
            <div className="tl-item reveal" data-delay="100">
              <div className="tl-num">02</div>
              <div className="tl-line"></div>
              <div className="tl-content">
                <h3>Moodboard Creation</h3>
                <p>
                  Colors, textures, and visual storytelling come together into a curated world built around your vision.
                </p>
              </div>
            </div>
            <div className="tl-item reveal" data-delay="150">
              <div className="tl-num">03</div>
              <div className="tl-line"></div>
              <div className="tl-content">
                <h3>Sketching</h3>
                <p>
                  Hand-drawn couture sketches bringing imagination to form — each line a promise of what is to come.
                </p>
              </div>
            </div>
            <div className="tl-item reveal" data-delay="200">
              <div className="tl-num">04</div>
              <div className="tl-line"></div>
              <div className="tl-content">
                <h3>Fabric Selection</h3>
                <p>
                  Soft tulles, organza, silks, and delicate materials chosen with care for drape, texture, and feeling.
                </p>
              </div>
            </div>
            <div className="tl-item reveal" data-delay="250">
              <div className="tl-num">05</div>
              <div className="tl-line"></div>
              <div className="tl-content">
                <h3>Embellishment Design</h3>
                <p>
                  3D butterflies, pearls, crystals, and floral appliqués — every detail decided with intention and artistry.
                </p>
              </div>
            </div>
            <div className="tl-item reveal" data-delay="300">
              <div className="tl-num">06</div>
              <div className="tl-line"></div>
              <div className="tl-content">
                <h3>Sampling</h3>
                <p>
                  A first prototype is created and refined until every proportion and silhouette feels exactly right.
                </p>
              </div>
            </div>
            <div className="tl-item reveal" data-delay="350">
              <div className="tl-num">07</div>
              <div className="tl-line"></div>
              <div className="tl-content">
                <h3>Final Creation</h3>
                <p>
                  Handcrafted detailing and finishing — the most intimate stage, where patience becomes beauty.
                </p>
              </div>
            </div>
            <div className="tl-item reveal" data-delay="400">
              <div className="tl-num">08</div>
              <div className="tl-line"></div>
              <div className="tl-content">
                <h3>The Final Look</h3>
                <p>
                  A dream transformed into a wearable fairytale. You wear not just a garment, but an entire world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-banner section--deep">
        <div className="cta-banner__inner">
          <span className="label reveal">Ready to Begin?</span>
          <h2 className="reveal" data-delay="100">Start your dream dress with us</h2>
          <p className="reveal" data-delay="200">Tell us your vision and watch it become real.</p>
          <Link href="/custom-order/" className="btn btn--filled reveal" data-delay="300">Custom Order</Link>
        </div>
      </section>
    </>
  );
}
