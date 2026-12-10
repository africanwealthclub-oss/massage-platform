import Link from "next/link";
import { notFound } from "next/navigation";
import { getProvider, PROVIDERS, IMAGES, PROVIDER_COVERS, priceRange } from "@/lib/data";
import { Monogram, VerifiedBadge, VerificationBadges, ServicePriceList, SaveButton } from "@/components/ProviderCard";
import { ReportBlock } from "@/components/ReportBlock";

export function generateStaticParams() {
  return PROVIDERS.map((p) => ({ id: p.id }));
}

export default async function ProviderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const provider = getProvider(id);
  if (!provider) notFound();
  const cover = PROVIDER_COVERS[provider.id] ?? IMAGES.spaStillLife;
  const gridPhotos = [cover, IMAGES.spaStillLife, IMAGES.calmPool];

  return (
    <div className="container">
      <p style={{ marginTop: 24 }}>
        <Link href="/providers">← Back to providers</Link>
      </p>

      {/* Social-profile header: banner photo, avatar, stats row */}
      <div className="profile-banner">
        <img className="profile-banner-img" src={cover.src} alt={cover.alt} />
        <span className="sample-photo-tag">Sample photo — placeholder, not the real provider</span>
      </div>
      <div className="profile-head">
        <span className="profile-avatar">
          <Monogram firstName={provider.firstName} gender={provider.gender} />
        </span>
        <div className="profile-id">
          <h1 className="provider-name" style={{ fontSize: "1.6rem" }}>
            {provider.firstName} <VerifiedBadge verified={provider.verified} />
          </h1>
          <p className="provider-meta">
            {provider.gender} therapist · {provider.area} · Accra
          </p>
          <VerificationBadges verification={provider.verification} />
        </div>
        <div className="profile-actions">
          <SaveButton providerId={provider.id} providerName={provider.firstName} />
        </div>
      </div>

      <div className="stats-row" aria-label="Profile summary">
        <div className="stat-cell">
          <div className="stat-num">{provider.yearsExperience}</div>
          <div className="stat-label">Years experience</div>
        </div>
        <div className="stat-cell">
          <div className="stat-num">{provider.services.length}</div>
          <div className="stat-label">Services</div>
        </div>
        <div className="stat-cell">
          <div className="stat-num">{priceRange(provider).split(" - ")[0]}</div>
          <div className="stat-label">From, per session</div>
        </div>
        <div className="stat-cell">
          <div className="stat-num">—</div>
          <div className="stat-label">No ratings yet</div>
        </div>
      </div>

      <p style={{ marginTop: 16 }}>{provider.about}</p>
      <p className="hint">
        Profile photo is an initials monogram in this demo — real providers never have
        to show a photo of themselves, and a home address or personal phone number is
        never shown publicly.
      </p>
      <div className="card-actions" style={{ marginTop: 16 }}>
        <Link className="btn" href={`/request?provider=${provider.id}`}>
          Request contact
        </Link>
        <Link className="btn btn-outline" href={`/messages?provider=${provider.id}`}>
          Message in the app
        </Link>
      </div>
      <p className="hint">
        Your phone number is never shown. {provider.firstName} replies through the platform.
      </p>

      <section className="panel" style={{ marginTop: 24 }} aria-label="Photos">
        <h2>Photos</h2>
        <p className="hint">
          Sample photos — placeholders showing the kind of session, not the real provider.
        </p>
        <div className="photo-grid">
          {gridPhotos.map((img, i) => (
            <img key={i} src={img.src} alt={img.alt} loading="lazy" />
          ))}
        </div>
      </section>

      <div className="detail-grid">
        <section className="panel" aria-label="Services and prices">
          <h2>Services &amp; prices</h2>
          <ServicePriceList provider={provider} />
        </section>

        <section className="panel" aria-label="Availability">
          <h2>Availability</h2>
          <p>{provider.availability}</p>
          <p className="hint">
            Times shown are samples. Confirm the exact time with {provider.firstName} after
            your contact request.
          </p>
          <h3 style={{ marginTop: 16 }}>Area</h3>
          <p>{provider.area}, Accra</p>
          <p className="hint">Service area only — a home address is never shown.</p>
          <h3 style={{ marginTop: 16 }}>Experience</h3>
          <p>{provider.yearsExperience} years (sample)</p>
        </section>
      </div>

      <section className="panel" style={{ marginTop: 16 }} aria-label="Reviews">
        <h2>Reviews</h2>
        <div className="empty-state">
          <p><strong>No reviews yet.</strong></p>
          <p>Reviews appear here after verified bookings.</p>
        </div>
      </section>

      <section className="panel" style={{ marginTop: 16 }} aria-label="Report or block">
        <ReportBlock providerId={provider.id} providerName={provider.firstName} />
      </section>

      <div className="sample-notice">
        <strong>Demo notice:</strong> {provider.firstName}&apos;s profile is a SAMPLE. No real
        bookings are made here.
      </div>
    </div>
  );
}
