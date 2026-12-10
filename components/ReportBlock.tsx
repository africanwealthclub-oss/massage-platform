"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export const REPORTS_KEY = "asomdwoe-reports";
export const BLOCKED_KEY = "asomdwoe-blocked";

export interface StoredReport {
  id: string;
  providerId: string;
  providerName: string;
  reason: string;
  note: string;
  createdAt: string;
}

const REASONS = [
  "Inappropriate behaviour or messages",
  "Profile looks fake or misleading",
  "Phone number shown or requested",
  "Prices do not match the profile",
  "No-show or late cancellation",
  "Something else",
];

function readBlocked(): string[] {
  try {
    const raw = localStorage.getItem(BLOCKED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Report + block controls for a provider profile. Reports are stored in
 * the browser only (demo) and appear in the admin Reports tab. Blocking
 * hides the provider from your own lists.
 */
export function ReportBlock({
  providerId,
  providerName,
}: {
  providerId: string;
  providerName: string;
}) {
  const [reason, setReason] = useState(REASONS[0]);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    setBlocked(readBlocked().includes(providerId));
  }, [providerId]);

  const submitReport = (e: React.FormEvent) => {
    e.preventDefault();
    const report: StoredReport = {
      id: `r-${Date.now()}`,
      providerId,
      providerName,
      reason,
      note,
      createdAt: new Date().toISOString(),
    };
    try {
      const raw = localStorage.getItem(REPORTS_KEY);
      const existing: StoredReport[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem(REPORTS_KEY, JSON.stringify([report, ...existing]));
    } catch {
      // demo storage failure is non-fatal
    }
    setSubmitted(true);
  };

  const toggleBlock = () => {
    const next = blocked
      ? readBlocked().filter((id) => id !== providerId)
      : [...readBlocked(), providerId];
    try {
      localStorage.setItem(BLOCKED_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setBlocked(!blocked);
  };

  return (
    <div id="report">
      <div className="report-box">
        <h3>Report or block {providerName}</h3>
        <p className="provider-meta">
          Reports are reviewed by a person, not only by software, and reporters stay
          anonymous. Serious reports may be shared with the police where the law requires it.
        </p>
        {submitted ? (
          <div className="success-box" style={{ marginTop: 12 }}>
            <p>
              <strong>Report sent (demo).</strong> Thank you — our team would review this
              report. You can see it in the admin demo under Reports.
            </p>
            <p style={{ marginTop: 8 }}>
              <button className="btn btn-outline btn-small" onClick={() => setSubmitted(false)}>
                Send another report
              </button>
            </p>
          </div>
        ) : (
          <form onSubmit={submitReport} style={{ marginTop: 12 }}>
            <div className="field">
              <label htmlFor="report-reason">Reason</label>
              <select
                id="report-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              >
                {REASONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div className="field" style={{ marginTop: 10 }}>
              <label htmlFor="report-note">What happened? (optional)</label>
              <textarea
                id="report-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="A short description helps our team review the report."
              />
            </div>
            <button className="btn btn-small" type="submit" style={{ marginTop: 12 }}>
              Send report (demo)
            </button>
          </form>
        )}
        <div style={{ marginTop: 16, borderTop: "1px solid var(--cream-dark)", paddingTop: 14 }}>
          {blocked ? (
            <>
              <p>
                <strong>{providerName} is blocked.</strong> You will not see their profile
                in your lists. You can unblock them from your{" "}
                <Link href="/account">account page</Link>.
              </p>
              <button className="btn btn-outline btn-small" onClick={toggleBlock} style={{ marginTop: 10 }}>
                Unblock {providerName}
              </button>
            </>
          ) : (
            <>
              <p>
                Blocking hides {providerName} from your lists and stops them messaging you.
              </p>
              <button className="btn btn-danger btn-small" onClick={toggleBlock} style={{ marginTop: 10 }}>
                Block {providerName}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
