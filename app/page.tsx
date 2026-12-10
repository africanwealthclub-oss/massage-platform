"use client";

import { useState } from "react";
import Link from "next/link";
import { PROVIDERS } from "@/lib/data";
import { ProviderCard } from "@/components/ProviderCard";
import { FilterControls, applyFilters, type Filters } from "@/components/Filters";

export default function HomePage() {
  const [filters, setFilters] = useState<Filters>({ area: "", service: "", gender: "Any" });
  const results = applyFilters(PROVIDERS, filters);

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
        <div className="search-card" role="search" aria-label="Find a therapist">
          <FilterControls filters={filters} onChange={setFilters} />
          <p className="hint" style={{ marginTop: 12 }}>
            {results.length} therapist{results.length === 1 ? "" : "s"} available
            {filters.area || filters.service || filters.gender !== "Any" ? " matching your search" : " in Accra"}.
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
              <p>Try a different area, service or gender filter.</p>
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

        <section className="section" aria-label="How it works">
          <h2>How it works</h2>
          <p className="section-intro">Three simple steps — no account needed to browse.</p>
          <div className="steps">
            <div className="step-card">
              <div className="step-num">1</div>
              <h3>Search</h3>
              <p>Choose your area, service and preferred therapist gender. Every profile shows services, prices in GHS and availability.</p>
            </div>
            <div className="step-card">
              <div className="step-num">2</div>
              <h3>Request contact</h3>
              <p>Send a private contact request. Your phone number is never shown — the therapist replies through the platform.</p>
            </div>
            <div className="step-card">
              <div className="step-num">3</div>
              <h3>Relax</h3>
              <p>Agree a time and place directly with your therapist. Payment is arranged between you and the therapist, not on the platform.</p>
            </div>
          </div>
        </section>

        <section className="section" aria-label="Trust and safety">
          <h2>Trust &amp; Safety</h2>
          <p className="section-intro">Your privacy and safety come first on every screen.</p>
          <div className="trust-grid">
            <div className="trust-card">
              <h3>Verified ID</h3>
              <p>Verified therapists have had their identity and credentials checked by our team. Look for the Verified badge on each profile.</p>
            </div>
            <div className="trust-card">
              <h3>Private contact</h3>
              <p>Your phone number is never shown to a therapist. They reply through the platform and only share their number if they choose to.</p>
            </div>
            <div className="trust-card">
              <h3>Reviews</h3>
              <p>Reviews appear only after verified bookings, so you can trust what you read. No invented reviews, ever.</p>
            </div>
          </div>
          <p style={{ marginTop: 20 }}>
            <Link className="btn btn-outline" href="/safety">Read our Safety &amp; Terms →</Link>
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
