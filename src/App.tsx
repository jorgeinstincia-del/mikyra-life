import React from 'react';
import { Link, NavLink, Route, Routes, useLocation } from '@instinct/files';
import logo from './photos/logo.png';
import packImg from './photos/pack.jpg';
import bandImg from './photos/band.jpg';
import { benefits, guides, products, steps } from './data';
import { Cta, Faq, Launch, PageHead, Trust } from './ui';
import { Art } from './Art';
import { legal } from './legal';

// Cuando Jorge conecte Stripe, pegar aquí el Payment Link del pack y la tienda queda abierta.
const STRIPE_PAYMENT_LINK = '';
const PACK_PRICE = '39 €';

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

// Parallax sutil en la foto del hero (se mueve más lento que el scroll)
function Parallax() {
    const { pathname } = useLocation();
    React.useEffect(() => {
        const el = document.querySelector('.mk-hero-art') as HTMLElement | null;
        if (!el) return;
        let raf = 0;
        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const y = Math.min(window.scrollY, 800);
                el.style.transform = `translateY(${y * 0.12}px)`;
            });
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
    }, [pathname]);
    return null;
}

function Header() {
    const [open, setOpen] = React.useState(false);
    return <header className="mk-header">
        <div className="mk-wrap mk-header-in">
            <Link to="/" className="mk-logo" aria-label="Mikyra Life, inicio"><img src={logo} alt="Mikyra Life" /></Link>
            <nav className={`mk-nav${open ? ' is-open' : ''}`} aria-label="Principal" onClick={() => setOpen(false)}>
                <NavLink to="/pack">El pack</NavLink>
                <NavLink to="/rutina">La rutina</NavLink>
                <NavLink to="/guia">Guía</NavLink>
                <NavLink to="/lampara">Lámpara roja</NavLink>
                <NavLink to="/nosotros">Nosotros</NavLink>
                <NavLink to="/contacto">Contacto</NavLink>
                <Link to="/pack" className="mk-btn mk-btn-primary mk-nav-cta">Quiero el pack</Link>
            </nav>
            <button type="button" className="mk-burger" aria-label="Menú" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
        </div>
    </header>;
}

function BuyBox() {
    const live = !!STRIPE_PAYMENT_LINK;
    return <section className="mk-section mk-alt"><div className="mk-wrap mk-narrow" data-reveal>
        <div className="mk-buy" data-reveal>
            <img src={packImg} alt="El pack Mikyra Night: caja con gafas de noche, antifaz 3D y tapones" className="mk-buy-photo" loading="lazy" />
            <p className="mk-eyebrow">Pack Mikyra Night</p>
            <p className="mk-buy-price">{PACK_PRICE}<span> IVA incluido</span></p>
            <p className="mk-muted">Gafas de noche, antifaz 3D y tapones de espuma. Envío a España incluido. Pago seguro con tarjeta (Stripe).</p>
            {live
                ? <a className="mk-btn mk-btn-primary" href={STRIPE_PAYMENT_LINK} target="_blank" rel="noopener">Comprar el pack — {PACK_PRICE}</a>
                : <button type="button" className="mk-btn mk-btn-primary" disabled>Comprar el pack — {PACK_PRICE} (apertura en breve)</button>}
            <p className="mk-muted mk-buy-note">14 días para desistir · 3 años de garantía legal · Sin promesas médicas</p>
        </div>
    </div></section>;
}

function Gracias() {
    return <>
        <PageHead eyebrow="Pedido recibido" title="Gracias por tu compra" lead="Tu pack Mikyra Night está en marcha." />
        <section className="mk-section"><div className="mk-wrap mk-narrow" data-reveal>
            <ul className="mk-list">
                <li>Recibirás el justante de pago de Stripe en tu email.</li>
                <li>Preparamos el envío y te avisamos con el seguimiento.</li>
                <li>¿Dudas con tu pedido? Escríbenos desde <Link to="/contacto">contacto</Link>.</li>
            </ul>
        </div></section>
    </>;
}

