import Link from "next/link";
import { IMAGES } from "@/lib/data";

export default function SafetyPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>Trust &amp; Safety centre</h1>
        <p>
          How Asomdwoe keeps customers and therapists safe — verification, privacy,
          reporting and the rules everyone agrees to.
        </p>
      </div>

      <img className="img-banner" style={{ marginTop: 24 }} src={IMAGES.calmPool.src} alt={IMAGES.calmPool.alt} />

      <div className="sample-notice">
        <strong>Demo:</strong> this is a summary of the safety and terms that would apply
        on the live platform. It is not legal advice.
      </div>

      <section className="section" aria-label="Verification">
        <h2>Three verification badges</h2>
        <p className="section-intro">
          Every therapist who wants the Verified badge must complete three steps — and the
          badge appears only after all three pass.
        </p>
        <div className="steps">
          <div className="step-card">
            <div className="step-num">1</div>
            <h3>Phone verified</h3>
            <p>We confirm the therapist&apos;s phone number by code. The number itself is never shown publicly.</p>
          </div>
          <div className="step-card">
            <div className="step-num">2</div>
            <h3>Identity verified</h3>
            <p>A Ghana Card, passport or driving licence, plus any massage training certificates, reviewed by our team.</p>
          </div>
          <div className="step-card">
            <div className="step-num">3</div>
            <h3>Profile verified</h3>
            <p>We check the profile itself — services, prices, area and description — before it goes live with the badge.</p>
          </div>
        </div>
        <p style={{ marginTop: 16 }}>
          Profiles without the badge are clearly marked “Verification pending”.
        </p>
      </section>

      <section className="section" aria-label="Privacy">
        <h2>Privacy — your number is never shown</h2>
        <p className="section-intro">
          Personal phone numbers are never shown on the platform. When you send a contact
          request, the therapist sees only your first name, your message and your preferred
          time. They reply through the platform, in <Link href="/messages">Messages</Link>.
          A therapist may share their own number with you if they choose to — you are never
          required to share yours. A provider&apos;s home address is never shown publicly.
        </p>
        <p>
          We collect only what is needed to run the service: your first name, area, contact
          requests and notification preferences. We do not sell personal data.
        </p>
      </section>

      <section className="section" aria-label="Reporting and moderation">
        <h2>Reporting, blocking &amp; moderation</h2>
        <p className="section-intro">
          Every profile has a Report button and a Block button. Reports go to a human
          moderation queue — a person reviews them, not only software — and reporters stay
          anonymous. Our team also reviews accounts flagged by suspicious-account checks
          (repeated reports, contact details in a public profile, prices far below the
          usual range, or messages pushing customers off the platform).
        </p>
        <p style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link className="btn btn-outline" href="/safety-rules">Read the safety rules →</Link>
          <Link className="btn btn-outline" href="/terms">Read the terms →</Link>
        </p>
      </section>

      <section className="section" aria-label="Payments and cancellations">
        <h2>Payments &amp; cancellations</h2>
        <p>
          Massage payments are arranged directly between the customer and the therapist,
          not on the platform. Agree the price before the session — the prices shown on
          profiles are the therapist&apos;s listed prices in Ghana cedis. Asomdwoe does not
          take payment for massages and does not hold customer money.
        </p>
        <p>
          Customers may cancel a request at any time before it is confirmed. Once a session
          is agreed, please cancel at least 3 hours before the start time. A verified
          provider profile costs $10/month — see the <Link href="/terms">terms</Link> for the
          subscription summary.
        </p>
      </section>

      <p style={{ marginTop: 24 }}>
        <Link href="/">← Back to home</Link>
      </p>
    </div>
  );
}
