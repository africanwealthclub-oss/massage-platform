import Link from "next/link";

export default function SafetyRulesPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>Safety rules</h1>
        <p>
          The rules that keep Asomdwoe safe for customers and therapists — and what
          happens when they are broken.
        </p>
      </div>

      <div className="sample-notice">
        <strong>Demo:</strong> this is a summary of the safety rules that would apply on
        the live platform. It is not legal advice.
      </div>

      <div className="prose">
        <h2>Code of conduct</h2>
        <p>Everyone using Asomdwoe agrees to:</p>
        <ul>
          <li>Treat each other with respect at all times — in messages and in person.</li>
          <li>Keep sessions professional. Massage on this platform is therapeutic only.</li>
          <li>Be honest about identity, qualifications and prices.</li>
          <li>Show up on time, or cancel with as much notice as possible.</li>
          <li>Never ask for, or share, another person&apos;s private contact details.</li>
          <li>Never ask anyone to move the conversation off the platform to share a number or arrange payment.</li>
        </ul>

        <h2>For customers</h2>
        <ul>
          <li>Check the three verification badges before you book: phone, identity and profile.</li>
          <li>Keep every message in the app. If a therapist asks for your number or asks you to pay outside the platform, report them.</li>
          <li>Agree the price, time and place before the session. Never pay in advance through the platform — massage payments are arranged directly.</li>
          <li>Meet in a place you are comfortable with, and tell someone you trust where you are going.</li>
          <li>If anything feels wrong at any point, end the session and report it.</li>
        </ul>

        <h2>For therapists</h2>
        <ul>
          <li>Only your first name and area are shown publicly. Never share your home address or personal phone number on your profile.</li>
          <li>Reply to customers through the platform. Share your own number only if you choose to, and only after a request is agreed.</li>
          <li>Be honest about your qualifications, your prices and your availability.</li>
          <li>If a customer behaves inappropriately, report and block them — you do not have to take the booking.</li>
        </ul>

        <h2>Reporting and blocking</h2>
        <p>
          Every profile has a Report button and a Block button. Reports go to a human
          moderation queue, and reporters stay anonymous. Blocking hides a profile from
          your lists and stops them messaging you. Serious reports may be shared with the
          police where the law requires it.
        </p>

        <h2>Suspicious-account detection</h2>
        <p>
          Our team reviews accounts flagged by automatic checks, including:
        </p>
        <ul>
          <li>Three or more reports in 7 days.</li>
          <li>A phone number or contact details appearing in a public profile or description.</li>
          <li>Prices far below the usual range for the service, used to attract bookings.</li>
          <li>The same photo or description appearing on several different profiles.</li>
          <li>Messages that repeatedly ask customers to move off the platform.</li>
        </ul>
        <p>
          Flagged accounts are reviewed by a person — a flag is never an automatic ban.
          The team can warn the account, suspend it, or dismiss the flag.
        </p>

        <h2>What happens when rules are broken</h2>
        <ul>
          <li><strong>Warning</strong> — for a first, minor problem.</li>
          <li><strong>Suspension</strong> — the profile is hidden while we investigate.</li>
          <li><strong>Removal</strong> — for harassment, dishonesty, inappropriate requests or repeated rule-breaking. Removed providers lose their subscription without refund.</li>
        </ul>

        <p>
          <Link href="/safety">← Back to the Trust &amp; Safety centre</Link>
        </p>
      </div>
    </div>
  );
}