function Footer() {
    return <footer className="mk-footer">
        <div className="mk-wrap mk-foot-grid">
            <div>
                <img src={logo} alt="Mikyra Life" className="mk-foot-logo" />
                <p className="mk-muted">Rutinas de noche para descansar mejor. Diseñado para el día a día, sin promesas médicas.</p>
            </div>
            <div><h4>Tienda</h4><Link to="/pack">El pack</Link><Link to="/rutina">La rutina</Link><Link to="/lampara">Lámpara roja</Link><Link to="/guia">Guía de descanso</Link></div>
            <div><h4>Ayuda</h4><Link to="/envios">Envíos y devoluciones</Link><Link to="/desistimiento">Desistimiento</Link><Link to="/garantia">Garantía legal</Link><Link to="/contacto">Contacto</Link></div>
            <div><h4>Legal</h4><Link to="/aviso">Aviso legal</Link><Link to="/privacidad">Privacidad y cookies</Link><Link to="/terminos">Condiciones de compra</Link></div>
        </div>
        <div className="mk-wrap mk-foot-base">© 2026 Mikyra Life.{STRIPE_PAYMENT_LINK ? '' : ' Vista previa: la compra aún no está activa.'}</div>
    </footer>;
}

function Home() {
    return <>
        <section className="mk-hero">
            <div className="mk-wrap mk-hero-in">
                <div data-reveal>
                    <p className="mk-eyebrow">Rutina de descanso</p>
                    <h1>La noche empieza <em>antes de acostarte</em>.</h1>
                    <p className="mk-lead">Tres básicos que marcan el ritmo de tu noche: gafas para la tarde, antifaz y tapones para dormir. En un solo pack.</p>
                    <div className="mk-actions"><Cta to="/pack">Quiero el pack</Cta><Cta to="/rutina" kind="ghost">Ver la rutina</Cta></div>
                    <ul className="mk-ticks"><li>14 días para devolver</li><li>3 años de garantía legal</li><li>Sin promesas médicas</li></ul>
                </div>
                <div className="mk-hero-art" data-reveal style={{ ['--d' as any]: '0.18s' }}><Art id="hero" /><div className="mk-hero-badge"><strong>Pack Mikyra Night</strong>3 básicos para tu noche · 39 €</div></div>
            </div>
        </section>
        <Trust />
        <section className="mk-section">
            <div className="mk-wrap" data-reveal>
                <p className="mk-eyebrow">El pack</p>
                <h2>Todo lo que tu noche necesita, y nada más</h2>
                <div className="mk-cards">
                    {products.map((p, i) => <article key={p.id} className="mk-card" data-reveal style={{ ['--d' as any]: `${i * 0.14}s` }}>
                        <Art id={p.id} /><span className="mk-tag">{p.tag}</span><h3>{p.name}</h3><p>{p.short}</p>
                    </article>)}
                </div>
                <div className="mk-center"><Cta to="/pack">Descubre el pack</Cta></div>
            </div>
        </section>
        <section className="mk-section mk-alt">
            <div className="mk-wrap" data-reveal>
                <p className="mk-eyebrow">Cómo funciona</p>
                <h2>Tres momentos, una buena noche</h2>
                <div className="mk-steps">{steps.map((s, i) => <div key={s.n} className="mk-step" data-reveal style={{ ['--d' as any]: `${i * 0.14}s` }}><span>{s.n}</span><h3>{s.t}</h3><p>{s.d}</p></div>)}</div>
                <div className="mk-center"><Cta to="/rutina" kind="ghost">Ver la rutina completa</Cta></div>
            </div>
        </section>
        <section className="mk-section">
            <div className="mk-wrap" data-reveal>
                <p className="mk-eyebrow">Por qué Mikyra Life</p>
                <h2>Pocas cosas, bien elegidas</h2>
                <div className="mk-benefits">{benefits.map((b) => <div key={b.t}><h3>{b.t}</h3><p>{b.d}</p></div>)}</div>
            </div>
        </section>
        <section className="mk-band" style={{ ['--mk-band-img' as any]: `url(${bandImg})` }}>
            <div className="mk-wrap mk-band-in" data-reveal>
                <h2>Menos ruido, menos luz, más calma.</h2>
                <p>Dormir bien es un hábito. Mikyra Life te da las herramientas para repetirlo cada noche.</p>
                <Cta to="/nosotros">Nuestra historia</Cta>
            </div>
        </section>
        <section className="mk-section">
            <div className="mk-wrap mk-split" data-reveal>
                <div><p className="mk-eyebrow">Nuestra promesa</p><h2>Honestos con lo que hacemos</h2>
                    <ul className="mk-list">
                        <li>Productos de descanso, no sanitarios. No curamos nada.</li>
                        <li>Sin reseñas inventadas ni cifras que no podamos demostrar.</li>
                        <li>Si un producto no cumple la normativa, no lo vendemos.</li>
                    </ul>
                    <Cta to="/nosotros" kind="ghost">Conócenos</Cta></div>
                <div className="mk-soft mk-quote"><p>“Descansar bien no debería ser complicado.”</p><span>Mikyra Life</span></div>
            </div>
        </section>
        <section className="mk-section mk-alt">
            <div className="mk-wrap" data-reveal>
                <p className="mk-eyebrow">Guía de descanso</p>
                <h2>Ideas sencillas para tus noches</h2>
                <div className="mk-cards">{guides.map((g) => <Link key={g.slug} to={`/guia/${g.slug}`} className="mk-card mk-guide"><span className="mk-tag">{g.min} min de lectura</span><h3>{g.t}</h3><p>{g.d}</p><span className="mk-more">Leer →</span></Link>)}</div>
            </div>
        </section>
        <section className="mk-section">
            <div className="mk-wrap" data-reveal>
                <p className="mk-eyebrow">Compra con tranquilidad</p>
                <h2>Garantías y envíos</h2>
                <div className="mk-cards">
                    <div className="mk-card"><h3>Devolución</h3><p>14 días naturales para desistir, sin dar explicaciones. Los tapones abiertos no se pueden devolver por higiene.</p><Link to="/desistimiento">Ver condiciones →</Link></div>
                    <div className="mk-card"><h3>Garantía</h3><p>3 años de garantía legal desde la entrega: reparación, sustitución, rebaja o devolución si algo no es conforme.</p><Link to="/garantia">Ver garantía →</Link></div>
                    <div className="mk-card"><h3>Envíos</h3><p>Plazos y costes a la vista antes de pagar. Te avisamos con el seguimiento cuando salga tu pedido.</p><Link to="/envios">Ver envíos →</Link></div>
                </div>
            </div>
        </section>
        <section className="mk-section mk-split-sec">
            <div className="mk-wrap mk-split" data-reveal>
                <div><p className="mk-eyebrow">Próximamente</p><h2>Una lámpara roja para la hora de leer</h2><p>Estamos preparando una lámpara de luz roja y cálida para tu mesilla. La lanzaremos cuando tenga toda su documentación de conformidad europea lista.</p><Cta to="/lampara" kind="ghost">Saber más</Cta></div>
                <div className="mk-soft"><Art id="lampara" /></div>
            </div>
        </section>
        <Launch />
        <Faq />
    </>;
}

