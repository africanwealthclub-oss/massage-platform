"use client";

import { AREAS, SERVICES, ARRANGEMENTS, getArrangement } from "@/lib/data";

export interface Filters {
  area: string;
  service: string;
  gender: string;
  arrangement: string;
  verifiedOnly: boolean;
}

export const EMPTY_FILTERS: Filters = { area: "", service: "", gender: "Any", arrangement: "", verifiedOnly: false };

export function FilterControls({
  filters,
  onChange,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
}) {
  const arrangement = getArrangement(filters.arrangement);
  return (
    <div>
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
          <label htmlFor="filter-arrangement">Arrangement</label>
          <select
            id="filter-arrangement"
            value={filters.arrangement}
            onChange={(e) => onChange({ ...filters, arrangement: e.target.value })}
          >
            <option value="">Any arrangement</option>
            {ARRANGEMENTS.map((a) => (
              <option key={a.id} value={a.id}>{a.label}</option>
            ))}
          </select>
          <p className="hint">
            An arrangement is who the session is for — pick one and we only show
            providers who fit.
          </p>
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
          {arrangement && arrangement.gender !== "Any" && (
            <p className="hint">
              Arrangement “{arrangement.label}” shows {arrangement.gender === "Female" ? "female" : "male"} therapists.
            </p>
          )}
        </div>
        <div className="field">
          <label id="verified-label">Verification</label>
          <div className="radio-row" role="group" aria-labelledby="verified-label">
            <button
              type="button"
              className={`radio-pill${filters.verifiedOnly ? " active" : ""}`}
              aria-pressed={filters.verifiedOnly}
              onClick={() => onChange({ ...filters, verifiedOnly: !filters.verifiedOnly })}
            >
              ✓ Verified only
            </button>
          </div>
        </div>
      </div>
      {arrangement?.group && (
        <p className="group-note" role="note">
          <strong>Group booking:</strong> “{arrangement.label}” needs two therapists.
          Send a contact request to each one and agree a shared time — your phone
          number is never shown.
        </p>
      )}
    </div>
  );
}

export function applyFilters(
  providers: import("@/lib/data").Provider[],
  filters: Filters
) {
  const arrangement = getArrangement(filters.arrangement ?? "");
  // An arrangement with a set gender overrides the gender pills.
  const gender =
    arrangement && arrangement.gender !== "Any" ? arrangement.gender : filters.gender;
  return providers.filter((p) => {
    if (filters.area && p.area !== filters.area) return false;
    if (filters.service && !p.services.some((s) => s.service === filters.service)) return false;
    if (gender !== "Any" && p.gender !== gender) return false;
    if (filters.verifiedOnly && !p.verified) return false;
    return true;
  });
}
