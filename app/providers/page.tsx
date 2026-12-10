"use client";

import { useState } from "react";
import { PROVIDERS } from "@/lib/data";
import { ProviderCard } from "@/components/ProviderCard";
import { FilterControls, applyFilters, type Filters } from "@/components/Filters";

export default function ProvidersPage() {
  const [filters, setFilters] = useState<Filters>({ area: "", service: "", gender: "Any" });
  const results = applyFilters(PROVIDERS, filters);

  return (
    <div className="container">
      <div className="page-head">
        <h1>Providers in Accra</h1>
        <p>
          Browse verified massage therapists by area, service and gender.
          All profiles below are samples for this demo.
        </p>
      </div>

      <div className="search-card" style={{ marginTop: 24 }} role="search" aria-label="Filter providers">
        <FilterControls filters={filters} onChange={setFilters} />
        <p className="hint" style={{ marginTop: 12 }}>
          Showing {results.length} of {PROVIDERS.length} sample therapists.
        </p>
      </div>

      {results.length === 0 ? (
        <div className="empty-state" style={{ marginTop: 20 }}>
          <p><strong>No providers match your filters.</strong></p>
          <p>Try a different area, service or gender.</p>
        </div>
      ) : (
        <div className="cards-grid">
          {results.map((p) => (
            <ProviderCard key={p.id} provider={p} />
          ))}
        </div>
      )}
    </div>
  );
}
