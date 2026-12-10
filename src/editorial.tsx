import React from 'react';
import { Link } from '@instinct/files';
import { byId } from './catalog';
import { Configurator } from './shop';
import twilight from './photos/ed-hero.webp';
import glasses from './photos/ed-gafas.webp';
import lamp from './photos/ed-luz.webp';
import mask from './photos/ed-antifaz.webp';
import earplugs from './photos/ed-tapones.webp';

const labels = ['Gafas de noche','Luz roja ambiental','Antifaces','Tapones','El ritual de la noche'];
const tile = [
    { id: 'noctis', title: 'Gafas de noche', sub: 'El cambio de ritmo', photo: glasses, alt: 'Composición con gafas de lente ámbar sobre fondo granate' },
    { id: 'brasa', title: 'Luz roja ambiental', sub: 'Otra luz para la mesilla', photo: lamp, alt: 'Composición de una lámpara roja en penumbra' },
    { id: 'umbra', title: 'Antifaces', sub: 'Un último gesto', photo: mask, alt: 'Composición de un antifaz oscuro sobre tejido claro' },
    { id: 'silencio', title: 'Tapones', sub: 'Para el momento de acostarte', photo: earplugs, alt: 'Composición de tapones y un estuche oscuro' },
];
const modelIds = ['noctis','rubra','brasa','umbra','silencio'];

