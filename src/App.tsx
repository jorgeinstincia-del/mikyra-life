import React from 'react';
import { Link, NavLink, Route, Routes, useLocation } from '@instinct/files';
import logo from './photos/logo-cut.png';
import { guides, steps } from './data';
import { Cta, Faq, PageHead } from './ui';
import { legal } from './legal';
import { CartProvider, CartButton, CartDrawer, Configurator, Shop, Producto } from './shop';
import { EditorialHome } from './editorial';
import { byId } from './catalog';

function Reveal() {
    const { pathname } = useLocation();
    React.useEffect(() => {
        const els = Array.from(document.querySelectorAll('[data-reveal]:not(.is-in)'));
        if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
        const io = new IntersectionObserver((es) => es.forEach((en) => {
            if (en.isIntersecting) { (en.target as HTMLElement).classList.add('is-in'); io.unobserve(en.target); }
        }), { threshold: 0.1 });
        els.forEach((e) => io.observe(e));
        return () => io.disconnect();
    }, [pathname]);
    return null;
}

function ScrollTop() {
    const { pathname } = useLocation();
    React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
    return null;
}

function Header() {
    const [open, setOpen] = React.useState(false);
    return <header className="mk-header">
        <div className="mk-wrap mk-header-in">
            <Link to="/" className="mk-logo" aria-label="Mikyra Life, inicio"><img src={logo} alt="Mikyra Life" /></Link>
            <nav className={`mk-nav${open ? ' is-open' : ''}`} aria-label="Principal" onClick={() => setOpen(false)}>
                <NavLink to="/tienda">Colección</NavLink>
                <NavLink to="/lampara">Luz roja</NavLink>
                <NavLink to="/rutina">La rutina</NavLink>
                <NavLink to="/guia">Guía</NavLink>
                <NavLink to="/contacto">Contacto</NavLink>
                <Link to="/tienda" className="mk-btn mk-btn-primary mk-nav-cta">Ver catálogo</Link>
            </nav>
            <CartButton />
            <button type="button" className="mk-burger" aria-label="Menú" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
        </div>
    </header>;
}

function Gracias() {
    return <><PageHead eyebrow="Estado de la tienda" title="No se ha hecho ningún pedido" lead="La tienda está en preparación y todavía no acepta compras." /><div className="mk-wrap mk-section"><Cta to="/tienda">Explorar el catálogo</Cta></div></>;
}

function Footer() {
    return <footer className="mk-footer">
        <div className="mk-wrap mk-foot-grid">
            <div>
                <img src={logo} alt="Mikyra Life" className="mk-foot-logo" />
                <p className="mk-muted">Gafas de noche, luz roja ambiental y pequeños gestos para el final del día. Colección en preparación.</p>
            </div>
            <div><h4>Colección</h4><Link to="/pack">El pack</Link><Link to="/rutina">La rutina</Link><Link to="/lampara">Lámpara roja</Link><Link to="/guia">Guía de descanso</Link></div>
            <div><h4>Ayuda</h4><Link to="/envios">Envíos y devoluciones</Link><Link to="/desistimiento">Desistimiento</Link><Link to="/garantia">Garantía legal</Link><Link to="/contacto">Contacto</Link></div>
            <div><h4>Legal</h4><Link to="/aviso">Aviso legal</Link><Link to="/privacidad">Privacidad y cookies</Link><Link to="/terminos">Condiciones de compra</Link></div>
        </div>
        <div className="mk-wrap mk-foot-base">© 2026 Mikyra Life. · Catálogo conceptual. Venta no disponible.</div>
    </footer>;
}

function Pack() {
    const item=byId('pack')!;
    return <><PageHead eyebrow="Colección / Idea de pack" title="Tres ideas, una caja" lead="Exploramos reunir gafas, antifaz y tapones en un solo pack. Aún no está disponible para compra." /><section className="mk-editor-lab"><div className="mk-editor-shell mk-editor-section mk-editor-product"><Configurator item={item} big/></div></section><Faq/></>;
}

function Rutina() {
    return <>
        <PageHead eyebrow="La rutina" title="Tres momentos, una buena noche" lead="Una rutina sencilla que puedes repetir cada día." />
        <section className="mk-section"><div className="mk-wrap mk-steps" data-reveal>
            {steps.map((s) => <div key={s.n} className="mk-step"><span>{s.n}</span><h3>{s.t}</h3><p>{s.d}</p></div>)}
        </div></section>
        <section className="mk-section mk-alt"><div className="mk-wrap" data-reveal>
            <h2>Una noche, hora a hora</h2>
            <div className="mk-timeline">{[
                { h: '−90 min', t: 'Baja las luces', d: 'Luz cálida en casa y tareas de mañana anotadas.' },
                { h: '−60 min', t: 'Baja el brillo', d: 'Si sigues con pantallas, prueba a bajar el brillo.' },
                { h: '−30 min', t: 'Desconecta', d: 'Ducha tibia, lectura en papel o música tranquila.' },
                { h: '0 min', t: 'A la cama', d: 'Móvil lejos, antifaz y tapones, respiración lenta.' },
            ].map((x) => <div key={x.h}><span>{x.h}</span><h3>{x.t}</h3><p>{x.d}</p></div>)}</div>
            <p className="mk-muted">Es un ejemplo para adaptar a ti, no una pauta médica.</p>
        </div></section>
        <section className="mk-section"><div className="mk-wrap mk-narrow" data-reveal>
            <h2>Pequeños hábitos que ayudan</h2>
            <ul className="mk-list">
                <li>Acuéstate y levántate a horas parecidas.</li>
                <li>Baja las luces una hora antes de dormir.</li>
                <li>Deja el móvil fuera de la cama.</li>
                <li>Mantén el dormitorio oscuro, fresco y silencioso.</li>
                <li>Evita comidas pesadas y cafeína a última hora.</li>
            </ul>
            <p className="mk-muted">Consejos generales de bienestar. Si duermes mal de forma continuada, habla con un profesional sanitario.</p>
        </div></section>
        <section className="mk-section mk-alt"><div className="mk-wrap" data-reveal>
            <h2>Sigue leyendo</h2>
            <div className="mk-cards">{guides.map((g) => <Link key={g.slug} to={`/guia/${g.slug}`} className="mk-card mk-guide"><span className="mk-tag">{g.min} min de lectura</span><h3>{g.t}</h3><p>{g.d}</p><span className="mk-more">Leer →</span></Link>)}</div>
            <div className="mk-center"><Cta to="/pack">Ver la idea de pack</Cta></div>
        </div></section>
    </>;
}

