import Link from "next/link";
import { Provider, Verification, formatGHS, priceRange } from "@/lib/data";

export function Monogram({ firstName, gender }: { firstName: string; gender: string }) {
  return (
    <span
      className={`monogram ${gender === "Female" ? "female" : "male"}`}
      aria-label={`Profile picture placeholder for ${firstName}`}
    >
      {firstName.charAt(0)}
    </span>
  );
}

export function VerifiedBadge({ verified }: { verified: boolean }) {
  if (verified) {
    return <span className="badge badge-verified">✓ Verified</span>;
  }
  return <span className="badge badge-unverified">Verification pending</span>;
}

/** The three verification badges shown on every profile. */
export function VerificationBadges({ verification }: { verification: Verification }) {
  const items: { label: string; done: boolean }[] = [
    { label: "Phone verified", done: verification.phone },
    { label: "Identity verified", done: verification.identity },
    { label: "Profile verified", done: verification.profile },
  ];
  return (
    <span className="verification-badges" aria-label="Verification status">
      {items.map((item) => (
        <span
          key={item.label}
          className={`badge ${item.done ? "badge-verified" : "badge-unverified"}`}
          title={item.done ? `${item.label}` : `${item.label} — pending`}
        >
          {item.done ? "✓" : "○"} {item.label}
        </span>
      ))}
    </span>
  );
}

export function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <article className="provider-card">
      <div className="provider-top">
        <Monogram firstName={provider.firstName} gender={provider.gender} />
        <div>
          <h3 className="provider-name">
            {provider.firstName}{" "}
            <VerifiedBadge verified={provider.verified} />
          </h3>
          <p className="provider-meta">
            {provider.gender} therapist · {provider.area} · {provider.yearsExperience} years experience
          </p>
        </div>
      </div>
      <VerificationBadges verification={provider.verification} />
      <div className="tag-list">
        {provider.services.map((s) => (
          <span className="tag" key={s.service}>{s.service}</span>
        ))}
      </div>
      <p className="price-line">
        <strong>{priceRange(provider)}</strong> per session
      </p>
      <p className="avail">Available: {provider.availability}</p>
      <div className="card-actions">
        <Link className="btn btn-small" href={`/providers/${provider.id}`}>
          View profile
        </Link>
        <Link className="btn btn-outline btn-small" href={`/request?provider=${provider.id}`}>
          Request contact
        </Link>
      </div>
      <p className="card-foot">
        <Link href={`/providers/${provider.id}#report`}>Report this profile</Link>
      </p>
    </article>
  );
}

export function ServicePriceList({ provider }: { provider: Provider }) {
  return (
    <div>
      {provider.services.map((s) => (
        <div className="service-row" key={s.service}>
          <span>{s.service} massage</span>
          <span className="price">{formatGHS(s.price)} / session</span>
        </div>
      ))}
      <p className="hint">
        Payment is arranged directly between you and {provider.firstName}. No payment is taken on this platform.
      </p>
    </div>
  );
}
