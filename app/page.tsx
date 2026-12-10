"use client";

import { useState } from "react";
import Link from "next/link";
import { PROVIDERS, IMAGES, SERVICE_GUIDE, FAQS, SERVICE_IMAGES } from "@/lib/data";
import { ProviderCard } from "@/components/ProviderCard";
import { FilterControls, applyFilters, EMPTY_FILTERS, type Filters } from "@/components/Filters";

const STORIES: { id: string; label: string; img: string; alt: string }[] = [
  { id: "verified", label: "Verified", img: IMAGES.spaStillLife.src, alt: IMAGES.spaStillLife.alt },
  { id: "new", label: "New", img: IMAGES.calmRoom.src, alt: IMAGES.calmRoom.alt },
  { id: "experienced", label: "Most experienced", img: IMAGES.calmPool.src, alt: IMAGES.calmPool.alt },
  { id: "service:Swedish", label: "Swedish", img: SERVICE_IMAGES.Swedish.src, alt: SERVICE_IMAGES.Swedish.alt },
  { id: "service:Deep Tissue", label: "Deep Tissue", img: SERVICE_IMAGES["Deep Tissue"].src, alt: SERVICE_IMAGES["Deep Tissue"].alt },
  { id: "service:Sports", label: "Sports", img: SERVICE_IMAGES.Sports.src, alt: SERVICE_IMAGES.Sports.alt },
  { id: "service:Aromatherapy", label: "Aromatherapy", img: SERVICE_IMAGES.Aromatherapy.src, alt: SERVICE_IMAGES.Aromatherapy.alt },
];

