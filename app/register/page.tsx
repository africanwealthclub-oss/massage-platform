"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AREAS, SERVICES } from "@/lib/data";

const STORAGE_KEY = "asomdwoe-register-demo";

interface RegState {
  step: number;
  firstName: string;
  gender: string;
  phone: string;
  area: string;
  services: string[];
  prices: Record<string, number>;
  availability: string;
  description: string;
  phoneVerified: boolean;
  idSubmitted: boolean;
  subscriptionPaid: boolean;
  profileCreated: boolean;
}

const DEFAULT_STATE: RegState = {
  step: 1,
  firstName: "",
  gender: "",
  phone: "",
  area: "",
  services: [],
  prices: {},
  availability: "",
  description: "",
  phoneVerified: false,
  idSubmitted: false,
  subscriptionPaid: false,
  profileCreated: false,
};

const STEP_LABELS = [
  "Your details",
  "Phone verification",
  "ID verification",
  "Subscription — $10/month",
  "Create your profile",
];

export default function RegisterPage() {
  const [state, setState] = useState<RegState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);
  const [cardName, setCardName] = useState("");
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...DEFAULT_STATE, ...JSON.parse(raw) });
    } catch {
      // ignore corrupt demo state
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, loaded]);

  const toggleService = (s: string) =>
    setState((prev) => ({
      ...prev,
      services: prev.services.includes(s)
        ? prev.services.filter((x) => x !== s)
        : [...prev.services, s],
    }));

  const setPrice = (service: string, value: string) => {
    const n = parseInt(value, 10);
    setState((prev) => ({
      ...prev,
      prices: { ...prev.prices, [service]: Number.isNaN(n) ? 0 : n },
    }));
  };

  const payDemo = () => {
    setPaying(true);
    window.setTimeout(() => {
      setPaying(false);
      setState((prev) => ({ ...prev, subscriptionPaid: true, step: 5 }));
    }, 900);
  };

  const reset = () => {
    setState(DEFAULT_STATE);
    setCardName("");
  };

  const profileComplete =
    state.services.length > 0 &&
    state.services.every((s) => (state.prices[s] ?? 0) > 0) &&
    state.availability.trim().length > 0 &&
    state.description.trim().length > 0;

  return (
    <div className="container">
      <div className="page-head">
        <h1>Register as a provider</h1>
        <p>
          Register → verify your identity → pay $10/month → create your profile → get
          listed. This is a demo flow — no real verification or payment happens here.
        </p>
      </div>

      <div className="sample-notice">
        <strong>Demo flow:</strong> each step shows a demo status badge. Nothing you enter
        here is sent anywhere — it is stored only in your browser.
      </div>

      <div className="panel">
        <h2>Verified profile — $10/month</h2>
        <p>
          A verified profile costs <strong>$10/month</strong>. It includes your public
          profile, the Verified badge once your ID is approved, and contact requests from
          customers. Customers use the platform for free, and massage payments are arranged
          directly between you and the customer — never on the platform.
        </p>
        <p className="hint">
          In this demo no payment is taken. The $10/month subscription is shown in the
          admin demo under Subscriptions.
        </p>
      </div>

      <div className="stepper" role="list" aria-label="Registration steps">
        {STEP_LABELS.map((label, i) => {
          const n = i + 1;
          return (
            <div
              key={label}
              role="listitem"
              className={`stepper-step${state.step === n ? " active" : ""}${state.step > n ? " done" : ""}`}
            >
              Step {n} — {label}
            </div>
          );
        })}
      </div>

      <div className="form-card">
        {state.step === 1 && (
          <>
            <h2>Step 1 — Your details <span className="demo-badge">Demo</span></h2>
            <div className="form-grid two-col" style={{ marginTop: 16 }}>
              <div className="field">
                <label htmlFor="reg-name">First name</label>
                <input
                  id="reg-name"
                  value={state.firstName}
                  onChange={(e) => setState({ ...state, firstName: e.target.value })}
                  placeholder="e.g. Ama"
                />
                <p className="hint">Only your first name is shown publicly.</p>
              </div>
              <div className="field">
                <label htmlFor="reg-gender">Gender</label>
                <select
                  id="reg-gender"
                  value={state.gender}
                  onChange={(e) => setState({ ...state, gender: e.target.value })}
                >
                  <option value="">Choose</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
                <p className="hint">Customers can filter by therapist gender.</p>
              </div>
              <div className="field">
                <label htmlFor="reg-area">Your area</label>
                <select
                  id="reg-area"
                  value={state.area}
                  onChange={(e) => setState({ ...state, area: e.target.value })}
                >
                  <option value="">Choose an area</option>
                  {AREAS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
                <p className="hint">Only your area is shown — never your home address.</p>
              </div>
            </div>
            <div className="field" style={{ marginTop: 14 }}>
              <label id="services-label">Services you offer</label>
              <div className="tag-list" role="group" aria-labelledby="services-label">
                {SERVICES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`radio-pill${state.services.includes(s) ? " active" : ""}`}
                    aria-pressed={state.services.includes(s)}
                    onClick={() => toggleService(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <button
              className="btn"
              style={{ marginTop: 20 }}
              disabled={!state.firstName.trim() || !state.area || !state.gender || state.services.length === 0}
              onClick={() => setState({ ...state, step: 2 })}
            >
              Continue to phone verification →
            </button>
          </>
        )}

        {state.step === 2 && (
          <>
            <h2>Step 2 — Phone verification <span className="demo-badge">Demo</span></h2>
            <p style={{ marginTop: 8 }}>
              We verify your phone number so customers and our team can reach you.
              Your number is never shown publicly.
            </p>
            <div className="form-grid" style={{ marginTop: 16 }}>
              <div className="field">
                <label htmlFor="reg-phone">Phone number</label>
                <input
                  id="reg-phone"
                  type="tel"
                  value={state.phone}
                  onChange={(e) => setState({ ...state, phone: e.target.value })}
                  placeholder="+233 24 000 0000"
                />
              </div>
            </div>
            {state.phoneVerified ? (
              <div className="status-line" style={{ marginTop: 12 }}>
                <span className="check">✓</span>
                <span>Phone verified (demo)</span>
              </div>
            ) : (
              <button
                className="btn"
                style={{ marginTop: 16 }}
                disabled={state.phone.trim().length < 9}
                onClick={() => setState({ ...state, phoneVerified: true })}
              >
                Send verification code (demo)
              </button>
            )}
            {state.phoneVerified && (
              <button
                className="btn"
                style={{ marginTop: 16 }}
                onClick={() => setState({ ...state, step: 3 })}
              >
                Continue to ID verification →
              </button>
            )}
            <p style={{ marginTop: 16 }}>
              <button
                type="button"
                className="btn btn-outline btn-small"
                onClick={() => setState({ ...state, step: 1 })}
              >
                ← Back
              </button>
            </p>
          </>
        )}

        {state.step === 3 && (
          <>
            <h2>Step 3 — ID verification <span className="demo-badge">Demo</span></h2>
            <p style={{ marginTop: 8 }}>
              Upload a photo of your Ghana Card, passport or driving licence, plus any
              massage training certificate you hold. Our team reviews every application
              before the Verified badge is shown.
            </p>
            <div className="form-grid" style={{ marginTop: 16 }}>
              <div className="field">
                <label htmlFor="reg-id">ID document (demo — no file is uploaded)</label>
                <input id="reg-id" type="file" disabled />
                <p className="hint">File upload is disabled in this demo.</p>
              </div>
            </div>
            {state.idSubmitted ? (
              <div style={{ marginTop: 12 }}>
                <div className="status-line">
                  <span className="check">✓</span>
                  <span>Phone verified (demo)</span>
                </div>
                <div className="status-line">
                  <span className="pending-dot">●</span>
                  <span>ID pending review (demo)</span>
                </div>
                <p className="hint" style={{ marginTop: 10 }}>
                  Your ID is marked as pending review. In the live platform our team would
                  review it within 1–2 working days.
                </p>
                <button
                  className="btn"
                  style={{ marginTop: 16 }}
                  onClick={() => setState({ ...state, step: 4 })}
                >
                  Continue to subscription →
                </button>
              </div>
            ) : (
              <button
                className="btn"
                style={{ marginTop: 16 }}
                onClick={() => setState({ ...state, idSubmitted: true })}
              >
                Submit ID for review (demo)
              </button>
            )}
            <p style={{ marginTop: 16 }}>
              <button
                type="button"
                className="btn btn-outline btn-small"
                onClick={() => setState({ ...state, step: 2 })}
              >
                ← Back
              </button>
            </p>
          </>
        )}

        {state.step === 4 && (
          <>
            <h2>Step 4 — Subscription: $10/month <span className="demo-badge">Demo payment</span></h2>
            <p style={{ marginTop: 8 }}>
              Your verified profile costs <strong>$10/month</strong>. This demo payment flow
              is clearly marked as a demo — <strong>no real money is taken</strong> and no
              card details are sent anywhere.
            </p>
            {state.subscriptionPaid ? (
              <div className="success-box" style={{ marginTop: 16 }}>
                <h2>Subscription active (demo)</h2>
                <p>$10/month — demo payment recorded in this browser only.</p>
                <p style={{ marginTop: 10 }}>
                  <button className="btn" onClick={() => setState({ ...state, step: 5 })}>
                    Create your profile →
                  </button>
                </p>
              </div>
            ) : (
              <>
                <div className="form-grid" style={{ marginTop: 16 }}>
                  <div className="field">
                    <label htmlFor="pay-name">Name on card (demo — do not use a real card)</label>
                    <input
                      id="pay-name"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Demo Name"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="pay-card">Card number (demo)</label>
                    <input id="pay-card" inputMode="numeric" placeholder="4242 4242 4242 4242" disabled />
                    <p className="hint">Card fields are disabled in this demo.</p>
                  </div>
                </div>
                <div className="panel" style={{ marginTop: 16 }}>
                  <div className="service-row"><span>Verified profile — monthly</span><span className="price">$10.00</span></div>
                  <div className="service-row"><span>Setup fee</span><span className="price">$0.00</span></div>
                  <div className="service-row"><span><strong>Total due today (demo)</strong></span><span className="price"><strong>$10.00</strong></span></div>
                </div>
                <button className="btn" style={{ marginTop: 16 }} disabled={paying} onClick={payDemo}>
                  {paying ? "Processing demo payment…" : "Pay $10 (demo — no real money)"}
                </button>
                <p className="hint" style={{ marginTop: 10 }}>
                  In the live platform this would be a real card payment through Mobile Money
                  or card. Cancel anytime — your profile stays live until the end of the paid month.
                </p>
              </>
            )}
            <p style={{ marginTop: 16 }}>
              <button
                type="button"
                className="btn btn-outline btn-small"
                onClick={() => setState({ ...state, step: 3 })}
              >
                ← Back
              </button>
            </p>
          </>
        )}

        {state.step === 5 && (
          <>
            <h2>Step 5 — Create your profile <span className="demo-badge">Demo</span></h2>
            <p style={{ marginTop: 8 }}>
              This is what customers will see. Your photo is an initials monogram — never
              a real photo unless you choose to add one later. Set a price in GHS for each
              service you offer.
            </p>
            <div style={{ marginTop: 16 }}>
              <h3>Your services &amp; prices (GHS per session)</h3>
              {state.services.map((s) => (
                <div className="service-row" key={s}>
                  <span>{s} massage</span>
                  <span>
                    <label htmlFor={`price-${s}`} className="hint">GH₵ </label>
                    <input
                      id={`price-${s}`}
                      type="number"
                      min={0}
                      style={{ width: 100, padding: "8px 10px", border: "1px solid var(--line)", borderRadius: 8 }}
                      value={state.prices[s] ?? ""}
                      onChange={(e) => setPrice(s, e.target.value)}
                      placeholder="e.g. 200"
                    />
                  </span>
                </div>
              ))}
            </div>
            <div className="form-grid" style={{ marginTop: 16 }}>
              <div className="field">
                <label htmlFor="reg-avail">Availability</label>
                <input
                  id="reg-avail"
                  value={state.availability}
                  onChange={(e) => setState({ ...state, availability: e.target.value })}
                  placeholder="e.g. Weekdays, 09:00 - 18:00"
                />
              </div>
              <div className="field">
                <label htmlFor="reg-desc">About you (shown on your profile)</label>
                <textarea
                  id="reg-desc"
                  rows={4}
                  value={state.description}
                  onChange={(e) => setState({ ...state, description: e.target.value })}
                  placeholder="A short description of your experience and approach."
                />
              </div>
              <div className="field">
                <label>Profile photo (demo)</label>
                <p className="hint">
                  Your profile shows an initials monogram. Photo upload is disabled in this
                  demo — real photos of providers are never required.
                </p>
              </div>
            </div>
            {state.profileCreated ? (
              <div className="success-box" style={{ marginTop: 16 }}>
                <h2>Your profile is ready (demo)</h2>
                <p>
                  Thank you{state.firstName ? `, ${state.firstName}` : ""}. Your demo profile
                  is saved in this browser only. In the live platform it would go live once
                  your ID is approved, and customers could find you by area, service and
                  arrangement.
                </p>
                <p style={{ marginTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <Link className="btn btn-outline" href="/providers">Browse sample providers →</Link>
                  <Link className="btn btn-outline" href="/admin">See it in the admin demo →</Link>
                </p>
                <p style={{ marginTop: 10 }}>
                  <button className="btn btn-outline btn-small" onClick={reset}>
                    Start a new demo application
                  </button>
                </p>
              </div>
            ) : (
              <button
                className="btn"
                style={{ marginTop: 16 }}
                disabled={!profileComplete}
                onClick={() => setState({ ...state, profileCreated: true })}
              >
                Create my profile (demo)
              </button>
            )}
            <p style={{ marginTop: 16 }}>
              <button
                type="button"
                className="btn btn-outline btn-small"
                onClick={() => setState({ ...state, step: 4 })}
              >
                ← Back
              </button>
            </p>
          </>
        )}
      </div>

      <div className="panel" style={{ marginTop: 16 }}>
        <h3>Your demo application status</h3>
        <div className="status-line">
          <span className={state.firstName ? "check" : "pending-dot"}>{state.firstName ? "✓" : "●"}</span>
          <span>Details {state.firstName ? "completed" : "not started"}</span>
        </div>
        <div className="status-line">
          <span className={state.phoneVerified ? "check" : "pending-dot"}>{state.phoneVerified ? "✓" : "●"}</span>
          <span>{state.phoneVerified ? "Phone verified (demo)" : "Phone not verified"}</span>
        </div>
        <div className="status-line">
          <span className="pending-dot">●</span>
          <span>{state.idSubmitted ? "ID pending review (demo)" : "ID not submitted"}</span>
        </div>
        <div className="status-line">
          <span className={state.subscriptionPaid ? "check" : "pending-dot"}>{state.subscriptionPaid ? "✓" : "●"}</span>
          <span>{state.subscriptionPaid ? "Subscription active — $10/month (demo)" : "Subscription not paid"}</span>
        </div>
        <div className="status-line">
          <span className={state.profileCreated ? "check" : "pending-dot"}>{state.profileCreated ? "✓" : "●"}</span>
          <span>{state.profileCreated ? "Profile created (demo)" : "Profile not created"}</span>
        </div>
      </div>
    </div>
  );
}
