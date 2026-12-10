"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Provider, Verification, formatGHS, priceRange, PROVIDER_COVERS } from "@/lib/data";

export const SAVED_KEY = "asomdwoe-saved";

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

/** Save / favourite button. Demo only — stored in the browser. */
export function SaveButton({ providerId, providerName }: { providerId: string; providerName: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      if (raw) setSaved((JSON.parse(raw) as string[]).includes(providerId));
    } catch {
      // ignore
    }
  }, [providerId]);

  const toggle = () => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      const list: string[] = raw ? JSON.parse(raw) : [];
      const next = saved ? list.filter((id) => id !== providerId) : [...list, providerId];
      localStorage.setItem(SAVED_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setSaved(!saved);
  };

  return (
    <button
      type="button"
      className={`save-btn${saved ? " saved" : ""}`}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${providerName} from saved` : `Save ${providerName}`}
      onClick={toggle}
    >
      {saved ? "♥ Saved" : "♡ Save"}
    </button>
  );
}

export function ProviderCard({ provider }: { provider: Provider }) {
  const cover = PROVIDER_COVERS[provider.id];
  return (
    <article className="provider-card feed-card">
      <div className="feed-cover">
        {cover && (
          <img src={cover.src} alt={cover.alt} loading="lazy" />
        )}
        <span className="sample-photo-tag">Sample photo</span>
        <div className="feed-cover-save">
          <SaveButton providerId={provider.id} providerName={provider.firstName} />
        </div>
      </div>
      <div className="feed-body">
        <div className="provider-top feed-top">
          <span className="feed-avatar">
            <Monogram firstName={provider.firstName} gender={provider.gender} />
          </span>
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
          <span className="rating-empty"> · ★ No ratings yet</span>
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
