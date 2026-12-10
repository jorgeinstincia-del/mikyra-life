import React from 'react';
import { Link, useParams } from '@instinct/files';
import { catalog, byId, eur, Item } from './catalog';
import { Cta, PageHead } from './ui';
import heroImg from './photos/hero.jpg';
import bandImg from './photos/band.jpg';
import nightstand from './photos/nightstand.jpg';
import macro from './photos/macro-lente.jpg';

/* ---------------- cesta ---------------- */
type Line = { key: string; id: string; color: string; qty: number };
type Cart = { lines: Line[]; open: boolean; count: number; subtotal: number; add: (id: string, color: string) => void; inc: (k: string, d: number) => void; remove: (k: string) => void; setOpen: (b: boolean) => void; bump: number };
const CartCtx = React.createContext<Cart>(null as any);
export const useCart = () => React.useContext(CartCtx);
export function CartProvider({ children }: { children: React.ReactNode }) {
    const [lines, setLines] = React.useState<Line[]>([]);
    const [open, setOpen] = React.useState(false);
    const [bump, setBump] = React.useState(0);
    const add = (id: string, color: string) => {
        const key = `${id}:${color}`;
        setLines((l) => l.some((x) => x.key === key) ? l.map((x) => x.key === key ? { ...x, qty: x.qty + 1 } : x) : [...l, { key, id, color, qty: 1 }]);
        setBump((b) => b + 1); setOpen(true);
    };
    const inc = (k: string, d: number) => setLines((l) => l.map((x) => x.key === k ? { ...x, qty: Math.max(1, x.qty + d) } : x));
    const remove = (k: string) => setLines((l) => l.filter((x) => x.key !== k));
    const count = lines.reduce((s, x) => s + x.qty, 0);
    const subtotal = lines.reduce((s, x) => s + x.qty * (byId(x.id)?.price || 0), 0);
    return <CartCtx.Provider value={{ lines, open, count, subtotal, add, inc, remove, setOpen, bump }}>{children}</CartCtx.Provider>;
}
export function CartButton() {
    const c = useCart();
    return <button type="button" className="mk-cartbtn" aria-label={`Abrir cesta, ${c.count} artículos`} onClick={() => c.setOpen(true)}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 8z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>
        <span key={c.bump} className={`mk-cartcount${c.count ? ' has' : ''}`} data-testid="cart-count">{c.count}</span>
    </button>;
}
export function CartDrawer() {
    const c = useCart();
    return <>
        <div className={`mk-scrim${c.open ? ' on' : ''}`} onClick={() => c.setOpen(false)} />
        <aside className={`mk-drawer${c.open ? ' on' : ''}`} aria-hidden={!c.open} aria-label="Cesta">
            <div className="mk-drawer-h"><h3>Tu cesta <small>({c.count})</small></h3><button type="button" onClick={() => c.setOpen(false)} aria-label="Cerrar">✕</button></div>
            <div className="mk-drawer-b">
                {c.lines.length === 0 && <p className="mk-muted">Tu cesta está vacía. Elige tu primera pieza de la noche.</p>}
                {c.lines.map((l) => { const it = byId(l.id)!; const col = it.colors.find((x) => x.id === l.color)!;
                    return <div className="mk-line" key={l.key}>
                        <img src={col.img} alt={`${it.model}, ${col.name}`} />
                        <div><strong>{it.model}</strong><span>{col.name}</span>
                            <div className="mk-qty"><button type="button" onClick={() => c.inc(l.key, -1)} aria-label="Menos">−</button><b>{l.qty}</b><button type="button" onClick={() => c.inc(l.key, 1)} aria-label="Más">+</button></div></div>
                        <div className="mk-line-r"><b>{eur(it.price * l.qty)}</b><button type="button" className="mk-x" onClick={() => c.remove(l.key)}>Quitar</button></div>
                    </div>; })}
            </div>
            <div className="mk-drawer-f">
                <div className="mk-sub"><span>Subtotal</span><b data-testid="cart-subtotal">{eur(c.subtotal)}</b></div>
                <p className="mk-fine">IVA incluido · envío calculado antes de pagar.</p>
                <button type="button" className="mk-btn mk-btn-primary" disabled style={{ width: '100%' }}>Finalizar compra (apertura en breve)</button>
                <p className="mk-fine">La tienda aún no está abierta: puedes preparar tu cesta, pero todavía no se puede pagar.</p>
            </div>
        </aside>
    </>;
}

