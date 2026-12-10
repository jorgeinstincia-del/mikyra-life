import gafas from './photos/ed-gafas.webp';
import gafasGranate from './photos/gafas-granate.jpg';
import gafasHumo from './photos/gafas-humo.jpg';
import rubraNegro from './photos/rubra-negro.jpg';
import rubraGranate from './photos/rubra-granate.jpg';
import antifaz from './photos/ed-antifaz.webp';
import umbraGranate from './photos/umbra-granate.jpg';
import umbraGris from './photos/umbra-gris.jpg';
import tapones from './photos/ed-tapones.webp';
import pack from './photos/pack.jpg';
import lampara from './photos/ed-luz.webp';

export type Color = { id: string; name: string; hex: string; img: string };
export type Item = { id:string; cat:string; model:string; kind:string; tagline:string; desc:string; colors:Color[] };
export const catalog: Item[] = [
    { id:'noctis', cat:'gafas', model:'Noctis', kind:'Gafas de lente ámbar', tagline:'Una montura para marcar el paso a la noche.', desc:'Exploramos una silueta sobria con lente ámbar. El material y las características de las lentes aún están por confirmar.', colors:[{id:'negro',name:'Negro',hex:'#201618',img:gafas},{id:'granate',name:'Granate',hex:'#7b1426',img:gafasGranate},{id:'humo',name:'Humo',hex:'#8d8a8e',img:gafasHumo}] },
    { id:'brasa', cat:'luz', model:'Brasa', kind:'Luz roja ambiental', tagline:'Una pieza para imaginar otro ambiente en la mesilla.', desc:'Concepto de luz ambiental roja. El modelo y su documentación de conformidad están pendientes.', colors:[{id:'rojo',name:'Rojo',hex:'#d4314f',img:lampara}] },
    { id:'rubra', cat:'gafas', model:'Rubra', kind:'Gafas de lente roja', tagline:'Una lente roja para el último tramo del día.', desc:'Una propuesta visual de contraste entre lente roja y montura oscura. No hay datos confirmados de filtrado.', colors:[{id:'negro',name:'Negro',hex:'#201618',img:rubraNegro},{id:'granate',name:'Granate',hex:'#7b1426',img:rubraGranate}] },
    { id:'umbra', cat:'antifaces', model:'Umbra 3D', kind:'Antifaz de noche', tagline:'El último gesto antes de apagar.', desc:'Estudio de un antifaz acolchado. El ajuste, los materiales y el diseño definitivo aún no se han confirmado.', colors:[{id:'negro',name:'Negro',hex:'#201618',img:antifaz},{id:'granate',name:'Granate',hex:'#7b1426',img:umbraGranate},{id:'gris',name:'Gris piedra',hex:'#a39da0',img:umbraGris}] },
    { id:'silencio', cat:'tapones', model:'Silencio', kind:'Tapones', tagline:'Una propuesta para el momento de acostarte.', desc:'Concepto de tapones con un estuche compacto. Aún no se han confirmado el material ni la atenuación acústica.', colors:[{id:'grafito',name:'Grafito',hex:'#30292b',img:tapones}] },
    { id:'pack', cat:'packs', model:'Pack Mikyra Night', kind:'Idea de pack nocturno', tagline:'Tres ideas de la colección, en una caja.', desc:'Exploramos un pack de gafas, antifaz y tapones. El contenido, el embalaje y el precio definitivos están por confirmar.', colors:[{id:'caja',name:'Caja negra',hex:'#201618',img:pack}] },
];
export const byId=(id:string)=>catalog.find(it=>it.id===id);
