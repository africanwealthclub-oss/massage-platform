import Link from "next/link";
import { IMAGES } from "@/lib/data";

export default function HowItWorksPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>How it works</h1>
        <p>
          Two simple journeys — one for customers looking for a massage, and one for
          therapists who want to be found.
        </p>
      </div>

      <img className="img-banner" style={{ marginTop: 24 }} src={IMAGES.spaStillLife.src} alt={IMAGES.spaStillLife.alt} />

      <section className="section" aria-label="For customers">
        <h2>For customers</h2>
        <p className="section-intro">Search → Find a provider → View their profile → Contact them. Customers use the platform for free.</p>
        <div className="steps">
          <div className="step-card">
            <div className="step-num">1</div>
            <h3>Search</h3>
            <p>
              Choose your area in Accra, the service you want, the arrangement that fits
              you, and your preferred therapist gender. Read the <Link href="/services">services guide</Link> first
              if you are not sure which massage to pick.
            </p>
          </div>
          <div className="step-card">
            <div className="step-num">2</div>
            <h3>Find a provider</h3>
            <p>
              Compare providers by price in GHS, availability and experience. Look for the
              three verification badges — phone, identity and profile — before you choose.
            </p>
          </div>
          <div className="step-card">
            <div className="step-num">3</div>
            <h3>View their profile</h3>
            <p>
              Open the profile to see every service and price, availability, the
              therapist&apos;s description and the reviews section. Reviews appear only after
              verified bookings — if it says “No reviews yet”, that is honest, not missing.
            </p>
          </div>
          <div className="step-card">
            <div className="step-num">4</div>
            <h3>Contact privately</h3>
            <p>
              Send a private contact request or a message in the app. Your phone number is
              never shown. Agree a time and place directly with the therapist, and agree
              the price before the session — payment is arranged between you, not on the platform.
            </p>
          </div>
        </div>
        <p style={{ marginTop: 20 }}>
          <Link className="btn" href="/providers">Find a therapist →</Link>
        </p>
      </section>

      <section className="section" aria-label="For therapists">
        <h2>For therapists</h2>
        <p className="section-intro">Register → Verify your identity → Pay $10/month → Create your profile → Get listed.</p>
        <div className="steps">
          <div className="step-card">
            <div className="step-num">1</div>
            <h3>Register</h3>
            <p>Create your account with your first name, gender, area and the services you offer. Only your first name and area are ever shown publicly.</p>
          </div>
          <div className="step-card">
            <div className="step-num">2</div>
            <h3>Verify your identity</h3>
            <p>Verify your phone number by code, then submit your Ghana Card, passport or driving licence plus any training certificates. Our team reviews every application.</p>
          </div>
          <div className="step-card">
            <div className="step-num">3</div>
            <h3>Pay $10/month</h3>
            <p>Your verified profile costs $10/month. It covers your public profile, the Verified badge once your ID is approved, and contact requests from customers.</p>
          </div>
          <div className="step-card">
            <div className="step-num">4</div>
            <h3>Create your profile</h3>
            <p>Set your services and prices in GHS, your availability and a short description. Your photo is an initials monogram — a real photo is never required.</p>
          </div>
          <div className="step-card">
            <div className="step-num">5</div>
            <h3>Get listed</h3>
            <p>Once your ID is approved, your profile goes live and customers can find you by area, service, arrangement and gender. Reply to contact requests through the platform.</p>
          </div>
        </div>
        <p style={{ marginTop: 20 }}>
          <Link className="btn" href="/register">Register as a provider →</Link>
        </p>
      </section>

      <section className="section" aria-label="Good to know">
        <h2>Good to know</h2>
        <div className="trust-grid">
          <div className="trust-card">
            <h3>No booking fees</h3>
            <p>Customers pay nothing to use Asomdwoe. Massage payments go directly to the therapist.</p>
          </div>
          <div className="trust-card">
            <h3>Group bookings</h3>
            <p>Choose a group arrangement and contact two therapists to arrange a shared session — for example, two people at home or in a hotel.</p>
          </div>
          <div className="trust-card">
            <h3>Stay safe</h3>
            <p>Keep every message in the app, never share your number, and report anything that feels wrong. Read the <Link href="/safety-rules">safety rules</Link>.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
