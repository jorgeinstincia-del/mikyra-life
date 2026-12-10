import React from 'react';
import { Link } from '@instinct/files';
import { faqs } from './data';
import bandImg from './photos/band.jpg';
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
export function Launch() {
    return <section className="mk-band" style={{ ['--mk-band-img' as any]: `url(${bandImg})` }}><div className="mk-wrap mk-band-in" data-reveal>
        <p className="mk-eyebrow mk-eyebrow-lt">Lista de lanzamiento</p>
        <h2>Entérate el día que abramos</h2>
        <p>Estamos preparando la apertura. Cuando se active la lista, podrás dejar tu email aquí y recibir el aviso del lanzamiento, nada más.</p>
        <div className="mk-signup" aria-disabled="true">
            <input type="email" placeholder="tu@email.com" disabled aria-label="Email" />
            <button type="button" className="mk-btn mk-btn-primary" disabled>Avísame</button>
        </div>
        <p className="mk-fine">Aún no está activo: todavía no recogemos emails. Cuando lo esté, usaremos tu email solo para avisarte del lanzamiento, según la <Link to="/privacidad">política de privacidad</Link>.</p>
    </div></section>;
}
export function Trust() {
    return <section className="mk-section mk-trust"><div className="mk-wrap" data-reveal>
        <div className="mk-trust-grid">{[
            { t: '14 días', d: 'para desistir de tu compra, sin dar explicaciones.' },
            { t: '3 años', d: 'de garantía legal desde la entrega, según la ley española.' },
            { t: 'Precios claros', d: 'con IVA y envío a la vista antes de pagar.' },
            { t: 'Normativa UE', d: 'Solo vendemos lo que cumple la normativa europea.' },
        ].map((x) => <div key={x.t}><strong>{x.t}</strong><span>{x.d}</span></div>)}</div>
    </div></section>;
}
