import Link from "next/link";
import { notFound } from "next/navigation";
import { getProvider, PROVIDERS, IMAGES } from "@/lib/data";
import { Monogram, VerifiedBadge, VerificationBadges, ServicePriceList } from "@/components/ProviderCard";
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

  return (
    <div className="container">
      <p style={{ marginTop: 24 }}>
        <Link href="/providers">← Back to providers</Link>
      </p>

      <img
        className="img-banner"
        style={{ marginTop: 16 }}
        src={IMAGES.spaStillLife.src}
        alt={IMAGES.spaStillLife.alt}
      />

      <div className="detail-head">
        <div className="provider-top">
          <Monogram firstName={provider.firstName} gender={provider.gender} />
          <div>
            <h1 className="provider-name" style={{ fontSize: "1.6rem" }}>
              {provider.firstName} <VerifiedBadge verified={provider.verified} />
            </h1>
            <p className="provider-meta">
              {provider.gender} therapist · {provider.area} · {provider.yearsExperience} years experience
            </p>
            <p className="avail">Available: {provider.availability}</p>
          </div>
        </div>
        <div style={{ marginTop: 14 }}>
          <VerificationBadges verification={provider.verification} />
          <p className="hint" style={{ marginTop: 8 }}>
            {provider.verified
              ? "All three checks passed — phone, identity and profile."
              : "Verification is still in progress for this profile. Phone is verified; identity and profile checks are pending."}
          </p>
        </div>
        <p style={{ marginTop: 16 }}>{provider.about}</p>
        <p className="hint" style={{ marginTop: 8 }}>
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
      </div>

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
