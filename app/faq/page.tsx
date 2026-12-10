import Link from "next/link";
import { FAQS } from "@/lib/data";

export default function FaqPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>Frequently asked questions</h1>
        <p>Plain answers about how Asomdwoe works — for customers and therapists.</p>
      </div>

      <div className="faq-list" style={{ marginTop: 24 }}>
        {FAQS.map((f) => (
          <div className="faq-item" key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <div className="panel" style={{ marginTop: 24 }}>
        <h2>Still unsure?</h2>
        <p>
          Read the <Link href="/how-it-works">How it works</Link> page, the{" "}
          <Link href="/services">services guide</Link>, or the{" "}
          <Link href="/safety">Trust &amp; Safety centre</Link>.
        </p>
      </div>
    </div>
  );
}