/* ---------------- configurador con selector de color ---------------- */
export function Configurator({ item, big }: { item: Item; big?: boolean }) {
    const c = useCart();
    const [ci, setCi] = React.useState(0);
    React.useEffect(() => setCi(0), [item.id]);
    const col = item.colors[ci] || item.colors[0];
    return <div className={`mk-conf${big ? ' is-big' : ''}`}>
        <div className="mk-conf-img">
            {item.colors.map((x, i) => <img key={x.id} src={x.img} alt={`${item.model} en ${x.name}`} className={i === ci ? 'on' : ''} loading="lazy" />)}
            <span className="mk-conf-tag">{item.soon ? 'Próximamente' : col.name}</span>
        </div>
        <div className="mk-conf-info">
            <p className="mk-eyebrow">{item.kind}</p>
            <h3 className="mk-conf-name">{item.model}</h3>
            <p className="mk-conf-tagline">{item.tagline}</p>
            <ul className="mk-list">{item.points.map((p) => <li key={p}>{p}</li>)}</ul>
            {item.colors.length > 1 && <div className="mk-swatches" role="radiogroup" aria-label="Color">
                <span className="mk-sw-l">Color: <b data-testid="color-name">{col.name}</b></span>
                <div>{item.colors.map((x, i) => <button key={x.id} type="button" role="radio" aria-checked={i === ci} aria-label={x.name} className={`mk-sw${i === ci ? ' on' : ''}`} style={{ ['--c' as any]: x.hex }} onClick={() => setCi(i)} />)}</div>
            </div>}
            <div className="mk-conf-buy">
                <span className="mk-conf-price">{item.soon ? '—' : eur(item.price)}</span>
                {item.soon
                    ? <button type="button" className="mk-btn mk-btn-primary" disabled>Próximamente</button>
                    : <button type="button" className="mk-btn mk-btn-primary" onClick={() => c.add(item.id, col.id)}>Añadir a la cesta</button>}
            </div>
            <Link to={`/producto/${item.id}`} className="mk-more">Ver ficha completa →</Link>
        </div>
    </div>;
}

export function Showcase() {
    const ids = ['noctis', 'rubra', 'umbra', 'silencio'];
    const [t, setT] = React.useState(ids[0]);
    const item = byId(t)!;
    return <section className="mk-section" id="modelos"><div className="mk-wrap" data-reveal>
        <p className="mk-eyebrow">Modelos</p>
        <h2>Elige tu pieza.<br /><em>Elige tu color.</em></h2>
        <div className="mk-tabs" role="tablist">{ids.map((i) => <button key={i} type="button" role="tab" aria-selected={t === i} className={t === i ? 'on' : ''} onClick={() => setT(i)}>{byId(i)!.model}</button>)}</div>
        <Configurator item={item} big />
    </div></section>;
}

