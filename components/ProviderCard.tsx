import Link from "next/link";
import { Provider, formatGHS, priceRange } from "@/lib/data";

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