function Hero() {
    const image = React.useRef<HTMLImageElement>(null);
    React.useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        let frame = 0;
        const draw = () => {
            if (!image.current) return;
            image.current.style.setProperty('--mk-parallax', reduced.matches ? '0px' : `${Math.round(Math.min(window.scrollY, 750) * .24)}px`);
        };
        const scroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); };
        draw(); window.addEventListener('scroll', scroll, { passive: true }); reduced.addEventListener('change', scroll);
        return () => { window.removeEventListener('scroll', scroll); reduced.removeEventListener('change', scroll); cancelAnimationFrame(frame); };
    }, []);
    return <section className="mk-editor-hero" aria-labelledby="mk-editor-h1">
        <img className="mk-editor-hero-image" src={twilight} alt="" ref={image} fetchPriority="high" />
        <div className="mk-editor-veil" />
        <div className="mk-editor-shell mk-editor-hero-in">
            <p className="mk-editor-kicker"><i /> Mikyra Life / Rutina nocturna</p>
            <h1 id="mk-editor-h1">La noche<br /> es <em>tuya.</em></h1>
            <p className="mk-editor-intro">Gafas de noche, luz roja ambiental, antifaces y tapones. Una colección en preparación para hacer del fin del día un momento tuyo.</p>
            <div className="mk-editor-actions"><Link className="mk-editor-btn" to="/tienda">Explorar el catálogo <span aria-hidden>↗</span></Link><Link className="mk-editor-text" to="/rutina">Ver el ritual <span aria-hidden>↗</span></Link></div>
            <span className="mk-editor-state">Colección en preparación · Venta no disponible</span>
        </div>
        <p className="mk-editor-credit">01 / Escena editorial ilustrativa</p>
        <span className="mk-editor-issue" aria-hidden>01 — La edición noche</span>
    </section>;
}
function Marquee() {
    const [paused, setPaused] = React.useState(false);
    const row = (key: number) => <div className="mk-editor-marquee-row" key={key} aria-hidden={key !== 0 || undefined}>{labels.map(name => <React.Fragment key={name}><span>{name}</span><b aria-hidden>✳</b></React.Fragment>)}</div>;
    return <div className="mk-editor-marquee" data-paused={paused}><div className="mk-editor-marquee-cut">{[0,1,2,3,4].map(row)}</div><button type="button" className="mk-editor-pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Reanudar la marquesina' : 'Pausar la marquesina'}>{paused ? '▶' : 'Ⅱ'}</button></div>;
}
function Mosaic() {
    return <section className="mk-editor-paper" id="coleccion"><div className="mk-editor-shell mk-editor-section">
        <div className="mk-editor-head" data-reveal>
            <div><p className="mk-editor-kicker">01 / La colección</p><h2>Objetos para<br /> <em>otra hora.</em></h2></div>
            <p>Empezamos por la luz y seguimos con los pequeños gestos de cada noche. Las imágenes de esta edición son conceptos, no fotos de los productos definitivos.</p>
        </div>
        <div className="mk-editor-mosaic">{tile.map((t,i) => <Link to={`/producto/${t.id}`} key={t.id} className={`mk-editor-tile mk-editor-tile-${i+1}`} data-reveal>
            <div className="mk-editor-tile-img"><img src={t.photo} alt={t.alt} loading="lazy" /><small>Imagen de concepto</small></div>
            <div className="mk-editor-tile-caption"><div><p>{String(i+1).padStart(2,'0')} / {t.sub}</p><h3>{t.title}</h3></div><span aria-hidden>↗</span></div>
        </Link>)}</div>
    </div></section>;
}
function ModelLab() {
    const [selected,setSelected] = React.useState(modelIds[0]);
    return <section className="mk-editor-lab" id="modelos"><div className="mk-editor-shell mk-editor-section" data-reveal>
        <div className="mk-editor-head"><div><p className="mk-editor-kicker">02 / Estudio de modelos</p><h2>Una idea, <em>varias formas.</em></h2></div><p>Prueba los diseños y los colores de la colección. Son propuestas visuales; todavía no hay modelos ni acabados a la venta.</p></div>
        <div className="mk-editor-tabs" role="group" aria-label="Modelo de concepto">{modelIds.map(id => <button type="button" aria-pressed={selected===id} key={id} onClick={() => setSelected(id)}>{byId(id)!.model}</button>)}</div>
        <Configurator key={selected} item={byId(selected)!} big />
    </div></section>;
}
const rituals = [
    { slot:'Al atardecer', title:'Cierra el día.', copy:'Anota lo que queda para mañana. Elige un punto en el que dar por terminado el día.', img:glasses },
    { slot:'Antes de acostarte', title:'Cambia de luz.', copy:'Prueba a apagar el techo y deja una luz suave. Si te apetece leer, reserva ese momento para una página más.', img:lamp },
    { slot:'Ya en la cama', title:'Haz sitio a la noche.', copy:'Deja el móvil fuera de alcance y prepara el dormitorio como más a gusto estés.', img:mask },
];
function RitualWidget() {
    const [step,setStep] = React.useState(0);
    const current = rituals[step];
    return <section className="mk-editor-paper"><div className="mk-editor-shell mk-editor-section" data-reveal>
        <div className="mk-editor-head"><div><p className="mk-editor-kicker">03 / El ritual</p><h2>Del día a<br /> <em>la noche.</em></h2></div><p>Tres ideas sencillas. Elige un momento para empezar y adáptalo a tu casa y a tu horario.</p></div>
        <div className="mk-editor-ritual">
            <div className="mk-editor-ritual-text">
                <div className="mk-editor-progress" role="group" aria-label="Momentos de la noche">{rituals.map((s,i) => <button key={s.slot} type="button" aria-label={s.slot} aria-pressed={step===i} onClick={() => setStep(i)}>{String(i+1).padStart(2,'0')}</button>)}</div>
                <div aria-live="polite" key={current.slot} className="mk-editor-ritual-copy"><p className="mk-editor-kicker">{current.slot}</p><h3>{current.title}</h3><p>{current.copy}</p></div>
                <Link to="/rutina" className="mk-editor-text">Leer la rutina completa <span aria-hidden>↗</span></Link>
            </div>
            <div className="mk-editor-ritual-photo"><img src={current.img} alt="" loading="lazy" /><small>Imagen de concepto</small></div>
        </div>
    </div></section>;
}
const checks = [
    ['Identificar el modelo', 'Confirmar qué modelo se venderá y publicar fotos que correspondan a ese modelo.'],
    ['Revisar su ficha', 'Comprobar materiales, instrucciones y documentación de seguridad que aplique a cada producto.'],
    ['Cerrar las condiciones de venta', 'Publicar precio, entrega y devoluciones antes de permitir pedidos.'],
];
export function EditorialHome() {
    return <><Hero /><Marquee /><Mosaic /><ModelLab /><RitualWidget />
        <section className="mk-editor-check"><div className="mk-editor-shell mk-editor-section" data-reveal>
            <div className="mk-editor-head"><div><p className="mk-editor-kicker">04 / Antes de abrir</p><h2>Lo que falta<br /> <em>por confirmar.</em></h2></div><p>La tienda aún no acepta pedidos. Esto es lo que queremos tener claro antes de abrirla.</p></div>
            <ol>{checks.map(([title,copy]) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
        </div></section>
        <section className="mk-editor-close"><img src={twilight} alt="" loading="lazy" /><div className="mk-editor-shell" data-reveal><p className="mk-editor-kicker">Mikyra Life</p><h2>Haz de la noche<br /> <em>algo tuyo.</em></h2><Link to="/tienda" className="mk-editor-btn">Explorar el catálogo <span aria-hidden>↗</span></Link><Link to="/guia" className="mk-editor-text">Leer la guía <span aria-hidden>↗</span></Link></div><p className="mk-editor-credit">Escena editorial ilustrativa</p></section>
    </>;
}