/* ---------------- mosaico estilo Pinterest ---------------- */
const tiles = [
    { t: 'img', src: nightstand, h: 'tall', cap: 'Tu mesilla, en rojo.' },
    { t: 'item', id: 'noctis' },
    { t: 'q', q: 'Menos luz. Menos ruido. Más noche.' },
    { t: 'img', src: macro, h: 'sq', cap: 'Lente ámbar, montura de acetato.' },
    { t: 'item', id: 'umbra' },
    { t: 'item', id: 'rubra' },
    { t: 'img', src: bandImg, h: 'tall', cap: 'Oscuridad, silencio, descanso.' },
    { t: 'item', id: 'silencio' },
    { t: 'item', id: 'pack' },
];
export function Masonry() {
    const c = useCart();
    return <section className="mk-section mk-alt"><div className="mk-wrap" data-reveal>
        <p className="mk-eyebrow">Inspírate</p>
        <h2>La noche, vista de cerca</h2>
        <div className="mk-masonry">{tiles.map((x: any, i) => {
            if (x.t === 'img') return <figure key={i} className={`mk-tile ${x.h}`} data-reveal style={{ ['--d' as any]: `${(i % 3) * 0.12}s` }}><img src={x.src} alt={x.cap} loading="lazy" /><figcaption>{x.cap}</figcaption></figure>;
            if (x.t === 'q') return <div key={i} className="mk-tile mk-qtile" data-reveal><p>{x.q}</p><span>Mikyra Life · descanso total</span></div>;
            const it = byId(x.id)!;
            return <article key={i} className="mk-tile mk-ptile" data-reveal style={{ ['--d' as any]: `${(i % 3) * 0.12}s` }}>
                <Link to={`/producto/${it.id}`}><img src={it.colors[0].img} alt={`${it.model}`} loading="lazy" /></Link>
                <div><strong>{it.model}</strong><span>{it.kind}</span></div>
                <div className="mk-ptile-b"><b>{it.soon ? 'Próximamente' : eur(it.price)}</b>{!it.soon && <button type="button" onClick={() => c.add(it.id, it.colors[0].id)} aria-label={`Añadir ${it.model}`}>+</button>}</div>
            </article>;
        })}</div>
        <div className="mk-center"><Cta to="/tienda">Ver toda la tienda</Cta></div>
    </div></section>;
}

/* ---------------- tecnología: contadores ---------------- */
function Count({ to, dec = 0, suffix = '' }: { to: number; dec?: number; suffix?: string }) {
    const ref = React.useRef<HTMLSpanElement>(null);
    const [v, setV] = React.useState(0);
    React.useEffect(() => {
        const el = ref.current; if (!el) return;
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return; io.disconnect();
            const t0 = performance.now(); const dur = 1800;
            const step = (t: number) => { const p = Math.min(1, (t - t0) / dur); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
            requestAnimationFrame(step);
        }, { threshold: 0.4 });
        io.observe(el); return () => io.disconnect();
    }, [to]);
    return <span ref={ref}>{v.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec })}{suffix}</span>;
}
export function Tech() {
    const stats = [
        { n: 100, s: ' %', l: 'Oscuridad', d: 'Copas 3D del antifaz Umbra: sin luz sobre los ojos.' },
        { n: 32, s: ' dB', l: 'Silencio', d: 'Valor SNR orientativo de los tapones Silencio.' },
        { n: 3, s: '', l: 'Momentos', d: 'Tarde, antes de acostarte y en la cama.' },
        { n: 3, s: ' años', l: 'Garantía', d: 'Garantía legal en España desde la entrega.' },
    ];
    return <section className="mk-tech"><div className="mk-wrap" data-reveal>
        <p className="mk-eyebrow mk-eyebrow-lt">Tecnología</p>
        <h2>Diseño pensado hasta el último detalle</h2>
        <div className="mk-stats">{stats.map((s) => <div key={s.l} className="mk-stat"><b><Count to={s.n} suffix={s.s} /></b><strong>{s.l}</strong><span>{s.d}</span></div>)}</div>
        <div className="mk-techgrid">{[
            { t: 'Lente ámbar y roja', d: 'Dos tonos pensados para la tarde-noche y para el final del día.' },
            { t: 'Copas 3D', d: 'Espacio para parpadear: el antifaz no toca los ojos.' },
            { t: 'Espuma que se adapta', d: 'Los tapones se amoldan al oído y se guardan en su estuche.' },
        ].map((x, i) => <div key={x.t} className="mk-techcard" data-reveal style={{ ['--d' as any]: `${i * 0.14}s` }}><h3>{x.t}</h3><p>{x.d}</p></div>)}</div>
        <p className="mk-fine">Valores de diseño orientativos, pendientes de confirmar con la ficha técnica del fabricante antes de la apertura. Productos de descanso, no sanitarios.</p>
    </div></section>;
}

