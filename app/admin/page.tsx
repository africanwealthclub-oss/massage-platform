"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PROVIDERS } from "@/lib/data";
import { REPORTS_KEY, type StoredReport } from "@/components/ReportBlock";

const SESSION_KEY = "asomdwoe-admin-session";
const STATE_KEY = "asomdwoe-admin-state";

type Tab =
  | "overview"
  | "verifications"
  | "providers"
  | "users"
  | "subscriptions"
  | "requests"
  | "reports"
  | "flagged"
  | "reviews"
  | "featured";

interface Verification {
  id: string;
  name: string;
  area: string;
  phone: string;
  idType: string;
  status: "pending" | "approved" | "rejected";
  submitted: string;
}

interface AdminRequest {
  id: string;
  customer: string;
  provider: string;
  service: string;
  time: string;
  status: "new" | "replied" | "closed";
}

interface AdminUser {
  id: string;
  name: string;
  area: string;
  type: "customer" | "provider";
  status: "active" | "suspended";
  joined: string;
}

interface AdminReport {
  id: string;
  provider: string;
  reporter: string;
  reason: string;
  note: string;
  status: "open" | "reviewed" | "dismissed";
  created: string;
}

interface FlaggedAccount {
  id: string;
  name: string;
  rule: string;
  detail: string;
  status: "flagged" | "warned" | "suspended" | "dismissed";
}

interface AdminState {
  verifications: Verification[];
  providers: { id: string; name: string; area: string; verified: boolean; subscription: "active" | "past due" | "cancelled"; status: "active" | "suspended" }[];
  users: AdminUser[];
  requests: AdminRequest[];
  reports: AdminReport[];
  flagged: FlaggedAccount[];
}

