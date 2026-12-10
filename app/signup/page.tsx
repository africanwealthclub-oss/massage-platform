"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AREAS, CUSTOMER_KEY, type CustomerAccount } from "@/lib/data";

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [area, setArea] = useState("");
  const [phone, setPhone] = useState("");
  const [created, setCreated] = useState<CustomerAccount | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CUSTOMER_KEY);
      if (raw) setCreated(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const account: CustomerAccount = {
      firstName,
      area,
      phone,
      createdAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify(account));
    } catch {
      // ignore
    }
    setCreated(account);
  };

  return (
    <div className="container">
      <div className="page-head">
        <h1>Create your account</h1>
        <p>
          Customers use Asomdwoe for free. Create an account to send contact requests,
          message therapists privately and save providers you like.
        </p>
      </div>

      <div className="sample-notice">
        <strong>Demo account:</strong> nothing you enter is sent anywhere — it is stored
        in your browser only. Your phone number is hidden and never shown to providers.
      </div>

      {created ? (
        <div className="success-box">
          <h2>Welcome{created.firstName ? `, ${created.firstName}` : ""} (demo)</h2>
          <p>
            Your demo account is ready. Your area is {created.area || "not set"} and your
            phone number is hidden — providers never see it.
          </p>
          <p style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link className="btn" href="/providers">Find a therapist →</Link>
            <Link className="btn btn-outline" href="/account">Go to your account →</Link>
          </p>
        </div>
      ) : (
        <form className="form-card" onSubmit={submit}>
          <h2>Your details <span className="demo-badge">Demo</span></h2>
          <div className="form-grid" style={{ marginTop: 16 }}>
            <div className="field">
              <label htmlFor="su-name">First name</label>
              <input
                id="su-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="e.g. Kwesi"
                required
              />
              <p className="hint">Only your first name is shown to therapists.</p>
            </div>
            <div className="field">
              <label htmlFor="su-area">Your area in Accra</label>
              <select
                id="su-area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                required
              >
                <option value="">Choose an area</option>
                {AREAS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="su-phone">Phone number</label>
              <input
                id="su-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+233 24 000 0000"
                required
              />
              <p className="hint">
                Hidden — never shown to providers. Therapists reply through the platform.
              </p>
            </div>
          </div>
          <button className="btn btn-block" type="submit" style={{ marginTop: 20 }}>
            Create my free account (demo)
          </button>
          <p className="hint" style={{ marginTop: 10 }}>
            By creating an account you agree to the <Link href="/terms">Terms</Link> and{" "}
            <Link href="/safety-rules">Safety Rules</Link>.
          </p>
        </form>
      )}

      <div className="panel" style={{ marginTop: 16 }}>
        <h3>Are you a therapist?</h3>
        <p>
          Providers register separately — verify your identity, pay $10/month and create
          your profile.
        </p>
        <p style={{ marginTop: 10 }}>
          <Link className="btn btn-outline" href="/register">Register as a provider →</Link>
        </p>
      </div>
    </div>
  );
}
