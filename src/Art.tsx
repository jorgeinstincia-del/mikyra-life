import React from 'react';
import gafas from './photos/gafas.jpg';
import antifaz from './photos/antifaz.jpg';
import tapones from './photos/tapones.jpg';
import lampara from './photos/lampara.jpg';
import hero from './photos/hero.jpg';
import band from './photos/band.jpg';
import pack from './photos/pack.jpg';

const photos: Record<string, { src: string; alt: string }> = {
    gafas: { src: gafas, alt: 'Gafas de noche ámbar con montura negra sobre pizarra' },
    antifaz: { src: antifaz, alt: 'Antifaz 3D negro sobre tela de seda oscura' },
    tapones: { src: tapones, alt: 'Tapones de espuma con su estuche negro' },
    lampara: { src: lampara, alt: 'Lámpara de luz roja encendida en una mesilla de noche' },
    hero: { src: hero, alt: 'Dormitorio de noche iluminado por una lámpara de luz roja' },
    band: { src: band, alt: 'Persona durmiendo en un dormitorio a oscuras con luz roja tenue' },
    pack: { src: pack, alt: 'Caja del pack Mikyra Night con gafas, antifaz y tapones' },
};

const S = { fill: 'none', stroke: '#1a1416', strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const B = '#a31820';

export function Art({ id }: { id: string }) {
    const p = photos[id];
    if (p) return <img src={p.src} alt={p.alt} loading="lazy" className="mk-art mk-photo" />;
    return <svg viewBox="0 0 240 240" role="img" aria-hidden="true" className="mk-art">
        <circle cx="120" cy="120" r="96" fill="#f6eceb" />
        <g {...S}>
            <rect x="52" y="78" width="136" height="100" rx="8" fill="#fff" />
            <path d="M52 108h136" /><path d="M120 78v100" stroke={B} />
            <circle cx="120" cy="78" r="8" fill={B} stroke="none" />
        </g>
    </svg>;
}
