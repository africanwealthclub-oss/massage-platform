"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PROVIDERS, SERVICES, IMAGES } from "@/lib/data";
import { ProviderCard } from "@/components/ProviderCard";
import { FilterControls, applyFilters, EMPTY_FILTERS, type Filters } from "@/components/Filters";
import { BLOCKED_KEY } from "@/components/ReportBlock";

function ProvidersInner() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") ?? "";

  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [blocked, setBlocked] = useState<string[]>([]);

  useEffect(() => {
    if (preselectedService && SERVICES.includes(preselectedService)) {
      setFilters((f) => ({ ...f, service: preselectedService }));
    }
    try {
      const raw = localStorage.getItem(BLOCKED_KEY);
      if (raw) setBlocked(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, [preselectedService]);

  const visible = applyFilters(PROVIDERS, filters).filter((p) => !blocked.includes(p.id));
  const hiddenCount = applyFilters(PROVIDERS, filters).length - visible.length;

  return (
    <div className="container">
      <div className="page-head">
        <h1>Providers in Accra</h1>
        <p>
          Browse verified massage therapists by area, service, arrangement and gender.
          All profiles below are samples for this demo.
        </p>
      </div>

      <img
        className="img-banner"
        style={{ marginTop: 24 }}
        src={IMAGES.poolTerrace.src}
        alt={IMAGES.poolTerrace.alt}
      />

      <div className="search-card" style={{ marginTop: 24 }} role="search" aria-label="Filter providers">
        <FilterControls filters={filters} onChange={setFilters} />
        <p className="hint" style={{ marginTop: 12 }}>
          Showing {visible.length} of {PROVIDERS.length} sample therapists
          {hiddenCount > 0 ? ` (${hiddenCount} blocked by you — hidden)` : ""}.
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="empty-state" style={{ marginTop: 20 }}>
          <p><strong>No providers match your filters.</strong></p>
          <p>Try a different area, service, arrangement or gender.</p>
        </div>
      ) : (
        <div className="cards-grid">
          {visible.map((p) => (
            <ProviderCard key={p.id} provider={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProvidersPage() {
  return (
    <Suspense fallback={<div className="container"><p style={{ marginTop: 40 }}>Loading providers…</p></div>}>
      <ProvidersInner />
    </Suspense>
  );
}
