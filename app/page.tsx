// Generated from the original Jekyll page index.html; edit freely.
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__inner">
          <p className="hero__eyebrow reveal">Enter the world of Ayesa</p>
          <h1 className="reveal" data-delay="100">
            Where Nature Blooms
            <br />
            into Fairytale Dreams
          </h1>
          <p className="hero__sub reveal" data-delay="200">
            Enter a world where dreams are stitched into reality, and every silhouette tells a story of fantasy, emotion, and art.
          </p>
          <Link href="/custom-order/" className="btn reveal" data-delay="300">Start your dream dress with us</Link>
        </div>
        <div className="hero__scroll">Scroll</div>
      </section>
      {/* FEATURED COLLECTIONS */}
      <section className="section feat-collections">
        <div className="section__inner">
          <div className="section__header reveal">
            <span className="label">Featured Collections</span>
            <h2>Crafted for Dreamers</h2>
            <p className="feat-collections__by">Designed by Ayesa</p>
          </div>
          {/* Tabs */}
          <div className="fc-tabs reveal" data-delay="100">
            <button className="fc-tab is-active" data-tab="corset-tops">Corset Tops</button>
            {" "}
            <button className="fc-tab" data-tab="fairytale-gowns">Fairytale Gowns</button>
            {" "}
            <button className="fc-tab" data-tab="seasonal">Seasonal Collection</button>
          </div>
          {/* Panel: Corset Tops */}
          <div className="fc-panel is-active" id="fc-corset-tops">
            <div className="fc-products">
              <button className="shop-card-item reveal" data-modal="modal-black-butterfly">
                <div className="shop-card-item__img">
                  <img src="/assets/images/shop/corset-black-butterfly-front.jpeg" alt="Midnight Butterfly Corset Top" />
                  {" "}
                  <span className="product-badge">New</span>
                </div>
                <div className="shop-card-item__info">
                  <h3>Midnight Butterfly Corset Top</h3>
                  <p>A Signature Piece by Ayesa</p>
                  <span className="shop-card-item__view">View Details →</span>
                </div>
              </button>
              {" "}
              <button className="shop-card-item reveal" data-modal="modal-mint-satin" data-delay="150">
                <div className="shop-card-item__img">
                  <img src="/assets/images/shop/corset-blue-satin-front.jpeg" alt="Mint Satin Corset Top" />
                  {" "}
                  <span className="product-badge">Limited</span>
                </div>
                <div className="shop-card-item__info">
                  <h3>Mint Satin Corset Top</h3>
                  <p>A Signature Piece by Ayesa</p>
                  <span className="shop-card-item__view">View Details →</span>
                </div>
              </button>
            </div>
            <div className="fc-panel__footer"><Link href="/shop/" className="btn">View All in Shop →</Link></div>
          </div>
          {/* Panel: Fairytale Gowns */}
          <div className="fc-panel" id="fc-fairytale-gowns">
            <div className="fc-coming-soon">
              <span className="label">Collection 02</span>
              <h3>Fairytale Gowns</h3>
              <p>
                Dramatic silhouettes crafted with layers of dreams. For the moments that deserve to feel like magic. Available as custom order only.
              </p>
              <Link href="/custom-order/" className="btn btn--filled">Start Your Gown</Link>
            </div>
          </div>
          {/* Panel: Seasonal */}
          <div className="fc-panel" id="fc-seasonal">
            <div className="fc-coming-soon">
              <span className="label">Collection 03</span>
              <h3>Seasonal Collection</h3>
              <p>
                Inspired by seasons, moods, and nature. Limited pieces released in drops — each one a moment captured in fabric, never to be repeated.
              </p>
              <Link href="/custom-order/" className="btn btn--filled">Order Custom</Link>
            </div>
          </div>
        </div>
      </section>
      {/* Product modals (shared with shop page) */}
      <div className="product-modal" id="modal-black-butterfly" role="dialog" aria-modal="true" aria-label="Midnight Butterfly Corset Top">
        <div className="product-modal__inner">
          <button className="product-modal__close" aria-label="Close">×</button>
          <div className="product-layout">
            <div className="product-gallery">
              <div className="product-gallery__main">
                <img src="/assets/images/shop/corset-black-butterfly-front.jpeg" alt="Midnight Butterfly Corset Top — Front" />
                {" "}
                <span className="product-img__cap">Front</span>
              </div>
              <div className="product-gallery__thumbs">
                <div className="product-img">
                  <img src="/assets/images/shop/corset-black-laceup-back.jpeg" alt="Back" />
                  {" "}
                  <span className="product-img__cap">Back</span>
                </div>
                <div className="product-img">
                  <img src="/assets/images/shop/corset-black-butterfly-detail.jpeg" alt="Detail" />
                  {" "}
                  <span className="product-img__cap">Detail</span>
                </div>
              </div>
            </div>
            <div className="product-details">
              <span className="product-badge">New</span>
              <h2 className="product-name">Midnight Butterfly Corset Top</h2>
              <p className="product-signature">A Signature Piece by Ayesa</p>
              <hr className="product-rule" />
              <div className="product-sizes">
                <div className="product-sizes__header">
                  <span className="product-sizes__label">Select Size</span>
                  {" "}
                  <Link href="/contact/#size-chart" className="product-sizes__guide">Size Guide</Link>
                </div>
                <div className="product-sizes__grid">
                  <button className="size-box">XXS</button>
                  {" "}
                  <button className="size-box">XS</button>
                  {" "}
                  <button className="size-box">S</button>
                  {" "}
                  <button className="size-box">M</button>
                  {" "}
                  <button className="size-box">L</button>
                  {" "}
                  <button className="size-box">XL</button>
                  {" "}
                  <button className="size-box">Custom</button>
                </div>
              </div>
              <p className="product-dispatch">Dispatch: 4–8 weeks · Express available on request</p>
              <Link href="/contact/" className="btn btn--filled product-cta">Enquire Now</Link>
              <div className="prod-accordion">
                <div className="prod-acc-item">
                  <button className="prod-acc-q">
                    Description{" "}
                    <span className="prod-acc-icon">+</span>
                  </button>
                  <div className="prod-acc-a">
                    A strapless fitted corset top crafted in rich midnight velvet. Features a sweetheart neckline, structured boning, and handcrafted 3D teal butterfly appliqués with pearl centres at each wing. Finished with a satin ribbon lace-up back.
                  </div>
                </div>
                <div className="prod-acc-item">
                  <button className="prod-acc-q">
                    {"Designed & Curated By"}{" "}
                    <span className="prod-acc-icon">+</span>
                  </button>
                  <div className="prod-acc-a">
                    {"Ayesa — Founder & Lead Designer, Ayesa Dream Couture."}
                    <br />
                    Each piece is imagined and crafted with intention, drawing from a world of fantasy, nature, and feminine artistry.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="product-modal" id="modal-mint-satin" role="dialog" aria-modal="true" aria-label="Mint Satin Corset Top">
        <div className="product-modal__inner">
          <button className="product-modal__close" aria-label="Close">×</button>
          <div className="product-layout">
            <div className="product-gallery--2">
              <div className="product-img">
                <img src="/assets/images/shop/corset-blue-satin-front.jpeg" alt="Mint Satin Corset Top — Front" />
                {" "}
                <span className="product-img__cap">Front</span>
              </div>
              <div className="product-img">
                <img src="/assets/images/shop/corset-blue-satin-laceup-back.jpeg" alt="Mint Satin Corset Top — Back" />
                {" "}
                <span className="product-img__cap">Back</span>
              </div>
            </div>
            <div className="product-details">
              <span className="product-badge">Limited</span>
              <h2 className="product-name">Mint Satin Corset Top</h2>
              <p className="product-signature">A Signature Piece by Ayesa</p>
              <hr className="product-rule" />
              <div className="product-sizes">
                <div className="product-sizes__header">
                  <span className="product-sizes__label">Select Size</span>
                  {" "}
                  <Link href="/contact/#size-chart" className="product-sizes__guide">Size Guide</Link>
                </div>
                <div className="product-sizes__grid">
                  <button className="size-box">XXS</button>
                  {" "}
                  <button className="size-box">XS</button>
                  {" "}
                  <button className="size-box">S</button>
                  {" "}
                  <button className="size-box">M</button>
                  {" "}
                  <button className="size-box">L</button>
                  {" "}
                  <button className="size-box">XL</button>
                  {" "}
                  <button className="size-box">Custom</button>
                </div>
              </div>
              <p className="product-dispatch">Dispatch: 4–8 weeks · Express available on request</p>
              <Link href="/contact/" className="btn btn--filled product-cta">Enquire Now</Link>
              <div className="prod-accordion">
                <div className="prod-acc-item">
                  <button className="prod-acc-q">
                    Description{" "}
                    <span className="prod-acc-icon">+</span>
                  </button>
                  <div className="prod-acc-a">
                    A strapless fitted corset top in smooth mint satin. Features a square neckline, structured boning with clean panel seaming, and a satin ribbon lace-up tie-back. Minimal, refined, and effortlessly elegant.
                  </div>
                </div>
                <div className="prod-acc-item">
                  <button className="prod-acc-q">
                    {"Designed & Curated By"}{" "}
                    <span className="prod-acc-icon">+</span>
                  </button>
                  <div className="prod-acc-a">
                    {"Ayesa — Founder & Lead Designer, Ayesa Dream Couture."}
                    <br />
                    Each piece is imagined and crafted with intention, drawing from a world of fantasy, nature, and feminine artistry.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* COUTURE EXPERIENCE PREVIEW */}
      <div className="preview">
        <div className="preview__image img-ph reveal reveal--left">Couture Atelier</div>
        <div className="preview__content reveal reveal--right">
          <span className="label">The Couture Experience</span>
          <blockquote>
            Every piece is not just designed — it is imagined, crafted, and brought to life through a deeply personal couture journey.
          </blockquote>
          <Link href="/experience/" className="btn">Discover the Experience</Link>
        </div>
      </div>
      {/* DESIGN PHILOSOPHY */}
      <section className="philosophy section--alt">
        <div className="philosophy__inner">
          <span className="label reveal">Design Philosophy</span>
          <blockquote className="reveal" data-delay="100">
            Inspired by nature, emotions, and fantasy worlds, Ayesa Dream Couture transforms delicate ideas into wearable art.
          </blockquote>
          <div className="divider reveal" data-delay="200"></div>
          <Link href="/story/" className="btn reveal" data-delay="300">Our Story</Link>
        </div>
      </section>
      {/* TAGLINES */}
      <section className="taglines">
        <div className="taglines__inner">
          <p className="taglines__line reveal"><strong>Design your dream dress with us</strong></p>
          <p className="taglines__line reveal" data-delay="150">Enter the world of Ayesa</p>
        </div>
      </section>
      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="cta-banner__inner">
          <span className="label reveal">Begin Your Journey</span>
          <h2 className="reveal" data-delay="100">Start your dream dress with us</h2>
          <p className="reveal" data-delay="200">
            Share your vision and we will bring it to life through the art of couture.
          </p>
          <Link href="/custom-order/" className="btn btn--filled reveal" data-delay="300">Book a Consultation</Link>
        </div>
      </section>
    </>
  );
}