export default function HomePage() {
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [story, setStory] = useState("all");
  const base = applyFilters(PROVIDERS, filters);
  let results = base;
  if (story === "verified") results = base.filter((p) => p.verified);
  if (story === "new") results = base.filter((p) => !p.verified);
  if (story === "experienced") results = [...base].sort((a, b) => b.yearsExperience - a.yearsExperience);
  if (story.startsWith("service:")) {
    const service = story.slice("service:".length);
    results = base.filter((p) => p.services.some((s) => s.service === service));
  }

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>
            Find your calm.<br />
            <span className="gold">Book a verified therapist.</span>
          </h1>
          <p className="lede">
            Asomdwoe connects you with verified massage therapists across Accra —
            at your home, office or hotel. Private, discreet and professional.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="stories-row" aria-label="Highlights">
          {STORIES.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`story-chip${story === s.id ? " active" : ""}`}
              aria-pressed={story === s.id}
              onClick={() => setStory(story === s.id ? "all" : s.id)}
            >
              <span className="story-ring">
                <img src={s.img} alt="" loading="lazy" />
              </span>
              <span className="story-label">{s.label}</span>
            </button>
          ))}
        </div>
        <p className="hint" style={{ textAlign: "center" }}>
          Tap a highlight to filter the feed. All photos are samples.
        </p>

        <div className="search-card" role="search" aria-label="Find a therapist">
          <FilterControls filters={filters} onChange={setFilters} />
          <p className="hint" style={{ marginTop: 12 }}>
            {results.length} therapist{results.length === 1 ? "" : "s"} available
            {filters.area || filters.service || filters.gender !== "Any" || filters.arrangement ? " matching your search" : " in Accra"}.
          </p>
        </div>

        <div className="sample-notice">
          <strong>Demo notice:</strong> All providers, prices and content on this demo are
          SAMPLES. No real bookings are made here.
        </div>

        <section aria-label="Therapists">
          {results.length === 0 ? (
            <div className="empty-state" style={{ marginTop: 20 }}>
              <p><strong>No therapists match your search yet.</strong></p>
              <p>Try a different area, service, arrangement or gender filter.</p>
            </div>
          ) : (
            <div className="cards-grid">
              {results.map((p) => (
                <ProviderCard key={p.id} provider={p} />
              ))}
            </div>
          )}
          <p style={{ marginTop: 20 }}>
            <Link className="btn btn-outline" href="/providers">See all providers →</Link>
          </p>
        </section>

        <section className="section" aria-label="Services">
          <h2>Services guide</h2>
          <p className="section-intro">
            Every service, explained simply — so you can pick the right one before you search.
          </p>
          <img
            className="img-banner"
            src={IMAGES.spaStillLife.src}
            alt={IMAGES.spaStillLife.alt}
            loading="lazy"
          />
          <div className="cards-grid" style={{ marginTop: 16 }}>
            {SERVICE_GUIDE.slice(0, 3).map((s) => (
              <div className="step-card" key={s.service}>
                <h3>{s.service}</h3>
                <p>{s.blurb}</p>
                <p className="hint">Best for: {s.bestFor}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>
            <Link className="btn btn-outline" href="/services">See the full services guide →</Link>
          </p>
        </section>

        <section className="section" aria-label="How it works">
          <h2>How it works</h2>
          <p className="section-intro">Two simple journeys — one for customers, one for therapists.</p>
          <h3>For customers</h3>
          <div className="steps">
            <div className="step-card">
              <div className="step-num">1</div>
              <h3>Search</h3>
              <p>Choose your area, service, arrangement and preferred therapist gender. Every profile shows services, prices in GHS and availability.</p>
            </div>
            <div className="step-card">
              <div className="step-num">2</div>
              <h3>Find &amp; view</h3>
              <p>Open a profile to see the three verification badges, services and prices, and the empty-state reviews section.</p>
            </div>
            <div className="step-card">
              <div className="step-num">3</div>
              <h3>Contact privately</h3>
              <p>Send a private contact request or message in the app. Your phone number is never shown.</p>
            </div>
          </div>
          <h3 style={{ marginTop: 28 }}>For therapists</h3>
          <div className="steps">
            <div className="step-card">
              <div className="step-num">1</div>
              <h3>Register</h3>
              <p>Create your account with your first name, area and services.</p>
            </div>
            <div className="step-card">
              <div className="step-num">2</div>
              <h3>Verify</h3>
              <p>Verify your phone, then submit your ID for review by our team.</p>
            </div>
            <div className="step-card">
              <div className="step-num">3</div>
              <h3>Pay &amp; get listed</h3>
              <p>Pay $10/month, create your profile with services and prices, and get listed once approved.</p>
            </div>
          </div>
          <p style={{ marginTop: 20 }}>
            <Link className="btn btn-outline" href="/how-it-works">How it works in full →</Link>
          </p>
        </section>

        <section className="section" aria-label="Trust and safety">
          <h2>Trust &amp; Safety</h2>
          <p className="section-intro">Your privacy and safety come first on every screen.</p>
          <img
            className="img-banner"
            src={IMAGES.calmPool.src}
            alt={IMAGES.calmPool.alt}
            loading="lazy"
          />
          <div className="trust-grid" style={{ marginTop: 16 }}>
            <div className="trust-card">
              <h3>Three verification badges</h3>
              <p>Phone verified, identity verified and profile verified — all three before the Verified badge appears.</p>
            </div>
            <div className="trust-card">
              <h3>Private contact</h3>
              <p>Your phone number is never shown to a therapist. They reply through the platform and only share their number if they choose to.</p>
            </div>
            <div className="trust-card">
              <h3>Report &amp; block</h3>
              <p>Every profile has Report and Block buttons. Reports go to a human moderation queue, and flagged accounts are reviewed in admin.</p>
            </div>
          </div>
          <p style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link className="btn btn-outline" href="/safety">Trust &amp; Safety centre →</Link>
            <Link className="btn btn-outline" href="/safety-rules">Safety rules →</Link>
            <Link className="btn btn-outline" href="/terms">Terms →</Link>
          </p>
        </section>

        <section className="section" aria-label="Frequently asked questions">
          <h2>Questions, answered</h2>
          <div className="faq-list">
            {FAQS.slice(0, 3).map((f) => (
              <div className="faq-item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>
            <Link className="btn btn-outline" href="/faq">Read all FAQs →</Link>
          </p>
        </section>

        <section className="section" aria-label="For therapists">
          <div className="panel" style={{ background: "var(--green)", border: "none" }}>
            <h2 style={{ color: "var(--cream)" }}>Are you a massage therapist in Accra?</h2>
            <p style={{ color: "#cfddd4", marginBottom: 16 }}>
              Join Asomdwoe with a verified profile for $10/month. Get found by customers
              looking for a therapist they can trust.
            </p>
            <Link className="btn btn-gold" href="/register">Register as a provider →</Link>
          </div>
        </section>
      </div>
    </>
  );
}