function Pack() {
    return <>
        <PageHead eyebrow="El pack" title="Tu rutina de noche, en una caja" lead="Gafas de noche, antifaz 3D y tapones de espuma. Lo justo para empezar bien." />
        <section className="mk-section"><div className="mk-wrap mk-rows" data-reveal>
            {products.map((p, i) => <article key={p.id} className={`mk-row${i % 2 ? ' is-rev' : ''}`}>
                <div className="mk-soft"><Art id={p.id} /></div>
                <div><span className="mk-tag">{p.tag}</span><h2>{p.name}</h2><p>{p.long}</p>
                    <ul className="mk-list">{p.points.map((x: string) => <li key={x}>{x}</li>)}</ul></div>
            </article>)}
        </div></section>
        <section className="mk-section mk-alt"><div className="mk-wrap" data-reveal>
            <h2>Qué incluye el pack</h2>
            <div className="mk-incl">
                {products.map((p, i) => <div key={p.id} data-reveal style={{ ['--d' as any]: `${i * 0.1}s` }}><span>{String(i + 1).padStart(2, '0')}</span><strong>{p.name}</strong><em>{p.tag}</em></div>)}
                <div data-reveal style={{ ['--d' as any]: '0.3s' }}><span>04</span><strong>Caja Mikyra Life</strong><em>Para regalar o regalarte</em></div>
            </div>
            <p className="mk-muted">Contenido definitivo, materiales y medidas se publicarán en la ficha cuando abra la tienda.</p>
        </div></section>
        <BuyBox />
        <section className="mk-section"><div className="mk-wrap" data-reveal>
            <h2>Para quién es</h2>
            <div className="mk-benefits">{[
                { t: 'Si trabajas con pantallas', d: 'Y te cuesta desconectar al final del día.' },
                { t: 'Si viajas', d: 'Hoteles, trenes y aviones: tu rutina cabe en el bolso.' },
                { t: 'Si duermes con ruido o luz', d: 'Calle, pareja, turnos distintos o amaneceres tempranos.' },
                { t: 'Si buscas un regalo útil', d: 'Un detalle sencillo para alguien que lo merece.' },
            ].map((b) => <div key={b.t}><h3>{b.t}</h3><p>{b.d}</p></div>)}</div>
        </div></section>
        <Launch />
        <section className="mk-section"><div className="mk-wrap mk-narrow" data-reveal>
            <h2>Antes de comprar</h2>
            <ul className="mk-list">
                <li>14 días naturales para desistir, sin explicaciones. <Link to="/desistimiento">Ver condiciones</Link></li>
                <li>3 años de garantía legal desde la entrega. <Link to="/garantia">Ver garantía</Link></li>
                <li>Los tapones, una vez abiertos, no se pueden devolver por higiene.</li>
                <li>Son productos de descanso, no sanitarios.</li>
            </ul>
        </div></section>
        <Faq />
    </>;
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
                { h: '−60 min', t: 'Gafas de noche', d: 'Si sigues con pantallas, póntelas y baja el brillo.' },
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
            <div className="mk-center"><Cta to="/pack">Quiero el pack</Cta></div>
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
        <Launch />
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
    return <>
        <PageHead eyebrow="Próximamente" title="Lámpara de luz roja" lead="Una luz cálida y tenue para el final del día." />
        <section className="mk-section"><div className="mk-wrap mk-split" data-reveal>
            <div className="mk-soft"><Art id="lampara" /></div>
            <div>
                <h2>Todavía no está a la venta</h2>
                <p>Solo la lanzaremos cuando tengamos la declaración de conformidad UE y el marcado CE del fabricante. Es un requisito para vender aparatos eléctricos en Europa y no vamos a saltárnoslo.</p>
                <p className="mk-muted">Mientras tanto, empieza por el pack.</p>
                <Cta to="/pack">Ver el pack</Cta>
            </div>
        </div></section>
        <section className="mk-section mk-alt"><div className="mk-wrap" data-reveal>
            <h2>Qué tiene que cumplir antes de salir</h2>
            <div className="mk-benefits">{[
                { t: 'Marcado CE', d: 'Lo coloca el fabricante para indicar que cumple la normativa europea aplicable.' },
                { t: 'Declaración de conformidad UE', d: 'La pedimos al proveedor y la revisamos antes de vender.' },
                { t: 'Instrucciones en español', d: 'Con las indicaciones de uso y seguridad del producto.' },
            ].map((b) => <div key={b.t}><h3>{b.t}</h3><p>{b.d}</p></div>)}</div>
        </div></section>
        <Launch />
    </>;
}

