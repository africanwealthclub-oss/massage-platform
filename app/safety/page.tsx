import Link from "next/link";

export default function SafetyPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>Safety &amp; Terms</h1>
        <p>
          How Asomdwoe keeps customers and therapists safe — and the rules everyone
          agrees to by using the platform.
        </p>
      </div>

      <div className="sample-notice">
        <strong>Demo:</strong> this is a summary of the safety and terms that would apply
        on the live platform. It is not legal advice.
      </div>

      <div className="prose">
        <h2>Verification process</h2>
        <p>
          Every therapist who wants the Verified badge must complete three steps:
        </p>
        <ul>
          <li><strong>Details:</strong> first name, area and services offered.</li>
          <li><strong>Phone verification:</strong> we confirm the therapist&apos;s phone number by code.</li>
          <li><strong>ID verification:</strong> a Ghana Card, passport or driving licence, plus any massage training certificates, reviewed by our team.</li>
        </ul>
        <p>
          The Verified badge appears only after all three steps pass. Profiles without the
          badge are clearly marked “Verification pending”.
        </p>

        <h2>Privacy — your number is never shown</h2>
        <p>
          Personal phone numbers are never shown on the platform. When you send a contact
          request, the therapist sees only your first name, your message and your preferred
          time. They reply through the platform. A therapist may share their own number
          with you if they choose to — you are never required to share yours.
        </p>
        <p>
          We collect only what is needed to run the service: your first name, area, contact
          requests and notification preferences. We do not sell personal data.
        </p>

        <h2>Code of conduct</h2>
        <p>Everyone using Asomdwoe agrees to:</p>
        <ul>
          <li>Treat each other with respect at all times — in messages and in person.</li>
          <li>Keep sessions professional. Massage on this platform is therapeutic only.</li>
          <li>Be honest about identity, qualifications and prices.</li>
          <li>Show up on time, or cancel with as much notice as possible.</li>
          <li>Never ask for, or share, another person&apos;s private contact details.</li>
        </ul>
        <p>
          Any behaviour that breaks this code — including harassment, inappropriate
          requests or dishonesty — can lead to removal from the platform.
        </p>

        <h2>Reporting</h2>
        <p>
          If a therapist or customer behaves inappropriately, report them from their
          profile or by contacting our team. Reports are reviewed by a person, not only
          by software, and reporters are kept anonymous. Serious reports may be shared
          with the police where the law requires it.
        </p>

        <h2>Cancellation</h2>
        <p>
          Customers may cancel a request at any time before it is confirmed. Once a
          session is agreed, please cancel at least 3 hours before the start time so the
          therapist can offer the slot to someone else. Repeated late cancellations or
          no-shows may affect your account.
        </p>

        <h2>Payments</h2>
        <p>
          Massage payments are arranged directly between the customer and the therapist,
          not on the platform. Agree the price before the session — the prices shown on
          profiles are the therapist&apos;s listed prices. Asomdwoe does not take payment
          for massages and does not hold customer money.
        </p>

        <h2>Provider subscriptions — terms summary</h2>
        <ul>
          <li>A verified provider profile costs $10/month.</li>
          <li>The subscription covers the public profile, the Verified badge (once ID is approved) and contact requests.</li>
          <li>Providers may cancel at any time; the profile stays live until the end of the paid month.</li>
          <li>Profiles that break the code of conduct may be suspended or removed without refund.</li>
        </ul>

        <h2>Terms summary</h2>
        <p>
          Asomdwoe is a marketplace that connects customers with independent massage
          therapists. Therapists are independent providers, not employees of Asomdwoe.
          Asomdwoe is not responsible for the quality of a session, but we investigate
          every report and remove providers who break our rules. Prices on profiles are
          set by therapists and are shown in Ghana cedis (GH₵).
        </p>
        <p>
          <Link href="/">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}
