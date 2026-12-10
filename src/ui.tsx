import React from 'react';
import { Link } from '@instinct/files';
import { faqs } from './data';
export function Cta({ to, children, kind = 'primary' }: { to: string; children: React.ReactNode; kind?: 'primary' | 'ghost' }) {
    return <Link to={to} className={`mk-btn mk-btn-${kind}`}>{children}</Link>;
}
export function PageHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
    return <section className="mk-pagehead"><div className="mk-wrap mk-narrow" data-reveal><p className="mk-eyebrow">{eyebrow}</p><h1>{title}</h1><p className="mk-lead">{lead}</p></div></section>;
}
export function Faq() {
    return <section className="mk-section mk-faq"><div className="mk-wrap mk-narrow" data-reveal>
        <h2>Preguntas frecuentes</h2>
        {faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
    </div></section>;
}
