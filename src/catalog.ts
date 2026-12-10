import gafas from './photos/gafas.jpg';
import gafasGranate from './photos/gafas-granate.jpg';
import gafasHumo from './photos/gafas-humo.jpg';
import rubraNegro from './photos/rubra-negro.jpg';
import rubraGranate from './photos/rubra-granate.jpg';
import antifaz from './photos/antifaz.jpg';
import umbraGranate from './photos/umbra-granate.jpg';
import umbraGris from './photos/umbra-gris.jpg';
import tapones from './photos/tapones.jpg';
import pack from './photos/pack.jpg';
import lampara from './photos/lampara.jpg';

export type Color = { id: string; name: string; hex: string; img: string };
export type Item = {
    id: string; cat: 'gafas' | 'antifaces' | 'tapones' | 'packs' | 'luz'; model: string; kind: string; price: number;
    tagline: string; desc: string; points: string[]; colors: Color[]; soon?: boolean;
    specs: { k: string; v: string }[];
};
export const eur = (n: number) => `${n.toLocaleString('es-ES', { minimumFractionDigits: n % 1 ? 2 : 0 })} €`;

export const catalog: Item[] = [
    { id: 'noctis', cat: 'gafas', model: 'Noctis', kind: 'Gafas de noche · lente ámbar', price: 24,
      tagline: 'Para cuando se apagan las luces y se encienden las pantallas.',
      desc: 'Montura ligera de acetato y lente ámbar pensada para las horas de pantallas de la tarde-noche. Se ponen al atardecer y marcan el inicio de tu rutina.',
      points: ['Lente ámbar para la tarde-noche', 'Montura ligera de acetato', 'Funda y paño de limpieza'],
      colors: [{ id: 'negro', name: 'Negro mate', hex: '#141114', img: gafas }, { id: 'granate', name: 'Granate', hex: '#7b1426', img: gafasGranate }, { id: 'humo', name: 'Humo', hex: '#8d8a8e', img: gafasHumo }],
      specs: [{ k: 'Lente', v: 'Ámbar' }, { k: 'Montura', v: 'Acetato' }, { k: 'Uso', v: 'En casa, tarde-noche' }] },
    { id: 'rubra', cat: 'gafas', model: 'Rubra', kind: 'Gafas de noche · lente rojo', price: 29,
      tagline: 'La luz roja, hecha gafas. Para el último tramo del día.',
      desc: 'Lente rojo intenso y montura de acetato. Pensadas para las últimas horas en casa, con luz baja y ritmo lento. Una pieza con carácter dentro de tu ritual de noche.',
      points: ['Lente rojo para la noche en casa', 'Montura de acetato pulido', 'Funda rígida incluida'],
      colors: [{ id: 'negro', name: 'Negro mate', hex: '#141114', img: rubraNegro }, { id: 'granate', name: 'Granate', hex: '#7b1426', img: rubraGranate }],
      specs: [{ k: 'Lente', v: 'Rojo' }, { k: 'Montura', v: 'Acetato' }, { k: 'Uso', v: 'En casa, noche' }] },
    { id: 'umbra', cat: 'antifaces', model: 'Umbra 3D', kind: 'Antifaz de copas 3D', price: 16,
      tagline: 'Oscuridad total, sin presión sobre los ojos.',
      desc: 'Copas moldeadas que dejan espacio para parpadear y bloquean la luz de la calle, del pasillo o del amanecer. Tejido suave y banda ajustable.',
      points: ['Copas 3D sin presión', 'Banda elástica ajustable', 'Tejido suave, lavable a mano'],
      colors: [{ id: 'negro', name: 'Negro', hex: '#141114', img: antifaz }, { id: 'granate', name: 'Granate', hex: '#7b1426', img: umbraGranate }, { id: 'gris', name: 'Gris piedra', hex: '#a39da0', img: umbraGris }],
      specs: [{ k: 'Forma', v: 'Copas 3D' }, { k: 'Banda', v: 'Ajustable' }, { k: 'Lavado', v: 'A mano' }] },
    { id: 'silencio', cat: 'tapones', model: 'Silencio', kind: 'Tapones de espuma con estuche', price: 9,
      tagline: 'Menos ruido de fondo, en casa o de viaje.',
      desc: 'Espuma blanda que se adapta al oído y reduce el ruido ambiente. Vienen en un estuche negro con mosquetón para llevarlos siempre contigo.',
      points: ['Espuma blanda que se adapta', 'Estuche con mosquetón', 'Pensados para dormir y viajar'],
      colors: [{ id: 'naranja', name: 'Naranja', hex: '#e8873a', img: tapones }],
      specs: [{ k: 'Material', v: 'Espuma' }, { k: 'Estuche', v: 'Incluido' }, { k: 'Uso', v: 'Personal' }] },
    { id: 'pack', cat: 'packs', model: 'Pack Mikyra Night', kind: 'Gafas + antifaz + tapones', price: 39,
      tagline: 'Tu rutina de noche completa, en una caja para regalar o regalarte.',
      desc: 'Gafas de noche, antifaz 3D y tapones de espuma con estuche, en una caja Mikyra Life con lazo granate.',
      points: ['3 básicos de la noche', 'Caja de regalo con lazo', 'Envío incluido'],
      colors: [{ id: 'caja', name: 'Caja negra', hex: '#141114', img: pack }],
      specs: [{ k: 'Incluye', v: '3 piezas' }, { k: 'Caja', v: 'De regalo' }, { k: 'Envío', v: 'Incluido' }] },
    { id: 'brasa', cat: 'luz', model: 'Brasa', kind: 'Lámpara de luz roja', price: 0, soon: true,
      tagline: 'Una luz roja tenue para la mesilla. Próximamente.',
      desc: 'Lámpara de mesilla con luz roja cálida. Solo la lanzaremos cuando tengamos la declaración de conformidad UE y el marcado CE del fabricante.',
      points: ['Luz roja cálida y tenue', 'Formato mesilla', 'Pendiente de marcado CE'],
      colors: [{ id: 'rojo', name: 'Rojo', hex: '#d4314f', img: lampara }],
      specs: [{ k: 'Luz', v: 'Roja' }, { k: 'Formato', v: 'Mesilla' }, { k: 'Estado', v: 'Pendiente CE' }] },
];
export const byId = (id: string) => catalog.find((x) => x.id === id);
