"use client";

import { AREAS, SERVICES } from "@/lib/data";

export interface Filters {
  area: string;
  service: string;
  gender: string;
}

export function FilterControls({
  filters,
  onChange,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
}) {
  return (
    <div className="search-grid">
      <div className="field">
        <label htmlFor="filter-area">Location</label>
        <select
          id="filter-area"
          value={filters.area}
          onChange={(e) => onChange({ ...filters, area: e.target.value })}
        >
          <option value="">All areas in Accra</option>
          {AREAS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="filter-service">Service</label>
        <select
          id="filter-service"
          value={filters.service}
          onChange={(e) => onChange({ ...filters, service: e.target.value })}
        >
          <option value="">All services</option>
          {SERVICES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label id="gender-label">Therapist gender</label>
        <div className="radio-row" role="group" aria-labelledby="gender-label">
          {(["Any", "Female", "Male"] as const).map((g) => (
            <button
              key={g}
              type="button"
              className={`radio-pill${filters.gender === g ? " active" : ""}`}
              aria-pressed={filters.gender === g}
              onClick={() => onChange({ ...filters, gender: g })}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function applyFilters(
  providers: import("@/lib/data").Provider[],
  filters: Filters
) {
  return providers.filter((p) => {
    if (filters.area && p.area !== filters.area) return false;
    if (filters.service && !p.services.some((s) => s.service === filters.service)) return false;
    if (filters.gender !== "Any" && p.gender !== filters.gender) return false;
    return true;
  });
}