function Guia() {
    return <>
        <PageHead eyebrow="Guía de descanso" title="Ideas sencillas para dormir mejor cada noche" lead="Consejos generales de bienestar, escritos sin tecnicismos." />
        <section className="mk-section"><div className="mk-wrap" data-reveal>
            <div className="mk-cards">{guides.map((g) => <Link key={g.slug} to={`/guia/${g.slug}`} className="mk-card mk-guide"><span className="mk-tag">{g.min} min de lectura</span><h3>{g.t}</h3><p>{g.d}</p><span className="mk-more">Leer →</span></Link>)}</div>
            <p className="mk-muted mk-center">Contenido informativo. No sustituye el consejo de un profesional sanitario.</p>
        </div></section>
    </>;
}

function Articulo({ slug }: { slug: string }) {
    const g = guides.find((x) => x.slug === slug)!;
    return <>
        <PageHead eyebrow={`Guía de descanso · ${g.min} min`} title={g.t} lead={g.d} />
        <section className="mk-section"><div className="mk-wrap mk-narrow mk-prose">
            {g.body.map((p) => <p key={p}>{p}</p>)}
            <p className="mk-muted">Consejos generales de bienestar. Si duermes mal de forma continuada, consulta a un profesional sanitario.</p>
            <div className="mk-actions"><Cta to="/guia" kind="ghost">Más guías</Cta><Cta to="/pack">Ver el pack</Cta></div>
        </div></section>
    </>;
}

function Lampara() {
    return <><PageHead eyebrow="Colección / Brasa" title="Luz roja para la mesilla" lead="Un concepto para imaginar el ambiente al final del día. La lámpara no está a la venta." />
    <section className="mk-editor-lab"><div className="mk-editor-shell mk-editor-section mk-editor-product"><Configurator item={byId('brasa')!} big /></div></section>
    <section className="mk-editor-paper"><div className="mk-editor-shell mk-editor-section"><p className="mk-editor-kicker">Antes de abrir</p><h2>Falta confirmar el modelo.</h2><p>Antes de ofrecer una lámpara tenemos que identificar el modelo y revisar su documentación, el marcado CE aplicable y las instrucciones de uso.</p><Link className="mk-editor-text" to="/tienda">Ver la colección ↗</Link></div></section></>;
}

function Nosotros() {
    return <><PageHead eyebrow="La marca" title="Una colección para otra hora" lead="Mikyra Life parte de una idea: dedicarle tiempo al momento en que acaba el día." />
    <section className="mk-editor-paper"><div className="mk-editor-shell mk-editor-section"><h2>Empezamos por la noche.</h2><p>Estamos preparando una colección pequeña: gafas de noche, luz roja ambiental, antifaces y tapones. No hay venta activa. Las fotos del catálogo son imágenes de concepto.</p><Link className="mk-editor-text" to="/rutina">Ver el ritual ↗</Link></div></section></>;
}
function Contacto() {
    return <><PageHead eyebrow="Contacto" title="El canal de contacto está en preparación" lead="Todavía no aceptamos pedidos ni recogemos datos desde esta web." /><Faq/></>;
}

function Legal({ id }: { id: string }) {
    const l = legal[id];
    return <>
        <PageHead eyebrow="Borrador · tienda sin abrir" title={l.title} lead={l.intro} />
        <section className="mk-section"><div className="mk-wrap mk-narrow mk-prose"><p>Texto en preparación. Esta web aún no acepta pedidos.</p>{l.body}</div></section>
    </>;
}

export function App() {
    return <CartProvider><div className="mk-site">
        <ScrollTop />
        <Reveal />
        <Header />
        <main>
            <Routes>
                <Route path="/" element={<EditorialHome />} />
                <Route path="/tienda" element={<Shop />} />
                <Route path="/producto/:id" element={<Producto />} />
                <Route path="/pack" element={<Pack />} />
                <Route path="/rutina" element={<Rutina />} />
                <Route path="/lampara" element={<Lampara />} />
                <Route path="/nosotros" element={<Nosotros />} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="/gracias" element={<Gracias />} />
                <Route path="/guia" element={<Guia />} />
                <Route path="/guia/horario" element={<Articulo slug="horario" />} />
                <Route path="/guia/dormitorio" element={<Articulo slug="dormitorio" />} />
                <Route path="/guia/noche" element={<Articulo slug="noche" />} />
                <Route path="/desistimiento" element={<Legal id="desistimiento" />} />
                <Route path="/garantia" element={<Legal id="garantia" />} />
                <Route path="/envios" element={<Legal id="envios" />} />
                <Route path="/aviso" element={<Legal id="aviso" />} />
                <Route path="/privacidad" element={<Legal id="privacidad" />} />
                <Route path="/terminos" element={<Legal id="terminos" />} />
                <Route path="*" element={<EditorialHome />} />
            </Routes>
        </main>
        <Footer />
        <CartDrawer />
    </div></CartProvider>;
}
