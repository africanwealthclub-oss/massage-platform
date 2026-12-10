import Link from "next/link";
import { notFound } from "next/navigation";
import { getProvider, PROVIDERS } from "@/lib/data";
import { Monogram, VerifiedBadge, ServicePriceList } from "@/components/ProviderCard";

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
        <p style={{ marginTop: 16 }}>{provider.about}</p>
        <div className="card-actions" style={{ marginTop: 16 }}>
          <Link className="btn" href={`/request?provider=${provider.id}`}>
            Request contact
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

      <div className="sample-notice">
        <strong>Demo notice:</strong> {provider.firstName}&apos;s profile is a SAMPLE. No real
        bookings are made here.
      </div>
    </div>
  );
}
