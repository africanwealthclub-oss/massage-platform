"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PROVIDERS, SERVICES, getProvider } from "@/lib/data";

const STORAGE_KEY = "asomdwoe-requests";

interface SavedRequest {
  providerId: string;
  providerName: string;
  service: string;
  preferredTime: string;
  message: string;
  createdAt: string;
}

function RequestForm() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("provider") ?? "";

  const [providerId, setProviderId] = useState(preselected);
  const [service, setService] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState<SavedRequest | null>(null);

  useEffect(() => {
    setProviderId(preselected);
  }, [preselected]);

  const provider = providerId ? getProvider(providerId) : undefined;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const req: SavedRequest = {
      providerId,
      providerName: provider?.firstName ?? providerId,
      service,
      preferredTime,
      message,
      createdAt: new Date().toISOString(),
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const existing: SavedRequest[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([req, ...existing]));
    } catch {
      // demo storage failure is non-fatal
    }
    setSubmitted(req);
  };

  if (submitted) {
    return (
      <div className="success-box">
        <h2>Request sent (demo)</h2>
        <p>
          Your private contact request has been sent to <strong>{submitted.providerName}</strong> for{" "}
          <strong>{submitted.service}</strong> ({submitted.preferredTime}).
        </p>
        <p style={{ marginTop: 10 }}>
          {submitted.providerName} will reply through the platform. Your phone number was
          never shown, and {submitted.providerName} will only share their number if they
          choose to.
        </p>
        <p style={{ marginTop: 10 }}>
          This request is saved in your browser only (demo). You can see it on your{" "}
          <Link href="/account">account page</Link>.
        </p>
        <p style={{ marginTop: 16 }}>
          <button
            className="btn btn-outline"
            onClick={() => {
              setSubmitted(null);
              setMessage("");
              setPreferredTime("");
            }}
          >
            Send another request
          </button>
        </p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={submit}>
      <h2>Your request <span className="demo-badge">Demo</span></h2>
      <div className="form-grid" style={{ marginTop: 16 }}>
        <div className="field">
          <label htmlFor="req-provider">Therapist</label>
          <select
            id="req-provider"
            value={providerId}
            onChange={(e) => setProviderId(e.target.value)}
            required
          >
            <option value="">Choose a therapist</option>
            {PROVIDERS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.firstName} — {p.area}{p.verified ? " (Verified)" : ""}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="req-service">Service</label>
          <select
            id="req-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
          >
            <option value="">Choose a service</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="req-time">Preferred time</label>
          <input
            id="req-time"
            type="text"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            placeholder="e.g. Saturday afternoon, or 10:00 tomorrow"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="req-message">Short message (optional)</label>
          <textarea
            id="req-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell the therapist briefly what you need — for example, lower back pain, or a relaxing session after work."
          />
        </div>
      </div>
      <button className="btn btn-block" type="submit" style={{ marginTop: 20 }} disabled={!providerId || !service || !preferredTime}>
        Send private request
      </button>
      <p className="hint" style={{ marginTop: 10 }}>
        Demo only — this request is stored in your browser, not sent to anyone.
      </p>
    </form>
  );
}

export default function RequestPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>Request contact — privately</h1>
        <p>
          Send a private message to a therapist. No phone numbers are exchanged on this
          platform unless the therapist chooses to share theirs.
        </p>
      </div>

      <div className="sample-notice">
        <strong>Your privacy:</strong> personal phone numbers are NEVER shown. The provider
        replies through the platform and only shares their number if they choose to.
        Payment is arranged directly between you and the provider, not on the platform.
      </div>

      <Suspense fallback={<div className="form-card"><p>Loading request form…</p></div>}>
        <RequestForm />
      </Suspense>
    </div>
  );
}
