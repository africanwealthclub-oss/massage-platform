"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PROVIDERS } from "@/lib/data";
import { ProviderCard, SAVED_KEY } from "@/components/ProviderCard";
import { BLOCKED_KEY } from "@/components/ReportBlock";

export default function SavedPage() {
  const [savedIds, setSavedIds] = useState<string[] | null>(null);
  const [blocked, setBlocked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      setSavedIds(raw ? (JSON.parse(raw) as string[]) : []);
      const b = localStorage.getItem(BLOCKED_KEY);
      if (b) setBlocked(JSON.parse(b) as string[]);
    } catch {
      setSavedIds([]);
    }
  }, []);

  const saved = (savedIds ?? [])
    .map((id) => PROVIDERS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .filter((p) => !blocked.includes(p.id));

  return (
    <div className="container">
      <div className="page-head">
        <h1>Saved</h1>
        <p>
          Therapists you saved while browsing. Tap a card to open their profile.
          Saved providers stay in this browser only — this is a demo.
        </p>
      </div>

      {savedIds === null ? (
        <p style={{ marginTop: 24 }}>Loading your saved providers…</p>
      ) : saved.length === 0 ? (
        <div className="empty-state" style={{ marginTop: 24 }}>
          <p><strong>No saved providers yet.</strong></p>
          <p>Tap “Save” on any provider card to keep them here.</p>
          <p style={{ marginTop: 12 }}>
            <Link className="btn" href="/providers">Find a therapist →</Link>
          </p>
        </div>
      ) : (
        <>
          <p className="hint" style={{ marginTop: 24 }}>
            {saved.length} saved therapist{saved.length === 1 ? "" : "s"}
          </p>
          <div className="cards-grid">
            {saved.map((p) => (
              <ProviderCard key={p.id} provider={p} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
