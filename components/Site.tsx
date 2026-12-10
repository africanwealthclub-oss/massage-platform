"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Asomdwoe home">
      <span className="logo-mark" aria-hidden="true">A</span>
      <span>
        <span className="logo-name">Asomdwoe</span>
        <br />
        <span className="logo-tag">Find your calm</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span className="avatar-btn" aria-hidden="true">👤</span>
        </button>
        <nav className={`main-nav${open ? " open" : ""}`} aria-label="Main navigation">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/providers" onClick={() => setOpen(false)}>Providers</Link>
          <Link href="/services" onClick={() => setOpen(false)}>Services</Link>
          <Link href="/how-it-works" onClick={() => setOpen(false)}>How it works</Link>
          <Link href="/messages" onClick={() => setOpen(false)}>Messages</Link>
          <Link href="/safety" onClick={() => setOpen(false)}>Safety</Link>
          <Link href="/faq" onClick={() => setOpen(false)}>FAQ</Link>
          <Link href="/account" onClick={() => setOpen(false)}>Account</Link>
          <Link href="/signup" onClick={() => setOpen(false)}>Sign up</Link>
          <Link href="/admin" onClick={() => setOpen(false)}>Admin</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <h3>Asomdwoe</h3>
          <p>Find your calm. Book a verified therapist.</p>
          <p className="footer-note">
            A demo website for Accra, Ghana. All providers, prices and content on this site are samples.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <p><Link href="/providers">Find a therapist</Link></p>
          <p><Link href="/services">Services guide</Link></p>
          <p><Link href="/how-it-works">How it works</Link></p>
          <p><Link href="/register">Register as a provider</Link></p>
          <p><Link href="/request">Request contact</Link></p>
          <p><Link href="/messages">Messages</Link></p>
        </div>
        <div>
          <h3>Trust</h3>
          <p><Link href="/safety">Trust &amp; Safety centre</Link></p>
          <p><Link href="/safety-rules">Safety rules</Link></p>
          <p><Link href="/terms">Terms</Link></p>
          <p><Link href="/faq">FAQ</Link></p>
          <p><Link href="/account">Your account</Link></p>
          <p><Link href="/admin">Admin demo</Link></p>
        </div>
      </div>
    </footer>
  );
}

export function DemoBanner() {
  return (
    <div className="demo-banner" role="note">
      Demo — all providers, prices and content on this site are SAMPLES
    </div>
  );
}

/** App-like bottom tab bar (mobile). Desktop keeps the top navigation. */
export function BottomTabBar() {
  const pathname = usePathname();
  const tabs = [
    { href: "/", label: "Home", icon: "⌂" },
    { href: "/providers", label: "Search", icon: "⌕" },
    { href: "/saved", label: "Saved", icon: "♥" },
    { href: "/account", label: "Profile", icon: "👤" },
  ];
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <nav className="tab-bar" aria-label="App navigation">
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className={`tab-bar-item${isActive(t.href) ? " active" : ""}`}
          aria-current={isActive(t.href) ? "page" : undefined}
        >
          <span className="tab-bar-icon" aria-hidden="true">{t.icon}</span>
          <span>{t.label}</span>
        </Link>
      ))}
    </nav>
  );
}