function seedState(): AdminState {
  return {
    verifications: [
      { id: "v1", name: "Yaw", area: "Spintex", phone: "+233 24 ••• ••41", idType: "Ghana Card", status: "pending", submitted: "10 Dec 2026" },
      { id: "v2", name: "Abena", area: "Dansoman", phone: "+233 55 ••• ••08", idType: "Ghana Card", status: "pending", submitted: "9 Dec 2026" },
      { id: "v3", name: "Efua", area: "Labone", phone: "+233 20 ••• ••77", idType: "Passport", status: "approved", submitted: "5 Dec 2026" },
    ],
    providers: PROVIDERS.map((p) => ({
      id: p.id,
      name: p.firstName,
      area: p.area,
      verified: p.verified,
      subscription: p.verified ? "active" : "past due",
      status: "active" as const,
    })),
    users: [
      { id: "u1", name: "Demo Customer", area: "Osu", type: "customer", status: "active", joined: "8 Dec 2026" },
      { id: "u2", name: "Ama K.", area: "Osu", type: "customer", status: "active", joined: "7 Dec 2026" },
      { id: "u3", name: "Kwame A.", area: "East Legon", type: "customer", status: "active", joined: "5 Dec 2026" },
      { id: "u4", name: "Ama", area: "Osu", type: "provider", status: "active", joined: "2 Dec 2026" },
      { id: "u5", name: "Kofi", area: "East Legon", type: "provider", status: "active", joined: "2 Dec 2026" },
      { id: "u6", name: "Yaw", area: "Spintex", type: "provider", status: "suspended", joined: "3 Dec 2026" },
    ],
    requests: [
      { id: "r1", customer: "Demo Customer", provider: "Ama", service: "Swedish", time: "Sat afternoon", status: "new" },
      { id: "r2", customer: "Demo Customer", provider: "Kofi", service: "Sports", time: "Tomorrow 10:00", status: "replied" },
      { id: "r3", customer: "Demo Customer", provider: "Efua", service: "Aromatherapy", time: "Fri 17:00", status: "closed" },
    ],
    reports: [
      { id: "rep1", provider: "Yaw", reporter: "Anonymous customer", reason: "Prices do not match the profile", note: "Sample report — quoted a different price in messages.", status: "open", created: "10 Dec 2026" },
      { id: "rep2", provider: "Abena", reporter: "Anonymous customer", reason: "Profile looks fake or misleading", note: "Sample report — description matches another profile.", status: "reviewed", created: "9 Dec 2026" },
    ],
    flagged: [
      { id: "f1", name: "Yaw (sample)", rule: "3+ reports in 7 days", detail: "3 reports received since 5 Dec 2026.", status: "flagged" },
      { id: "f2", name: "Abena (sample)", rule: "Same description as another profile", detail: "Description matches a profile in another area.", status: "warned" },
    ],
  };
}

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "▦" },
  { id: "verifications", label: "Verifications", icon: "✓" },
  { id: "providers", label: "Providers", icon: "◉" },
  { id: "users", label: "Users", icon: "👤" },
  { id: "subscriptions", label: "Subscriptions", icon: "$" },
  { id: "requests", label: "Requests", icon: "✉" },
  { id: "reports", label: "Reports", icon: "⚑" },
  { id: "flagged", label: "Flagged", icon: "⚠" },
  { id: "reviews", label: "Reviews", icon: "★" },
  { id: "featured", label: "Featured", icon: "◆" },
];

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("admin@asomdwoe.demo");
  const [password, setPassword] = useState("demo1234");
  const [tab, setTab] = useState<Tab>("overview");
  const [data, setData] = useState<AdminState | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(SESSION_KEY) === "1") setLoggedIn(true);
      const raw = localStorage.getItem(STATE_KEY);
      const base: AdminState = raw ? { ...seedState(), ...JSON.parse(raw) } : seedState();
      // Merge reports sent from provider profiles (demo, browser only).
      try {
        const storedRaw = localStorage.getItem(REPORTS_KEY);
        if (storedRaw) {
          const stored: StoredReport[] = JSON.parse(storedRaw);
          const mapped: AdminReport[] = stored.map((r) => ({
            id: r.id,
            provider: r.providerName,
            reporter: "Anonymous customer",
            reason: r.reason,
            note: r.note,
            status: "open",
            created: new Date(r.createdAt).toLocaleDateString("en-GB"),
          }));
          const existingIds = new Set(base.reports.map((r) => r.id));
          base.reports = [...mapped.filter((r) => !existingIds.has(r.id)), ...base.reports];
        }
      } catch {
        // ignore corrupt demo reports
      }
      setData(base);
    } catch {
      setData(seedState());
    }
  }, []);

  useEffect(() => {
    if (data) {
      try {
        localStorage.setItem(STATE_KEY, JSON.stringify(data));
      } catch {
        // ignore
      }
    }
  }, [data]);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem(SESSION_KEY, "1");
    setLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setLoggedIn(false);
  };

  const resetDemo = () => {
    const fresh = seedState();
    setData(fresh);
    localStorage.setItem(STATE_KEY, JSON.stringify(fresh));
  };

  if (!loggedIn) {
    return (
      <div className="container">
        <div className="login-card">
          <span className="logo-mark" aria-hidden="true" style={{ marginBottom: 12 }}>A</span>
          <h1 style={{ fontSize: "1.5rem", marginBottom: 4 }}>Asomdwoe Admin</h1>
          <p className="provider-meta" style={{ marginBottom: 20 }}>
            Demo sign-in — client-side only, any demo credentials work. Details are in
            the project&apos;s SIGNIN.md file.
          </p>
          <form onSubmit={login}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="admin-email">Email</label>
                <input id="admin-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="field">
                <label htmlFor="admin-password">Password</label>
                <input id="admin-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
            </div>
            <button className="btn btn-block" type="submit" style={{ marginTop: 20 }}>
              Sign in (demo)
            </button>
          </form>
          <p style={{ marginTop: 16 }}>
            <Link href="/">← Back to site</Link>
          </p>
        </div>
      </div>
    );
  }

  if (!data) return <div className="container"><p style={{ marginTop: 40 }}>Loading admin…</p></div>;

  const pendingCount = data.verifications.filter((v) => v.status === "pending").length;
  const verifiedCount = data.providers.filter((p) => p.verified).length;
  const activeSubs = data.providers.filter((p) => p.subscription === "active").length;
  const newRequests = data.requests.filter((r) => r.status === "new").length;
  const openReports = data.reports.filter((r) => r.status === "open").length;
  const flaggedCount = data.flagged.filter((f) => f.status === "flagged").length;
  const suspendedCount = data.users.filter((u) => u.status === "suspended").length;

  const setVerification = (id: string, status: "approved" | "rejected") =>
    setData((d) => d && { ...d, verifications: d.verifications.map((v) => (v.id === id ? { ...v, status } : v)) });

  const setRequestStatus = (id: string, status: AdminRequest["status"]) =>
    setData((d) => d && { ...d, requests: d.requests.map((r) => (r.id === id ? { ...r, status } : r)) });

  const toggleProviderVerified = (id: string) =>
    setData((d) => d && { ...d, providers: d.providers.map((p) => (p.id === id ? { ...p, verified: !p.verified } : p)) });

  const toggleProviderSuspended = (id: string) =>
    setData((d) => d && {
      ...d,
      providers: d.providers.map((p) =>
        p.id === id ? { ...p, status: p.status === "suspended" ? "active" : "suspended" } : p
      ),
    });

  const deleteProvider = (id: string) =>
    setData((d) => d && { ...d, providers: d.providers.filter((p) => p.id !== id) });

  const toggleUserSuspended = (id: string) =>
    setData((d) => d && {
      ...d,
      users: d.users.map((u) =>
        u.id === id ? { ...u, status: u.status === "suspended" ? "active" : "suspended" } : u
      ),
    });

  const deleteUser = (id: string) =>
    setData((d) => d && { ...d, users: d.users.filter((u) => u.id !== id) });

  const setReportStatus = (id: string, status: AdminReport["status"]) =>
    setData((d) => d && { ...d, reports: d.reports.map((r) => (r.id === id ? { ...r, status } : r)) });

  const setFlaggedStatus = (id: string, status: FlaggedAccount["status"]) =>
    setData((d) => d && { ...d, flagged: d.flagged.map((f) => (f.id === id ? { ...f, status } : f)) });

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <div className="admin-brand">
          <span className="logo-mark" aria-hidden="true">A</span>
          <span className="admin-word">
            <span className="admin-word-name">Asomdwoe</span>
            <span className="admin-word-sub">Massage platform</span>
          </span>
        </div>
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`admin-nav-btn${tab === t.id ? " active" : ""}`}
            title={t.label}
            aria-label={t.label}
            aria-current={tab === t.id ? "page" : undefined}
            onClick={() => setTab(t.id)}
          >
            {t.icon}
            <span className="admin-nav-label">{t.label}</span>
          </button>
        ))}
        <button className="admin-nav-btn" title="Sign out" aria-label="Sign out" onClick={logout} style={{ marginTop: "auto" }}>
          ⎋
          <span className="admin-nav-label">Sign out</span>
        </button>
        <div className="admin-foot">Admin dashboard · Demo</div>
      </aside>

      <div className="admin-main">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
          <div>
            <h1>Asomdwoe Admin</h1>
            <p className="admin-sub">Demo dashboard — all data is sample and stored in your browser only.</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-outline btn-small" onClick={resetDemo}>Reset demo data</button>
            <Link className="btn btn-outline btn-small" href="/">View live site</Link>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Admin sections">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={`tab-btn${tab === t.id ? " active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.icon} {t.label}
              {t.id === "verifications" && pendingCount > 0 ? ` (${pendingCount})` : ""}
              {t.id === "requests" && newRequests > 0 ? ` (${newRequests})` : ""}
              {t.id === "reports" && openReports > 0 ? ` (${openReports})` : ""}
              {t.id === "flagged" && flaggedCount > 0 ? ` (${flaggedCount})` : ""}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div>
            <div className="stat-grid">
              <div className="stat-card"><div className="stat-num">{data.providers.length}</div><div className="stat-label">Providers (sample)</div></div>
              <div className="stat-card"><div className="stat-num">{verifiedCount}</div><div className="stat-label">Verified providers</div></div>
              <div className="stat-card"><div className="stat-num">{pendingCount}</div><div className="stat-label">Verifications pending</div></div>
              <div className="stat-card"><div className="stat-num">{newRequests}</div><div className="stat-label">New contact requests</div></div>
              <div className="stat-card"><div className="stat-num">{openReports}</div><div className="stat-label">Open reports</div></div>
              <div className="stat-card"><div className="stat-num">{flaggedCount}</div><div className="stat-label">Flagged accounts</div></div>
              <div className="stat-card"><div className="stat-num">{activeSubs}</div><div className="stat-label">Active subscriptions</div></div>
              <div className="stat-card"><div className="stat-num">{suspendedCount}</div><div className="stat-label">Suspended users</div></div>
            </div>
            <div className="panel" style={{ marginTop: 16 }}>
              <h2>What needs attention</h2>
              <p>{pendingCount} provider verification{pendingCount === 1 ? "" : "s"} waiting for review.</p>
              <p>{newRequests} new contact request{newRequests === 1 ? "" : "s"} to follow up.</p>
              <p>{openReports} open report{openReports === 1 ? "" : "s"} in the moderation queue.</p>
              <p>{flaggedCount} flagged account{flaggedCount === 1 ? "" : "s"} to review.</p>
              <p className="hint">Sample data only — no real providers or customers.</p>
            </div>
          </div>
        )}

        {tab === "verifications" && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Provider</th><th>Area</th><th>Phone</th><th>ID</th><th>Submitted</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {data.verifications.map((v) => (
                  <tr key={v.id}>
                    <td><strong>{v.name}</strong></td>
                    <td>{v.area}</td>
                    <td>{v.phone}</td>
                    <td>{v.idType}</td>
                    <td>{v.submitted}</td>
                    <td>
                      {v.status === "pending" && <span className="badge badge-pending">Pending</span>}
                      {v.status === "approved" && <span className="badge badge-verified">Approved</span>}
                      {v.status === "rejected" && <span className="badge badge-unverified">Rejected</span>}
                    </td>
                    <td>
                      {v.status === "pending" ? (
                        <span style={{ display: "flex", gap: 6 }}>
                          <button className="btn btn-small" onClick={() => setVerification(v.id, "approved")}>Approve</button>
                          <button className="btn btn-danger btn-small" onClick={() => setVerification(v.id, "rejected")}>Reject</button>
                        </span>
                      ) : (
                        <span className="provider-meta">Decided</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "providers" && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Provider</th><th>Area</th><th>Verified</th><th>Subscription</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {data.providers.map((p) => (
                  <tr key={p.id}>
                    <td><strong>{p.name}</strong></td>
                    <td>{p.area}</td>
                    <td>{p.verified ? <span className="badge badge-verified">✓ Verified</span> : <span className="badge badge-unverified">Pending</span>}</td>
                    <td>{p.subscription === "active" ? "Active — $10/mo" : p.subscription === "past due" ? "Past due" : "Cancelled"}</td>
                    <td>{p.status === "suspended" ? <span className="badge badge-pending">Suspended</span> : <span className="badge badge-verified">Active</span>}</td>
                    <td>
                      <span style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        <button className="btn btn-outline btn-small" onClick={() => toggleProviderVerified(p.id)}>
                          {p.verified ? "Remove verified" : "Mark verified"}
                        </button>
                        <button className="btn btn-outline btn-small" onClick={() => toggleProviderSuspended(p.id)}>
                          {p.status === "suspended" ? "Unsuspend" : "Suspend"}
                        </button>
                        <button className="btn btn-danger btn-small" onClick={() => deleteProvider(p.id)}>Delete</button>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "users" && (
          <div>
            <div className="panel" style={{ marginBottom: 16 }}>
              <h2>Manage users</h2>
              <p>
                Customers and providers on the platform. Suspend an account to hide it while
                you investigate; delete removes it from this demo. Sample data only.
              </p>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>Name</th><th>Type</th><th>Area</th><th>Joined</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {data.users.map((u) => (
                    <tr key={u.id}>
                      <td><strong>{u.name}</strong></td>
                      <td>{u.type === "provider" ? "Provider" : "Customer"}</td>
                      <td>{u.area}</td>
                      <td>{u.joined}</td>
                      <td>{u.status === "suspended" ? <span className="badge badge-pending">Suspended</span> : <span className="badge badge-verified">Active</span>}</td>
                      <td>
                        <span style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          <button className="btn btn-outline btn-small" onClick={() => toggleUserSuspended(u.id)}>
                            {u.status === "suspended" ? "Unsuspend" : "Suspend"}
                          </button>
                          <button className="btn btn-danger btn-small" onClick={() => deleteUser(u.id)}>Delete</button>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "subscriptions" && (
          <div>
            <div className="panel">
              <h2>Verified profiles — $10/month</h2>
              <p>
                Providers pay $10/month for a verified profile. {activeSubs} of {data.providers.length} sample
                providers have an active subscription. Estimated sample revenue: ${activeSubs * 10}/month.
              </p>
              <p className="hint">Sample figures only — no real payments are processed in this demo.</p>
            </div>
            <div className="admin-table-wrap" style={{ marginTop: 16 }}>
              <table className="admin-table">
                <thead>
                  <tr><th>Provider</th><th>Status</th><th>Monthly</th></tr>
                </thead>
                <tbody>
                  {data.providers.map((p) => (
                    <tr key={p.id}>
                      <td><strong>{p.name}</strong></td>
                      <td>{p.subscription === "active" ? <span className="badge badge-verified">Active</span> : <span className="badge badge-pending">Past due</span>}</td>
                      <td>$10</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="panel" style={{ marginTop: 16 }}>
              <h2>Payments view (sample)</h2>
              <p className="hint">Demo subscription payments — no real money.</p>
            </div>
            <div className="admin-table-wrap" style={{ marginTop: 16 }}>
              <table className="admin-table">
                <thead>
                  <tr><th>Provider</th><th>Amount</th><th>Date</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {data.providers.map((p, i) => (
                    <tr key={p.id}>
                      <td><strong>{p.name}</strong></td>
                      <td>$10.00</td>
                      <td>{`${1 + i} Dec 2026`}</td>
                      <td>{p.subscription === "active" ? <span className="badge badge-verified">Paid</span> : <span className="badge badge-pending">Past due</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "requests" && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Customer</th><th>Provider</th><th>Service</th><th>Preferred time</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {data.requests.map((r) => (
                  <tr key={r.id}>
                    <td>{r.customer}</td>
                    <td><strong>{r.provider}</strong></td>
                    <td>{r.service}</td>
                    <td>{r.time}</td>
                    <td>
                      {r.status === "new" && <span className="badge badge-pending">New</span>}
                      {r.status === "replied" && <span className="badge badge-verified">Replied</span>}
                      {r.status === "closed" && <span className="badge badge-unverified">Closed</span>}
                    </td>
                    <td>
                      <span style={{ display: "flex", gap: 6 }}>
                        <button className="btn btn-outline btn-small" onClick={() => setRequestStatus(r.id, "replied")}>Mark replied</button>
                        <button className="btn btn-outline btn-small" onClick={() => setRequestStatus(r.id, "closed")}>Close</button>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "reports" && (
          <div>
            <div className="panel" style={{ marginBottom: 16 }}>
              <h2>Moderation queue — reports</h2>
              <p>
                Reports from customers, reviewed by a person. Reporters stay anonymous.
                Reports sent from provider profiles in this browser appear here too (demo).
              </p>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>Provider</th><th>Reason</th><th>Note</th><th>Reporter</th><th>Date</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {data.reports.map((r) => (
                    <tr key={r.id}>
                      <td><strong>{r.provider}</strong></td>
                      <td>{r.reason}</td>
                      <td>{r.note || "—"}</td>
                      <td>{r.reporter}</td>
                      <td>{r.created}</td>
                      <td>
                        {r.status === "open" && <span className="badge badge-pending">Open</span>}
                        {r.status === "reviewed" && <span className="badge badge-verified">Reviewed</span>}
                        {r.status === "dismissed" && <span className="badge badge-unverified">Dismissed</span>}
                      </td>
                      <td>
                        {r.status === "open" ? (
                          <span style={{ display: "flex", gap: 6 }}>
                            <button className="btn btn-small" onClick={() => setReportStatus(r.id, "reviewed")}>Mark reviewed</button>
                            <button className="btn btn-outline btn-small" onClick={() => setReportStatus(r.id, "dismissed")}>Dismiss</button>
                          </span>
                        ) : (
                          <span className="provider-meta">Decided</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "flagged" && (
          <div>
            <div className="panel" style={{ marginBottom: 16 }}>
              <h2>Suspicious-account detection (demo)</h2>
              <p>
                Automatic checks flag accounts for human review — a flag is never an
                automatic ban. Rules: 3+ reports in 7 days; contact details in a public
                profile; prices far below the usual range; the same photo or description on
                several profiles; messages pushing customers off the platform.
              </p>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>Account</th><th>Rule triggered</th><th>Detail</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {data.flagged.map((f) => (
                    <tr key={f.id}>
                      <td><strong>{f.name}</strong></td>
                      <td>{f.rule}</td>
                      <td>{f.detail}</td>
                      <td>
                        {f.status === "flagged" && <span className="badge badge-pending">Flagged</span>}
                        {f.status === "warned" && <span className="badge badge-pending">Warned</span>}
                        {f.status === "suspended" && <span className="badge badge-unverified">Suspended</span>}
                        {f.status === "dismissed" && <span className="badge badge-verified">Dismissed</span>}
                      </td>
                      <td>
                        {f.status === "flagged" || f.status === "warned" ? (
                          <span style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            <button className="btn btn-small" onClick={() => setFlaggedStatus(f.id, "warned")}>Warn</button>
                            <button className="btn btn-danger btn-small" onClick={() => setFlaggedStatus(f.id, "suspended")}>Suspend</button>
                            <button className="btn btn-outline btn-small" onClick={() => setFlaggedStatus(f.id, "dismissed")}>Dismiss</button>
                          </span>
                        ) : (
                          <span className="provider-meta">Decided</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "reviews" && (
          <div>
            <div className="panel">
              <h2>Manage reviews</h2>
              <p>
                Reviews appear only after verified bookings, so customers can trust what they
                read. No reviews have been left yet on this demo — nothing here is invented.
              </p>
              <div className="empty-state" style={{ marginTop: 16 }}>
                <p><strong>No reviews yet.</strong></p>
                <p>When a customer leaves a review after a verified booking, it will appear
                here for moderation. Admins can remove reviews that break the rules.</p>
              </div>
            </div>
          </div>
        )}

        {tab === "featured" && (
          <div>
            <div className="panel">
              <h2>Featured &amp; search listings</h2>
              <p>
                <span className="badge badge-pending">Coming later</span>
              </p>
              <p style={{ marginTop: 12 }}>
                Featured listings — paid placement at the top of search results — are planned
                for a later release. This section is a placeholder and is not functional in
                this demo. No featured listings exist yet.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
