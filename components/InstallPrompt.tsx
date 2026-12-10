"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/**
 * PWA install prompt. Shows a small banner when the browser fires
 * beforeinstallprompt, and registers the service worker so the app can be
 * installed on a phone home screen.
 */
export function InstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Offline support is a nice-to-have in the demo; never break the page.
      });
    }
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (!deferred || dismissed) return null;

  return (
    <div className="install-banner" role="region" aria-label="Install Asomdwoe app">
      <span>
        <strong>Install Asomdwoe</strong> — add it to your home screen for faster access,
        like an app.
      </span>
      <span style={{ display: "flex", gap: 8 }}>
        <button
          className="btn btn-gold btn-small"
          onClick={() => {
            void deferred.prompt();
            setDeferred(null);
          }}
        >
          Install
        </button>
        <button
          className="btn btn-outline btn-small"
          onClick={() => setDismissed(true)}
        >
          Not now
        </button>
      </span>
    </div>
  );
}