/* ---------------- opiniones ---------------- */
const reviews = [
    { n: 'Lucía M.', c: 'Madrid', s: 5, t: 'El antifaz no aprieta nada. Por fin una habitación realmente oscura.', p: 'Umbra 3D' },
    { n: 'Carlos R.', c: 'Valencia', s: 5, t: 'Las Noctis me las pongo al volver a casa y ya es parte de mi rutina de noche.', p: 'Noctis' },
    { n: 'Marta G.', c: 'Sevilla', s: 4, t: 'Los tapones caben en el bolso y me han salvado en dos hoteles.', p: 'Silencio' },
    { n: 'Pablo S.', c: 'Bilbao', s: 5, t: 'Rubra tiene un estilo brutal. Lo del lente rojo gusta a todo el mundo.', p: 'Rubra' },
];
export function Reviews() {
    const [i, setI] = React.useState(0);
    React.useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % reviews.length), 5000); return () => clearInterval(t); }, []);
    return <section className="mk-section"><div className="mk-wrap" data-reveal>
        <p className="mk-eyebrow">Opiniones</p>
        <h2>Lo que dirán de Mikyra</h2>
        <p className="mk-notice">Ejemplos ilustrativos de maqueta. Se sustituirán por opiniones verificadas de clientes reales antes de abrir la tienda.</p>
        <div className="mk-reviews">{reviews.map((r, k) => <figure key={r.n} className={`mk-review${k === i ? ' on' : ''}`} onMouseEnter={() => setI(k)}>
            <div className="mk-stars" aria-label={`${r.s} de 5`}>{'★★★★★'.split('').map((_, j) => <i key={j} className={j < r.s ? 'f' : ''}>★</i>)}</div>
            <blockquote>“{r.t}”</blockquote>
            <figcaption><span className="mk-av">{r.n[0]}</span><div><strong>{r.n}</strong><em>{r.c} · {r.p}</em></div></figcaption>
        </figure>)}</div>
        <div className="mk-dots">{reviews.map((_, k) => <button key={k} type="button" aria-label={`Opinión ${k + 1}`} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}</div>
    </div></section>;
}

export function FinalCta() {
    return <section className="mk-final" style={{ ['--mk-band-img' as any]: `url(${heroImg})` }}><div className="mk-wrap mk-final-in" data-reveal>
        <p className="mk-eyebrow mk-eyebrow-lt">Descanso total</p>
        <h2>Esta noche, <em>apágalo todo.</em></h2>
        <p className="mk-lead" style={{ margin: '0 auto 28px' }}>Gafas, antifaz y tapones. Tu rutina de noche completa desde&nbsp;39&nbsp;€.</p>
        <div className="mk-actions" style={{ justifyContent: 'center' }}><Cta to="/tienda">Entrar en la tienda</Cta><Cta to="/producto/pack" kind="ghost">Ver el pack</Cta></div>
    </div></section>;
}

/* ---------------- hero con parallax ---------------- */
export function Hero() {
    const ref = React.useRef<HTMLElement>(null);
    React.useEffect(() => {
        const el = ref.current; if (!el) return;
        let raf = 0;
        const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
            const y = Math.min(window.scrollY, 1200);
            el.style.setProperty('--py', String(y));
        }); };
        on(); window.addEventListener('scroll', on, { passive: true });
        return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
    }, []);
    const w = (d: number) => ({ ['--d' as any]: `${d}s` });
    return <section className="mk-hero2" ref={ref}>
        <div className="mk-hero2-bg" style={{ backgroundImage: `url(${bandImg})` }} />
        <div className="mk-hero2-shade" />
        <div className="mk-hero2-word" aria-hidden="true">TOTAL</div>
        <div className="mk-wrap mk-hero2-in">
            <div className="mk-hero2-copy">
                <p className="mk-eyebrow mk-eyebrow-lt mk-fadein" style={w(0)}>Mikyra Life · descanso total</p>
                <h1 className="mk-hero2-title">
                    <span className="mk-w" style={w(0.05)}>Descanso</span><br />
                    <em><span className="mk-w" style={w(0.3)}>total.</span></em>
                </h1>
                <p className="mk-lead mk-fadein" style={w(0.7)}>Gafas de noche, luz roja y todo lo que tu noche necesita. Una marca para apagar el día de verdad.</p>
                <div className="mk-actions mk-fadein" style={w(0.9)}><Cta to="/tienda">Comprar ahora</Cta><a href="#modelos" className="mk-btn mk-btn-ghost">Elegir modelo</a></div>
            </div>
            <div className="mk-hero2-stack" aria-hidden="false">
                <img className="mk-float f1" src={heroImg} alt="Dormitorio de noche con lámpara de luz roja" />
                <img className="mk-float f2" src={byId('rubra')!.colors[0].img} alt="Gafas Rubra con lente rojo" />
                <img className="mk-float f3" src={byId('noctis')!.colors[1].img} alt="Gafas Noctis granate" />
                <div className="mk-float f4"><strong>Rubra</strong>Lente rojo · 29 €</div>
            </div>
        </div>
        <div className="mk-scrollcue" aria-hidden="true"><span /></div>
    </section>;
}

