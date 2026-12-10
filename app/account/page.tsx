"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PROVIDERS, CUSTOMER_KEY, type CustomerAccount } from "@/lib/data";
import { BLOCKED_KEY } from "@/components/ReportBlock";

const REQUESTS_KEY = "asomdwoe-requests";
const SAVED_KEY = "asomdwoe-saved";
const PREFS_KEY = "asomdwoe-prefs";

interface SavedRequest {
  providerId: string;
  providerName: string;
  service: string;
  preferredTime: string;
  message: string;
  createdAt: string;
}

interface Prefs {
  requestReplies: boolean;
  newProviders: boolean;
  reminders: boolean;
}

const DEFAULT_PREFS: Prefs = { requestReplies: true, newProviders: false, reminders: true };

export default function AccountPage() {
  const [requests, setRequests] = useState<SavedRequest[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [account, setAccount] = useState<CustomerAccount | null>(null);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const r = localStorage.getItem(REQUESTS_KEY);
      if (r) setRequests(JSON.parse(r));
      const s = localStorage.getItem(SAVED_KEY);
      if (s) setSaved(JSON.parse(s));
      const p = localStorage.getItem(PREFS_KEY);
      if (p) setPrefs({ ...DEFAULT_PREFS, ...JSON.parse(p) });
      const a = localStorage.getItem(CUSTOMER_KEY);
      if (a) setAccount(JSON.parse(a));
      const b = localStorage.getItem(BLOCKED_KEY);
      if (b) setBlocked(JSON.parse(b));
    } catch {
      // ignore corrupt demo state
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  }, [prefs, loaded]);

  const toggleSaved = (id: string) => {
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      return next;
    });
  };

  const togglePref = (key: keyof Prefs) =>
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));

  const savedProviders = PROVIDERS.filter((p) => saved.includes(p.id));

  return (
    <div className="container">
      <div className="page-head">
        <h1>Your account</h1>
        <p>Your profile, saved therapists, past requests and notification preferences.</p>
      </div>

      <div className="sample-notice">
        <strong>Demo account:</strong> the profile and past requests below are samples.
        Anything you save or change is stored in your browser only.
      </div>

      <div className="detail-grid">
        <div>
          <section className="panel" aria-label="Profile">
            <h2>Profile</h2>
            {account ? (
              <>
                <div className="list-row">
                  <span><strong>Name</strong><br /><span className="provider-meta">{account.firstName} (your account)</span></span>
                </div>
                <div className="list-row">
                  <span><strong>Area</strong><br /><span className="provider-meta">{account.area}, Accra</span></span>
                </div>
                <div className="list-row">
                  <span><strong>Phone</strong><br /><span className="provider-meta">Hidden — never shown to providers</span></span>
                </div>
                <p className="hint" style={{ marginTop: 10 }}>
                  Account created {new Date(account.createdAt).toLocaleDateString("en-GB")} (demo, stored in this browser only).
                </p>
              </>
            ) : (
              <>
                <p>
                  You do not have an account yet. Create a free customer account to send
                  contact requests, message therapists privately and save providers.
                </p>
                <p style={{ marginTop: 12 }}>
                  <Link className="btn" href="/signup">Create your free account →</Link>
                </p>
                <div className="list-row" style={{ marginTop: 12 }}>
                  <span><strong>Name</strong><br /><span className="provider-meta">Demo Customer (sample)</span></span>
                </div>
                <div className="list-row">
                  <span><strong>Area</strong><br /><span className="provider-meta">Osu, Accra (sample)</span></span>
                </div>
                <div className="list-row">
                  <span><strong>Phone</strong><br /><span className="provider-meta">Hidden — never shown to providers</span></span>
                </div>
              </>
            )}
            <p style={{ marginTop: 12 }}>
              <Link className="btn btn-outline btn-small" href="/messages">Open your messages →</Link>
            </p>
          </section>

          <section className="panel" style={{ marginTop: 16 }} aria-label="Blocked providers">
            <h2>Blocked providers</h2>
            {blocked.length === 0 ? (
              <p className="provider-meta">
                No blocked providers. Use the Block button on any profile to hide them from
                your lists and stop them messaging you.
              </p>
            ) : (
              blocked.map((id) => {
                const p = PROVIDERS.find((x) => x.id === id);
                if (!p) return null;
                return (
                  <div className="list-row" key={id}>
                    <span><strong>{p.firstName}</strong><br /><span className="provider-meta">{p.area}</span></span>
                    <button
                      className="btn btn-outline btn-small"
                      onClick={() => {
                        const next = blocked.filter((x) => x !== id);
                        setBlocked(next);
                        try {
                          localStorage.setItem(BLOCKED_KEY, JSON.stringify(next));
                        } catch {
                          // ignore
                        }
                      }}
                    >
                      Unblock
                    </button>
                  </div>
                );
              })
            )}
          </section>

          <section className="panel" style={{ marginTop: 16 }} aria-label="Past requests">
            <h2>Past requests</h2>
            {requests.length === 0 ? (
              <div className="empty-state">
                <p><strong>No requests yet.</strong></p>
                <p>Requests you send from the <Link href="/request">request page</Link> will appear here.</p>
                <p className="hint" style={{ marginTop: 8 }}>
                  Sample: in the live platform, a past request might read “Swedish massage with
                  Ama, Osu — completed”.
                </p>
              </div>
            ) : (
              requests.map((r, i) => (
                <div className="list-row" key={`${r.createdAt}-${i}`}>
                  <span>
                    <strong>{r.service} with {r.providerName}</strong>
                    <br />
                    <span className="provider-meta">{r.preferredTime} · {new Date(r.createdAt).toLocaleDateString("en-GB")}</span>
                  </span>
                  <span className="badge badge-pending">Sent</span>
                </div>
              ))
            )}
          </section>
        </div>

        <div>
          <section className="panel" aria-label="Saved providers">
            <h2>Saved providers</h2>
            {savedProviders.length === 0 ? (
              <p className="provider-meta">
                No saved providers yet. Tap “Save” on any provider below to keep them here.
              </p>
            ) : (
              savedProviders.map((p) => (
                <div className="list-row" key={p.id}>
                  <span>
                    <strong>{p.firstName}</strong>
                    <br />
                    <span className="provider-meta">{p.area} · {p.services.map((s) => s.service).join(", ")}</span>
                  </span>
                  <Link className="btn btn-outline btn-small" href={`/providers/${p.id}`}>View</Link>
                </div>
              ))
            )}
            <h3 style={{ marginTop: 20 }}>Browse &amp; save</h3>
            {PROVIDERS.map((p) => (
              <div className="list-row" key={p.id}>
                <span>{p.firstName} — {p.area}</span>
                <button
                  className={`btn btn-small${saved.includes(p.id) ? "" : " btn-outline"}`}
                  onClick={() => toggleSaved(p.id)}
                  aria-pressed={saved.includes(p.id)}
                >
                  {saved.includes(p.id) ? "Saved ✓" : "Save"}
                </button>
              </div>
            ))}
          </section>

          <section className="panel" style={{ marginTop: 16 }} aria-label="Notification preferences">
            <h2>Notifications</h2>
            <div className="toggle-row">
              <span><strong>Replies to my requests</strong><br /><span className="provider-meta">When a therapist replies</span></span>
              <button className={`toggle${prefs.requestReplies ? " on" : ""}`} role="switch" aria-checked={prefs.requestReplies} aria-label="Replies to my requests" onClick={() => togglePref("requestReplies")} />
            </div>
            <div className="toggle-row">
              <span><strong>New verified providers</strong><br /><span className="provider-meta">New therapists in your area</span></span>
              <button className={`toggle${prefs.newProviders ? " on" : ""}`} role="switch" aria-checked={prefs.newProviders} aria-label="New verified providers" onClick={() => togglePref("newProviders")} />
            </div>
            <div className="toggle-row">
              <span><strong>Booking reminders</strong><br /><span className="provider-meta">Reminders before a session</span></span>
              <button className={`toggle${prefs.reminders ? " on" : ""}`} role="switch" aria-checked={prefs.reminders} aria-label="Booking reminders" onClick={() => togglePref("reminders")} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
