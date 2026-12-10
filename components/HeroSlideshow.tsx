"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { IMAGES } from "@/lib/data";

const SLIDES: { img: { src: string; alt: string }; eyebrow: string }[] = [
  { img: IMAGES.spaStillLife, eyebrow: "Relaxation, at your pace" },
  { img: IMAGES.calmRoom, eyebrow: "At your home, office or hotel" },
  { img: IMAGES.calmPool, eyebrow: "Calm spaces across Accra" },
  { img: IMAGES.hotStones, eyebrow: "Hot stone & deep tissue" },
  { img: IMAGES.backHands, eyebrow: "Verified hands you can trust" },
];

const AUTO_ADVANCE_MS = 5500;

/** Homepage hero slideshow — tasteful sample photos, one headline, one CTA. */
export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAuto(false);
    }
  }, []);

  useEffect(() => {
    if (!auto) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [auto]);

  const go = (next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
  };

  return (
    <section
      className="hero-slideshow"
      role="region"
      aria-roledescription="carousel"
      aria-label="Asomdwoe highlights"
      onMouseEnter={() => setAuto(false)}
      onMouseLeave={() => setAuto(true)}
    >
      {SLIDES.map((slide, i) => (
        <div
          key={slide.eyebrow}
          className={`hero-slide${i === index ? " active" : ""}`}
          aria-hidden={i !== index}
        >
          <img src={slide.img.src} alt={i === index ? slide.img.alt : ""} loading={i === 0 ? "eager" : "lazy"} />
          <div className="hero-slide-shade" aria-hidden="true" />
          <div className="hero-slide-text">
            <p className="hero-eyebrow">{slide.eyebrow}</p>
            <h1>
              Find your calm.<br />
              <span className="gold">Book a verified therapist.</span>
            </h1>
            <p className="lede">
              Asomdwoe connects you with verified massage therapists across Accra —
              at your home, office or hotel. Private, discreet and professional.
            </p>
            <p className="hero-ctas">
              <Link className="btn btn-gold" href="/providers">Find a therapist →</Link>
              <Link className="btn btn-hero-ghost" href="/how-it-works">How it works</Link>
            </p>
          </div>
        </div>
      ))}

      <button
        type="button"
        className="hero-arrow hero-arrow-prev"
        aria-label="Previous slide"
        onClick={() => go(index - 1)}
      >
        ‹
      </button>
      <button
        type="button"
        className="hero-arrow hero-arrow-next"
        aria-label="Next slide"
        onClick={() => go(index + 1)}
      >
        ›
      </button>

      <div className="hero-dots" role="tablist" aria-label="Choose slide">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.eyebrow}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1}: ${slide.eyebrow}`}
            className={`hero-dot${i === index ? " active" : ""}`}
            onClick={() => go(i)}
          />
        ))}
      </div>
      <span className="sample-photo-tag hero-photo-tag">Sample photos</span>
    </section>
  );
}
