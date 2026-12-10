import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>Terms</h1>
        <p>The terms everyone agrees to by using Asomdwoe.</p>
      </div>

      <div className="sample-notice">
        <strong>Demo:</strong> this is a summary of the terms that would apply on the live
        platform. It is not legal advice.
      </div>

      <div className="prose">
        <h2>1. What Asomdwoe is</h2>
        <p>
          Asomdwoe is a marketplace that connects customers with independent massage
          therapists in Accra, Ghana. Therapists are independent providers, not employees
          of Asomdwoe. Asomdwoe is not responsible for the quality of a session, but we
          investigate every report and remove providers who break our rules.
        </p>

        <h2>2. Who can use it</h2>
        <p>
          Customers and therapists must be 18 or older. You must give honest information
          about who you are, what you offer and what you charge.
        </p>

        <h2>3. Verification</h2>
        <p>
          A therapist earns the Verified badge only after all three checks pass: phone
          verified, identity verified (Ghana Card, passport or driving licence reviewed
          by our team) and profile verified. Profiles without the badge are clearly
          marked “Verification pending”.
        </p>

        <h2>4. Payments</h2>
        <p>
          Customers use the platform for free. Massage payments are arranged directly
          between the customer and the therapist, not on the platform. Agree the price
          before the session — the prices shown on profiles are the therapist&apos;s listed
          prices in Ghana cedis (GH₵). Asomdwoe does not take payment for massages and
          does not hold customer money.
        </p>

        <h2>5. Provider subscriptions</h2>
        <ul>
          <li>A verified provider profile costs $10/month.</li>
          <li>The subscription covers the public profile, the Verified badge (once ID is approved) and contact requests.</li>
          <li>Providers may cancel at any time; the profile stays live until the end of the paid month.</li>
          <li>Profiles that break the code of conduct may be suspended or removed without refund.</li>
        </ul>

        <h2>6. Cancellations</h2>
        <p>
          Customers may cancel a request at any time before it is confirmed. Once a
          session is agreed, please cancel at least 3 hours before the start time so the
          therapist can offer the slot to someone else. Repeated late cancellations or
          no-shows may affect your account.
        </p>

        <h2>7. Privacy</h2>
        <p>
          Personal phone numbers are never shown on the platform. We collect only what is
          needed to run the service: your first name, area, contact requests and
          notification preferences. We do not sell personal data. A provider&apos;s home
          address is never shown publicly.
        </p>

        <h2>8. Safety and conduct</h2>
        <p>
          Everyone using Asomdwoe agrees to the <Link href="/safety-rules">Safety Rules</Link>:
          treat each other with respect, keep sessions professional and therapeutic only,
          and never ask for or share another person&apos;s private contact details. Breaking
          the rules can lead to suspension or removal.
        </p>

        <h2>9. Reports and moderation</h2>
        <p>
          Reports are reviewed by a person, not only by software, and reporters stay
          anonymous. Serious reports may be shared with the police where the law requires
          it. Accounts flagged by our suspicious-account checks are reviewed by the team.
        </p>

        <h2>10. Changes to these terms</h2>
        <p>
          We may update these terms as the platform grows. The version on this page is
          the one that applies.
        </p>

        <p>
          <Link href="/safety">← Back to the Trust &amp; Safety centre</Link>
        </p>
      </div>
    </div>
  );
}