/* ---------------- tienda y ficha ---------------- */
export function Shop() {
    const [f, setF] = React.useState('todo');
    const cats = [['todo', 'Todo'], ['gafas', 'Gafas'], ['antifaces', 'Antifaces'], ['tapones', 'Tapones'], ['packs', 'Packs'], ['luz', 'Luz roja']];
    const c = useCart();
    const list = catalog.filter((x) => f === 'todo' || x.cat === f);
    return <>
        <PageHead eyebrow="Tienda" title="Todo para tu noche" lead="Gafas de noche, antifaz, tapones y el pack completo." />
        <section className="mk-section"><div className="mk-wrap">
            <div className="mk-tabs">{cats.map(([k, l]) => <button key={k} type="button" className={f === k ? 'on' : ''} onClick={() => setF(k)}>{l}</button>)}</div>
            <div className="mk-masonry mk-shopgrid">{list.map((it) => <article key={it.id} className="mk-tile mk-ptile is-big">
                <Link to={`/producto/${it.id}`}><img src={it.colors[0].img} alt={it.model} loading="lazy" /></Link>
                <div><strong>{it.model}</strong><span>{it.kind}</span></div>
                {it.colors.length > 1 && <div className="mk-dotsw">{it.colors.map((x) => <i key={x.id} style={{ background: x.hex }} title={x.name} />)}</div>}
                <div className="mk-ptile-b"><b>{it.soon ? 'Próximamente' : eur(it.price)}</b>{!it.soon && <button type="button" onClick={() => c.add(it.id, it.colors[0].id)} aria-label={`Añadir ${it.model}`}>+</button>}</div>
            </article>)}</div>
        </div></section>
    </>;
}
export function Producto() {
    const { id } = useParams();
    const it = byId(id || '');
    if (!it) return <PageHead eyebrow="Tienda" title="Producto no encontrado" lead="Vuelve a la tienda para ver todos los modelos." />;
    const others = catalog.filter((x) => x.id !== it.id && !x.soon).slice(0, 3);
    return <>
        <section className="mk-section mk-pdp"><div className="mk-wrap">
            <p className="mk-crumbs"><Link to="/tienda">Tienda</Link> / {it.model}</p>
            <Configurator item={it} big />
        </div></section>
        <section className="mk-section mk-alt"><div className="mk-wrap" data-reveal>
            <h2>{it.model}: detalles</h2>
            <p className="mk-lead" style={{ maxWidth: 720 }}>{it.desc}</p>
            <div className="mk-incl">{it.specs.map((s, i) => <div key={s.k}><span>{String(i + 1).padStart(2, '0')}</span><strong>{s.v}</strong><em>{s.k}</em></div>)}</div>
            <p className="mk-fine">Producto de descanso, no sanitario. Especificaciones por confirmar con la ficha del fabricante antes de la apertura. 14 días para desistir · 3 años de garantía legal.</p>
        </div></section>
        <section className="mk-section"><div className="mk-wrap" data-reveal>
            <h2>Completa tu noche</h2>
            <div className="mk-cards">{others.map((o) => <Link key={o.id} to={`/producto/${o.id}`} className="mk-card"><img className="mk-art mk-photo" src={o.colors[0].img} alt={o.model} loading="lazy" /><h3>{o.model}</h3><p>{o.kind} · {eur(o.price)}</p></Link>)}</div>
        </div></section>
    </>;
}
