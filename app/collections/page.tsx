// Generated from the original Jekyll page collections.html; edit freely.
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore Ayesa Dream Couture collections — Corset Sets, Fairytale Gowns, and Seasonal Collections.",
  alternates: { canonical: "/collections/" },
};

export default function Page() {
  return (
    <>
      <section className="section" style={{ "paddingTop": "calc(7rem + 72px)" }}>
        <div className="section__inner">
          <div className="section__header reveal">
            <span className="label">Collections</span>
            <h1 style={{ "fontStyle": "italic" }}>Dreams Made Wearable</h1>
            <p>Each collection is a chapter in an ongoing story of fantasy, nature, and feminine elegance.</p>
          </div>
          <div className="collections-grid">
            {/* Corset Sets */}
            <button className="coll-card reveal" data-modal="modal-coll-corset">
              <div className="coll-card__image">
                <img src="/assets/images/collections/corset-sets.jpeg" alt="Corset Tops" />
              </div>
              <span className="label">Collection 01</span>
              <h3>Corset Tops</h3>
              <p>
                Structured elegance meets soft femininity. Each corset top is sculpted to celebrate the figure while embracing romance.
              </p>
              <span className="coll-card__link">Explore Collection →</span>
            </button>
            {/* Fairytale Gowns */}
            <button className="coll-card reveal" data-modal="modal-coll-gowns" data-delay="150">
              <div className="coll-card__image">
                <div className="img-ph" style={{ "height": "100%" }}>Fairytale Gowns</div>
              </div>
              <span className="label">Collection 02</span>
              <h3>Fairytale Gowns</h3>
              <p>
                Dramatic silhouettes crafted with layers of dreams. For the moments that deserve to feel like magic.
              </p>
              <span className="coll-card__link">Explore Collection →</span>
            </button>
            {/* Seasonal Collections */}
            <button className="coll-card reveal" data-modal="modal-coll-seasonal" data-delay="300">
              <div className="coll-card__image">
                <img src="/assets/images/collections/corset-sets-2.jpeg" alt="Seasonal Collections" />
              </div>
              <span className="label">Collection 03</span>
              <h3>Seasonal Collections</h3>
              <p>
                Inspired by seasons, moods, and nature. Limited pieces that capture the fleeting beauty of each passing chapter.
              </p>
              <span className="coll-card__link">Explore Collection →</span>
            </button>
          </div>
        </div>
      </section>
      {/* COLLECTION MODAL — Corset Tops */}
      <div className="product-modal" id="modal-coll-corset" role="dialog" aria-modal="true" aria-label="Corset Tops Collection">
        <div className="product-modal__inner coll-modal__inner">
          <button className="product-modal__close" aria-label="Close">×</button>
          <div className="coll-modal__layout">
            <div className="coll-modal__img">
              <img src="/assets/images/collections/corset-sets.jpeg" alt="Corset Tops" />
            </div>
            <div className="coll-modal__details">
              <span className="label">Collection 01</span>
              <h2>Corset Tops</h2>
              <p className="coll-modal__desc">
                Structured elegance meets soft femininity. Each corset top is sculpted to celebrate the figure — boned, shaped, and finished with intention. From sweetheart necklines to square cuts, every piece is a study in feminine architecture.
              </p>
              <hr className="product-rule" />
              <div className="coll-modal__meta">
                <div>
                  <span className="coll-modal__key">Signature Detail</span>
                  <span className="coll-modal__val">Handcrafted appliqués, ribbon lace-up backs</span>
                </div>
                <div>
                  <span className="coll-modal__key">Available As</span>
                  <span className="coll-modal__val">{"Ready to Wear & Custom Order"}</span>
                </div>
                <div>
                  <span className="coll-modal__key">Dispatch</span>
                  <span className="coll-modal__val">4–8 weeks · Express on request</span>
                </div>
              </div>
              <div className="coll-modal__actions">
                <Link href="/shop/" className="btn btn--filled">View in Shop</Link>
                {" "}
                <Link href="/custom-order/" className="btn">Order Custom</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* COLLECTION MODAL — Fairytale Gowns */}
      <div className="product-modal" id="modal-coll-gowns" role="dialog" aria-modal="true" aria-label="Fairytale Gowns Collection">
        <div className="product-modal__inner coll-modal__inner">
          <button className="product-modal__close" aria-label="Close">×</button>
          <div className="coll-modal__layout">
            <div className="coll-modal__img coll-modal__img--ph">
              <div className="img-ph" style={{ "height": "100%" }}>Fairytale Gowns</div>
            </div>
            <div className="coll-modal__details">
              <span className="label">Collection 02</span>
              <h2>Fairytale Gowns</h2>
              <p className="coll-modal__desc">
                Dramatic silhouettes born from dreams and stardust. These gowns are for the moments that deserve to feel like magic — grand entrances, unforgettable evenings, and days you want to remember forever. Each piece is crafted entirely to your vision.
              </p>
              <hr className="product-rule" />
              <div className="coll-modal__meta">
                <div>
                  <span className="coll-modal__key">Signature Detail</span>
                  <span className="coll-modal__val">Layered skirts, dramatic volume, hand-finished edges</span>
                </div>
                <div>
                  <span className="coll-modal__key">Available As</span>
                  <span className="coll-modal__val">Custom Order Only</span>
                </div>
                <div>
                  <span className="coll-modal__key">Dispatch</span>
                  <span className="coll-modal__val">8–14 weeks depending on design</span>
                </div>
              </div>
              <div className="coll-modal__actions">
                <Link href="/custom-order/" className="btn btn--filled">Start Your Gown</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* COLLECTION MODAL — Seasonal Collections */}
      <div className="product-modal" id="modal-coll-seasonal" role="dialog" aria-modal="true" aria-label="Seasonal Collections">
        <div className="product-modal__inner coll-modal__inner">
          <button className="product-modal__close" aria-label="Close">×</button>
          <div className="coll-modal__layout">
            <div className="coll-modal__img">
              <img src="/assets/images/collections/corset-sets-2.jpeg" alt="Seasonal Collections" />
            </div>
            <div className="coll-modal__details">
              <span className="label">Collection 03</span>
              <h2>Seasonal Collections</h2>
              <p className="coll-modal__desc">
                Inspired by the turning of seasons, the moods of nature, and the quiet poetry of each passing chapter. Seasonal pieces are released in limited runs — each one a moment captured in fabric, never to be repeated exactly the same way twice.
              </p>
              <hr className="product-rule" />
              <div className="coll-modal__meta">
                <div>
                  <span className="coll-modal__key">Signature Detail</span>
                  <span className="coll-modal__val">Limited runs, season-inspired palettes</span>
                </div>
                <div>
                  <span className="coll-modal__key">Available As</span>
                  <span className="coll-modal__val">{"Limited Ready to Wear & Custom Order"}</span>
                </div>
                <div>
                  <span className="coll-modal__key">Drops</span>
                  <span className="coll-modal__val">Announced via Instagram</span>
                </div>
              </div>
              <div className="coll-modal__actions">
                <Link href="/custom-order/" className="btn btn--filled">Order Custom</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="cta-banner">
        <div className="cta-banner__inner">
          <span className="label reveal">Don't See What You Imagined?</span>
          <h2 className="reveal" data-delay="100">Create Something Entirely Yours</h2>
          <p className="reveal" data-delay="200">Every dream outfit begins with a conversation.</p>
          <Link href="/custom-order/" className="btn btn--filled reveal" data-delay="300">
            Start Your Custom Order
          </Link>
        </div>
      </section>
    </>
  );
}
