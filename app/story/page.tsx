// Generated from the original Jekyll page story.html; edit freely.
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The story behind Ayesa Dream Couture — born from a vision to create a world where fashion feels like a fairytale.",
  alternates: { canonical: "/story/" },
};

export default function Page() {
  return (
    <>
      <div className="story-page">
        <div className="story-hero section--alt">
          <span className="label reveal">Our Story</span>
          <h1 className="reveal" data-delay="100">Born from a Dream</h1>
          <div className="divider reveal" data-delay="200"></div>
        </div>
        <div className="story-body">
          <p className="reveal">
            Ayesa Dream Couture was born from a vision to create a world where fashion feels like a fairytale.
          </p>
          <p className="reveal" data-delay="100">
            Growing from a passion for art, nature, and emotions, the brand reflects a universe of softness, elegance, and imagination.
          </p>
          <p className="reveal" data-delay="200">
            Every design is an expression — of a feeling, a dream, or a fleeting moment of beauty.
          </p>
          <p className="reveal" data-delay="300">
            We don't just create garments, we create experiences that make you feel like the main character of your own story.
          </p>
        </div>
        <section className="cta-banner">
          <div className="cta-banner__inner">
            <span className="label reveal">Ready to Begin?</span>
            <h2 className="reveal" data-delay="100">Your Story Starts Here</h2>
            <p className="reveal" data-delay="200">Let us craft a piece that is as unique as your journey.</p>
            <Link href="/custom-order/" className="btn btn--filled reveal" data-delay="300">
              Start your dream dress with us
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