function Nosotros() {
    return <>
        <PageHead eyebrow="Nosotros" title="Descansar bien no debería ser complicado" lead="Mikyra Life nace para simplificar la noche." />
        <section className="mk-section"><div className="mk-wrap mk-narrow" data-reveal>
            <h2>Nuestra historia</h2>
            <p>Mikyra Life empezó con una idea simple: la mayoría de las noches se mejoran con pequeños gestos repetidos, no con soluciones complicadas. Un poco menos de luz, un poco menos de ruido y un ritual que se repite.</p>
            <p>Por eso elegimos pocos productos, los que de verdad se usan cada noche, y los reunimos en una rutina fácil de seguir.</p>
            <h2>Lo que prometemos</h2>
            <ul className="mk-list">
                <li>Nada de curas milagrosas. Productos de descanso, descritos tal cual son.</li>
                <li>Condiciones claras: 14 días para devolver y 3 años de garantía legal.</li>
                <li>Solo vendemos lo que cumple la normativa europea.</li>
                <li>Sin reseñas inventadas. Cuando tengamos opiniones reales de clientes, las publicaremos tal cual.</li>
            </ul>
        </div></section>
        <section className="mk-section mk-alt"><div className="mk-wrap" data-reveal>
            <h2>Nuestros valores</h2>
            <div className="mk-benefits">{[
                { t: 'Sencillez', d: 'Pocas cosas, bien pensadas.' },
                { t: 'Honestidad', d: 'Decimos lo que hace cada producto y lo que no.' },
                { t: 'Cuidado', d: 'Por tu descanso y por cumplir la ley.' },
            ].map((b) => <div key={b.t}><h3>{b.t}</h3><p>{b.d}</p></div>)}</div>
            <div className="mk-center"><Cta to="/pack">Conoce el pack</Cta></div>
        </div></section>
    </>;
}

