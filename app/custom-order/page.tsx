// Generated from the original Jekyll page custom-order.html; edit freely.
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Order",
  description: "Start your dream dress — share your vision and Ayesa Dream Couture will bring it to life.",
  alternates: { canonical: "/custom-order/" },
};

export default function Page() {
  return (
    <>
      <div className="form-page">
        <span className="label reveal">Custom Order</span>
        <h1 className="reveal" data-delay="100">Start your dream dress with us</h1>
        <p className="reveal" data-delay="200">
          Create a piece that is uniquely yours. Share your vision, and we will bring it to life.
        </p>
        <form action="https://formspree.io/f/mpqyeepo" method="POST">
          {/* PERSONAL DETAILS */}
          <div className="form-section reveal">
            <p className="form-section__title">Personal Details</p>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">Full Name *</label>
                {" "}
                <input type="text" id="name" name="name" required placeholder="Your full name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email Address *</label>
                {" "}
                <input type="email" id="email" name="email" required placeholder="your@email.com" />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone Number (WhatsApp preferred)</label>
                {" "}
                <input type="tel" id="phone" name="phone" placeholder="+1 234 567 8900" />
              </div>
              <div className="field">
                <label htmlFor="location">{"City & Country"}</label>
                {" "}
                <input type="text" id="location" name="location" placeholder="City, Country" />
              </div>
            </div>
          </div>
          {/* OUTFIT DETAILS */}
          <div className="form-section reveal">
            <p className="form-section__title">Outfit Details</p>
            <div className="form-grid">
              <div className="field form-grid--full">
                <label>What would you like to create? *</label>
                <div className="check-group">
                  <label>
                    <input type="checkbox" name="outfit_type" value="Corset + Skirt Set" />
                    {" "}Corset + Skirt Set
                  </label>
                  {" "}
                  <label>
                    <input type="checkbox" name="outfit_type" value="Fairytale Gown" />
                    {" "}Fairytale Gown
                  </label>
                  {" "}
                  <label>
                    <input type="checkbox" name="outfit_type" value="Custom Fantasy Outfit" />
                    {" "}Custom Fantasy Outfit
                  </label>
                </div>
              </div>
              <div className="field">
                <label htmlFor="occasion">Occasion / Event Type</label>
                <select id="occasion" name="occasion">
                  <option value="">Select occasion</option>
                  <option>Wedding</option>
                  <option>Reception</option>
                  <option>Photoshoot</option>
                  <option>Red Carpet</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="event_date">Event Date</label>
                {" "}
                <input type="date" id="event_date" name="event_date" />
              </div>
              <div className="field form-grid--full">
                <label>Delivery Timeline</label>
                <div className="check-group">
                  <label>
                    <input type="radio" name="timeline" value="Standard (4–8 weeks)" />
                    {" "}Standard (4–8 weeks)
                  </label>
                  {" "}
                  <label>
                    <input type="radio" name="timeline" value="Express (extra charges apply)" />
                    {" "}Express (extra charges apply)
                  </label>
                </div>
              </div>
            </div>
          </div>
          {/* DESIGN VISION */}
          <div className="form-section reveal">
            <p className="form-section__title">Design Vision</p>
            <div className="form-grid">
              <div className="field form-grid--full">
                <label htmlFor="dream_desc">Describe your dream outfit *</label>
                <textarea id="dream_desc" name="dream_description" rows={4} placeholder="Example: soft pastel butterfly gown, dramatic princess look, floral corset with tulle skirt..." required />
              </div>
              <div className="field form-grid--full">
                <label>Preferred Silhouette</label>
                <div className="check-group">
                  <label>
                    <input type="radio" name="silhouette" value="Ball Gown" />
                    {" "}Ball Gown
                  </label>
                  {" "}
                  <label>
                    <input type="radio" name="silhouette" value="A-line" />
                    {" "}A-line
                  </label>
                  {" "}
                  <label>
                    <input type="radio" name="silhouette" value="Mermaid" />
                    {" "}Mermaid
                  </label>
                  {" "}
                  <label>
                    <input type="radio" name="silhouette" value="Custom" />
                    {" "}Custom
                  </label>
                </div>
              </div>
              <div className="field">
                <label htmlFor="color_palette">Color Palette</label>
                {" "}
                <input type="text" id="color_palette" name="color_palette" placeholder="Pastels / Specific shade / Custom color" />
              </div>
              <div className="field form-grid--full">
                <label>Embellishment Preference</label>
                <div className="check-group">
                  <label>
                    <input type="checkbox" name="embellishment" value="3D Flowers" />
                    {" "}3D Flowers
                  </label>
                  {" "}
                  <label>
                    <input type="checkbox" name="embellishment" value="Pearls" />
                    {" "}Pearls
                  </label>
                  {" "}
                  <label>
                    <input type="checkbox" name="embellishment" value="Butterflies" />
                    {" "}Butterflies
                  </label>
                  {" "}
                  <label>
                    <input type="checkbox" name="embellishment" value="Crystals / Stones" />
                    {" "}Crystals / Stones
                  </label>
                  {" "}
                  <label>
                    <input type="checkbox" name="embellishment" value="Minimal" />
                    {" "}Minimal
                  </label>
                  {" "}
                  <label>
                    <input type="checkbox" name="embellishment" value="Heavy Couture" />
                    {" "}Heavy Couture
                  </label>
                </div>
              </div>
            </div>
          </div>
          {/* INSPIRATION REFERENCES */}
          <div className="form-section reveal">
            <p className="form-section__title">Inspiration References</p>
            <div className="form-grid">
              <div className="field form-grid--full">
                <label htmlFor="inspo_links">Inspiration Links (Pinterest / Instagram etc.)</label>
                <textarea id="inspo_links" name="inspiration_links" rows={3} placeholder="Paste your inspiration links here — Pinterest boards, Instagram posts, etc." />
              </div>
            </div>
          </div>
          {/* MEASUREMENTS */}
          <div className="form-section reveal">
            <p className="form-section__title">Body Measurements (inches or cm — please specify)</p>
            <div className="measure-guide">
              <p className="measure-guide__label">Not sure how to measure? Use this guide:</p>
              <img src="/assets/images/how-to-measure.jpeg" alt="How to take body measurements guide" className="measure-guide__img" />
            </div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="bust">Bust</label>
                {" "}
                <input type="text" id="bust" name="bust" placeholder={"e.g. 34\""} />
              </div>
              <div className="field">
                <label htmlFor="waist">Waist</label>
                {" "}
                <input type="text" id="waist" name="waist" placeholder={"e.g. 28\""} />
              </div>
              <div className="field">
                <label htmlFor="hip">Hip</label>
                {" "}
                <input type="text" id="hip" name="hip" placeholder={"e.g. 38\""} />
              </div>
              <div className="field">
                <label htmlFor="shoulder">Shoulder Width</label>
                {" "}
                <input type="text" id="shoulder" name="shoulder_width" placeholder={"e.g. 14\""} />
              </div>
              <div className="field">
                <label htmlFor="armhole">Armhole</label>
                {" "}
                <input type="text" id="armhole" name="armhole" placeholder={"e.g. 15\""} />
              </div>
              <div className="field">
                <label htmlFor="sleeve">Sleeve Length (if needed)</label>
                {" "}
                <input type="text" id="sleeve" name="sleeve_length" placeholder={"e.g. 24\""} />
              </div>
              <div className="field">
                <label htmlFor="outfit_length">Outfit Length</label>
                {" "}
                <input type="text" id="outfit_length" name="outfit_length" placeholder={"e.g. 60\""} />
              </div>
              <div className="field">
                <label htmlFor="height">Height</label>
                {" "}
                <input type="text" id="height" name="height" placeholder={"e.g. 5'6\""} />
              </div>
              <div className="field">
                <label htmlFor="heel">Heel Height (if wearing heels)</label>
                {" "}
                <input type="text" id="heel" name="heel_height" placeholder={"e.g. 3\""} />
              </div>
            </div>
          </div>
          {/* BUDGET & NOTES */}
          <div className="form-section reveal">
            <p className="form-section__title">{"Budget & Additional Notes"}</p>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="budget">Your Budget Range</label>
                {" "}
                <input type="text" id="budget" name="budget" placeholder="e.g. $500–$800 USD" />
              </div>
              <div className="field form-grid--full">
                <label htmlFor="notes">Specific Requirements or Notes</label>
                <textarea id="notes" name="notes" rows={3} placeholder="Any additional details, allergies to materials, special requests..." />
              </div>
            </div>
          </div>
          {/* DELIVERY */}
          <div className="form-section reveal">
            <p className="form-section__title">Delivery Details</p>
            <div className="form-grid">
              <div className="field form-grid--full">
                <label htmlFor="address">Full Delivery Address</label>
                <textarea id="address" name="delivery_address" rows={2} placeholder="Street, City, State, Country" />
              </div>
              <div className="field">
                <label htmlFor="pincode">Pincode / Zip Code</label>
                {" "}
                <input type="text" id="pincode" name="pincode" placeholder="e.g. 10001" />
              </div>
            </div>
          </div>
          <div className="reveal">
            <button type="submit" className="btn btn--filled">Submit My Dream Order</button>
          </div>
        </form>
      </div>
    </>
  );
}
