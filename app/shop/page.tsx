// Generated from the original Jekyll page shop.html; edit freely.
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shop",
  description: "Ready to wear dreams — a curated selection of limited Ayesa Dream Couture designs available for immediate purchase.",
  alternates: { canonical: "/shop/" },
};

export default function Page() {
  return (
    <>
      <section className="section" style={{ "paddingTop": "calc(7rem + 72px)" }}>
        <div className="section__inner">
          <div className="section__header reveal">
            <span className="label">Ready to Wear</span>
            <h1 style={{ "fontStyle": "italic" }}>Ready to Wear Dreams</h1>
            <p>
              A curated selection of limited designs available for immediate purchase. Each piece is one of a kind.
            </p>
          </div>
          <span className="shop-section-label reveal">Corset Tops</span>
          {/* Card grid */}
          <div className="shop-cards">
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
        </div>
      </section>
      {/* PRODUCT MODAL — Midnight Butterfly Corset Top */}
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
      {/* PRODUCT MODAL — Mint Satin Corset Top */}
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
      <section className="cta-banner section--alt">
        <div className="cta-banner__inner">
          <span className="label reveal">Something More Personal?</span>
          <h2 className="reveal" data-delay="100">Design Your Own Dream</h2>
          <p className="reveal" data-delay="200">Nothing compares to a piece made exclusively for you.</p>
          <Link href="/custom-order/" className="btn btn--filled reveal" data-delay="300">Start a Custom Order</Link>
        </div>
      </section>
    </>
  );
}
