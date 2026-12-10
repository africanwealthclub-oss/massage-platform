"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PROVIDERS, getProvider } from "@/lib/data";

const MESSAGES_KEY = "asomdwoe-messages";

interface ChatMessage {
  from: "you" | "provider";
  text: string;
  at: string;
}

interface Thread {
  providerId: string;
  messages: ChatMessage[];
}

function seedThreads(): Thread[] {
  return [
    {
      providerId: "ama",
      messages: [
        { from: "provider", text: "Hello, thank you for your message. I am available today from 10:00 to 18:00 in Osu. What service would you like?", at: "10 Dec 2026, 09:12" },
        { from: "you", text: "Hi Ama, I would like a Swedish massage on Saturday afternoon if you are free.", at: "10 Dec 2026, 09:20" },
        { from: "provider", text: "Saturday afternoon works for me. The price is GH₵180 for a Swedish session. Shall I hold 15:00 for you?", at: "10 Dec 2026, 09:24" },
      ],
    },
    {
      providerId: "kofi",
      messages: [
        { from: "provider", text: "Hi, thanks for reaching out. I offer sports and deep tissue massage in East Legon.", at: "9 Dec 2026, 17:40" },
      ],
    },
  ];
}

function MessagesInner() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("provider") ?? "";

  const [threads, setThreads] = useState<Thread[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [draft, setDraft] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(MESSAGES_KEY);
      if (raw) {
        setThreads(JSON.parse(raw));
      } else {
        setThreads(seedThreads());
      }
    } catch {
      setThreads(seedThreads());
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(MESSAGES_KEY, JSON.stringify(threads));
      } catch {
        // ignore
      }
    }
  }, [threads, loaded]);

  useEffect(() => {
    if (preselected && getProvider(preselected)) {
      setThreads((prev) => {
        if (prev.some((t) => t.providerId === preselected)) return prev;
        return [
          ...prev,
          {
            providerId: preselected,
            messages: [
              {
                from: "provider",
                text: "Hello, thank you for messaging me. How can I help?",
                at: "Just now",
              },
            ],
          },
        ];
      });
      setActiveId(preselected);
    } else if (!activeId && threads.length > 0) {
      setActiveId(threads[0].providerId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselected, loaded]);

  const active = threads.find((t) => t.providerId === activeId);
  const activeProvider = active ? getProvider(active.providerId) : undefined;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !active) return;
    const msg: ChatMessage = { from: "you", text: draft.trim(), at: "Just now" };
    setThreads((prev) =>
      prev.map((t) => (t.providerId === active.providerId ? { ...t, messages: [...t.messages, msg] } : t))
    );
    setDraft("");
  };

  const startThread = (providerId: string) => {
    setThreads((prev) => {
      if (prev.some((t) => t.providerId === providerId)) return prev;
      return [
        ...prev,
        {
          providerId,
          messages: [
            { from: "provider", text: "Hello, thank you for messaging me. How can I help?", at: "Just now" },
          ],
        },
      ];
    });
    setActiveId(providerId);
  };

  return (
    <div className="container">
      <div className="page-head">
        <h1>Messages</h1>
        <p>
          Secure in-app messaging with therapists. Phone numbers are never shown — you
          message here, and the therapist replies here.
        </p>
      </div>

      <div className="sample-notice">
        <strong>Demo messages:</strong> the conversations below are SAMPLES. Anything you
        send is stored in your browser only. Never share your phone number, home address
        or payment details in a message.
      </div>

      <div className="detail-grid">
        <div>
          <section className="panel" aria-label="Conversations">
            <h2>Your conversations</h2>
            {threads.length === 0 && (
              <p className="provider-meta">No conversations yet. Message a therapist from their profile.</p>
            )}
            {threads.map((t) => {
              const p = getProvider(t.providerId);
              if (!p) return null;
              const last = t.messages[t.messages.length - 1];
              return (
                <button
                  key={t.providerId}
                  className={`thread-row${activeId === t.providerId ? " active" : ""}`}
                  onClick={() => setActiveId(t.providerId)}
                >
                  <span>
                    <strong>{p.firstName}</strong> · {p.area}
                    <br />
                    <span className="provider-meta">{last ? last.text.slice(0, 60) : ""}</span>
                  </span>
                  <span className="provider-meta">{last?.at}</span>
                </button>
              );
            })}
            <h3 style={{ marginTop: 20 }}>Message someone new</h3>
            {PROVIDERS.filter((p) => !threads.some((t) => t.providerId === p.id)).map((p) => (
              <div className="list-row" key={p.id}>
                <span>{p.firstName} — {p.area}</span>
                <button className="btn btn-outline btn-small" onClick={() => startThread(p.id)}>
                  Message
                </button>
              </div>
            ))}
          </section>
        </div>

        <div>
          <section className="panel" aria-label="Conversation">
            {active && activeProvider ? (
              <>
                <h2>
                  {activeProvider.firstName} · {activeProvider.area}
                </h2>
                <p className="hint">
                  Private conversation. No phone numbers are shown to either side.{" "}
                  <Link href={`/providers/${activeProvider.id}#report`}>Report or block</Link>
                </p>
                <div className="msg-list">
                  {active.messages.map((m, i) => (
                    <div key={i} className={`msg-bubble ${m.from === "you" ? "msg-you" : "msg-them"}`}>
                      <p>{m.text}</p>
                      <span className="msg-time">{m.at}</span>
                    </div>
                  ))}
                </div>
                <form onSubmit={send} style={{ marginTop: 14 }}>
                  <div className="field">
                    <label htmlFor="msg-draft">Your message</label>
                    <textarea
                      id="msg-draft"
                      rows={3}
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Write your message…"
                    />
                  </div>
                  <button className="btn btn-block" type="submit" style={{ marginTop: 10 }} disabled={!draft.trim()}>
                    Send message (demo)
                  </button>
                </form>
                <p className="hint" style={{ marginTop: 10 }}>
                  Stay in the app. If anyone asks you to move to WhatsApp, share a phone
                  number or pay outside the platform, report them.
                </p>
              </>
            ) : (
              <div className="empty-state">
                <p><strong>No conversation selected.</strong></p>
                <p>Pick a conversation on the left, or message a therapist from their profile.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default function MessagesPage() {
  return (
    <Suspense fallback={<div className="container"><p style={{ marginTop: 40 }}>Loading messages…</p></div>}>
      <MessagesInner />
    </Suspense>
  );
}