function Contacto() {
    return <>
        <PageHead eyebrow="Contacto" title="Hablemos" lead="Dudas sobre el pack, un pedido o la apertura de la tienda." />
        <section className="mk-section"><div className="mk-wrap mk-contact">
            <div>
                <h2>Escríbenos</h2>
                <div className="mk-info"><strong>Email</strong><span>[Pendiente: email de contacto]</span></div>
                <div className="mk-info"><strong>Horario de atención</strong><span>[Pendiente: horario]</span></div>
                <div className="mk-info"><strong>Titular</strong><span>[Pendiente: nombre o razón social y NIF]</span></div>
                <p className="mk-muted">Respondemos por orden de llegada. Para garantías y devoluciones, indica siempre tu número de pedido.</p>
                <p><Link to="/desistimiento">Desistimiento</Link> · <Link to="/garantia">Garantía</Link> · <Link to="/envios">Envíos</Link></p>
            </div>
            <div className="mk-form" aria-disabled="true">
                <h3>Formulario de contacto</h3>
                <label>Nombre<input type="text" disabled /></label>
                <label>Email<input type="email" disabled /></label>
                <label>Motivo<select disabled><option>Consulta sobre el pack</option><option>Un pedido</option><option>Garantía o devolución</option></select></label>
                <label>Mensaje<textarea rows={4} disabled /></label>
                <button type="button" className="mk-btn mk-btn-primary" disabled>Enviar</button>
                <p className="mk-fine">El formulario se activará al abrir la tienda. Hasta entonces, usa el email de contacto cuando esté disponible.</p>
            </div>
        </div></section>
        <Faq />
    </>;
}

function Legal({ id }: { id: string }) {
    const l = legal[id];
    return <>
        <PageHead eyebrow="Información legal" title={l.title} lead={l.intro} />
        <section className="mk-section"><div className="mk-wrap mk-narrow mk-prose">{l.body}</div></section>
    </>;
}

export function App() {
    return <div className="mk-site">
        <ScrollTop />
        <Reveal />
        <Parallax />
        <Header />
        <main>
            <Routes>
                <Route path="/" element={<Home />} />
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
                <Route path="*" element={<Home />} />
            </Routes>
        </main>
        <Footer />
    </div>;
}
