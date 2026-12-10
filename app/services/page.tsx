import Link from "next/link";
import { IMAGES, SERVICE_GUIDE, SERVICE_IMAGES, servicePriceRange } from "@/lib/data";

export default function ServicesPage() {
  const relaxation = SERVICE_GUIDE.filter((s) => s.group === "Relaxation");
  const recovery = SERVICE_GUIDE.filter((s) => s.group === "Recovery");

  const renderGroup = (title: string, intro: string, items: typeof SERVICE_GUIDE, image: typeof IMAGES.spaStillLife) => (
    <section className="section" aria-label={title}>
      <h2>{title}</h2>
      <p className="section-intro">{intro}</p>
      <img className="img-banner" src={image.src} alt={image.alt} loading="lazy" />
      <div className="cards-grid" style={{ marginTop: 16 }}>
        {items.map((s) => {
          const range = servicePriceRange(s.service);
          const img = SERVICE_IMAGES[s.service];
          return (
            <article className="provider-card feed-card" key={s.service}>
              <div className="feed-cover">
                {img && <img src={img.src} alt={img.alt} loading="lazy" />}
                <span className="sample-photo-tag">Sample photo</span>
              </div>
              <div className="feed-body">
                <h3 className="provider-name">{s.service}</h3>
                <p className="provider-meta">{s.group}</p>
                <p>{s.blurb}</p>
                <p className="hint">Best for: {s.bestFor}</p>
                {range && (
                  <p className="price-line">
                    Sample prices on this demo: <strong>{range}</strong> per session
                  </p>
                )}
                <div className="card-actions">
                  <Link className="btn btn-outline btn-small" href={`/providers?service=${encodeURIComponent(s.service)}`}>
                    Find {s.service} therapists →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="container">
      <div className="page-head">
        <h1>Services guide</h1>
        <p>
          Every massage on Asomdwoe, explained simply — what it is, who it suits, and
          what sample providers charge. Prices are set by each therapist and shown in
          Ghana cedis on their profile.
        </p>
      </div>

      <div className="sample-notice">
        <strong>Demo prices:</strong> the price ranges below come from the sample
        providers on this demo. Real therapists set their own prices.
      </div>

      {renderGroup(
        "Relaxation",
        "Slow, calm sessions for stress, sleep and switching off.",
        relaxation,
        IMAGES.spaStillLife
      )}
      {renderGroup(
        "Recovery",
        "Firmer, targeted work for muscles that train hard or ache.",
        recovery,
        IMAGES.calmPool
      )}

      <section className="section" aria-label="Not sure which to pick">
        <div className="panel">
          <h2>Not sure which to pick?</h2>
          <p>
            First time? Start with Swedish — it is the gentlest and the easiest way to
            find out what you like. Training hard or stiff from the gym? Try Sports or
            Deep Tissue. Want something calm with scent? Aromatherapy.
          </p>
          <p style={{ marginTop: 10 }}>
            <Link className="btn" href="/providers">Browse all providers →</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
