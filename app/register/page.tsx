"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AREAS, SERVICES } from "@/lib/data";

const STORAGE_KEY = "asomdwoe-register-demo";

interface RegState {
  step: number;
  firstName: string;
  phone: string;
  area: string;
  services: string[];
  phoneVerified: boolean;
  idSubmitted: boolean;
}

const DEFAULT_STATE: RegState = {
  step: 1,
  firstName: "",
  phone: "",
  area: "",
  services: [],
  phoneVerified: false,
  idSubmitted: false,
};

export default function RegisterPage() {
  const [state, setState] = useState<RegState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);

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

  const stepLabel = (n: number) =>
    n === 1 ? "Your details" : n === 2 ? "Phone verification" : "ID verification";

  return (
    <div className="container">
      <div className="page-head">
        <h1>Register as a provider</h1>
        <p>
          Join Asomdwoe and get found by customers across Accra. This is a demo flow —
          no real verification happens here.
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
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            role="listitem"
            className={`stepper-step${state.step === n ? " active" : ""}${state.step > n ? " done" : ""}`}
          >
            Step {n} — {stepLabel(n)}
          </div>
        ))}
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
              disabled={!state.firstName.trim() || !state.area || state.services.length === 0}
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
                <div className="success-box">
                  <h2>Application submitted (demo)</h2>
                  <p>
                    Thank you{state.firstName ? `, ${state.firstName}` : ""}. Your demo
                    application is recorded in this browser only. In the live platform, our
                    team would review your ID within 1–2 working days and your Verified badge
                    would appear once approved.
                  </p>
                  <p style={{ marginTop: 10 }}>
                    <Link className="btn btn-outline" href="/admin">
                      See it in the admin demo →
                    </Link>
                  </p>
                </div>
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
          <span className={state.idSubmitted ? "pending-dot" : "pending-dot"}>●</span>
          <span>{state.idSubmitted ? "ID pending review (demo)" : "ID not submitted"}</span>
        </div>
      </div>
    </div>
  );
}
