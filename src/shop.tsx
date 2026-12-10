import React from 'react';
import { Link, useParams, useLocation } from '@instinct/files';
import { catalog, byId, Item } from './catalog';
import { PageHead } from './ui';

type Choice = { id: string; color: string };
type Selection = { lines: Choice[]; open: boolean; setOpen: (open:boolean)=>void; add:(ch:Choice)=>void; remove:(ch:Choice)=>void; };
const Selected = React.createContext<Selection>(null!);
const useSelection = () => React.useContext(Selected);
export function CartProvider({children}:{children:React.ReactNode}) {
    const [lines,setLines] = React.useState<Choice[]>([]);
    const [open,setOpen] = React.useState(false);
    const same = (a:Choice,b:Choice) => a.id===b.id && a.color===b.color;
    const add = (ch:Choice) => { setLines(l => l.some(x=>same(x,ch)) ? l : [...l,ch]); setOpen(true); };
    const remove = (ch:Choice) => setLines(l => l.filter(x=>!same(x,ch)));
    return <Selected.Provider value={{lines,open,setOpen,add,remove}}>{children}</Selected.Provider>;
}
export function CartButton() {
    const c = useSelection();
    return <button type="button" className="mk-cartbtn" aria-label={`Abrir selección, ${c.lines.length} conceptos`} onClick={() => c.setOpen(true)}>
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden><path d="M6 4h12v16l-6-4-6 4z"/></svg>
        <span className={`mk-cartcount${c.lines.length?' has':''}`}>{c.lines.length}</span>
    </button>;
}
export function CartDrawer() {
    const c = useSelection();
    const dialog = React.useRef<HTMLDialogElement>(null);
    React.useEffect(() => {
        const el = dialog.current;
        if (c.open && el && !el.open) el.showModal();
        if (!c.open && el?.open) el.close();
    },[c.open]);
    return <dialog className="mk-editor-selection" ref={dialog} onClose={() => c.setOpen(false)} aria-labelledby="mk-selection-title">
        <div className="mk-drawer-h"><h2 id="mk-selection-title">Tu selección <small>({c.lines.length})</small></h2><button type="button" onClick={() => c.setOpen(false)} aria-label="Cerrar selección">✕</button></div>
        <div className="mk-drawer-b">
            <p className="mk-muted">Una lista temporal para comparar conceptos. No es una cesta de compra y no envía tus datos.</p>
            {!c.lines.length && <p>Tu selección está vacía.</p>}
            {c.lines.map(ch=>{const it=byId(ch.id)!;const color=it.colors.find(x=>x.id===ch.color)!;return <div className="mk-line" key={`${ch.id}-${ch.color}`}>
                <img src={color.img} alt="Imagen de concepto"/><div><strong>{it.model}</strong><span>{color.name}</span></div><button type="button" className="mk-x" onClick={()=>c.remove(ch)} aria-label={`Quitar ${it.model}, ${color.name}`}>Quitar</button>
            </div>})}
        </div><div className="mk-editor-selection-foot"><button type="button" className="mk-btn mk-btn-primary" onClick={()=>c.setOpen(false)}>Seguir explorando</button></div>
    </dialog>;
}
export function Configurator({item,big}:{item:Item;big?:boolean}) {
    const c = useSelection();
    const [ci,setCi] = React.useState(0);
    const {pathname} = useLocation();
    const color = item.colors[ci] ?? item.colors[0];
    return <div className={`mk-conf mk-editor-conf${big?' is-big':''}`}>
        <div className="mk-conf-img">
            <img src={color.img} key={color.id} alt={`Concepto ${item.model} en ${color.name}`} className="on" loading="lazy" />
            <span className="mk-conf-tag">Imagen de concepto</span>
        </div>
        <div className="mk-conf-info">
            <p className="mk-eyebrow">{item.kind} / concepto</p>
            <h3 className="mk-conf-name">{item.model}</h3>
            <p className="mk-conf-tagline">{item.tagline}</p><p className="mk-muted">{item.desc}</p>
            {item.colors.length>1 && <div className="mk-swatches"><span className="mk-sw-l">Color del concepto: <b>{color.name}</b></span><div role="group" aria-label="Color del concepto">{item.colors.map((x,i)=><button key={x.id} type="button" aria-pressed={ci===i} aria-label={x.name} className={`mk-sw${ci===i?' on':''}`} style={{['--c' as any]:x.hex}} onClick={()=>setCi(i)}/>)}</div></div>}
            <div className="mk-conf-buy"><button type="button" className="mk-btn mk-btn-primary" onClick={()=>c.add({id:item.id,color:color.id})}>Guardar en mi selección</button></div>
            <p className="mk-fine">Solo durante esta visita. Sin compra ni reserva.</p>
            {pathname!==`/producto/${item.id}` && <Link to={`/producto/${item.id}`} className="mk-more">Ver el concepto ↗</Link>}
        </div>
    </div>;
}
const groups=[['todos','Todo'],['gafas','Gafas'],['luz','Luz roja'],['antifaces','Antifaces'],['tapones','Tapones'],['packs','Pack']];
export function Shop() {
    const [group,setGroup]=React.useState('todos');
    const items=group==='todos'?catalog:catalog.filter(it=>it.cat===group);
    return <><PageHead eyebrow="Mikyra Life / Catálogo conceptual" title="La colección de noche" lead="Explora las ideas de la colección. La venta está pausada: las imágenes son de concepto y los modelos definitivos aún no se han confirmado." />
    <section className="mk-editor-paper" id="modelos"><div className="mk-editor-shell mk-editor-section mk-editor-shop">
        <div className="mk-editor-tabs" role="group" aria-label="Filtrar catálogo">{groups.map(([id,label])=><button key={id} type="button" aria-pressed={group===id} onClick={()=>setGroup(id)}>{label}</button>)}</div>
        <p className="mk-editor-kicker" aria-live="polite">{items.length} {items.length===1?'concepto':'conceptos'}</p>
        <div className="mk-editor-shop-grid">{items.map(it=><Link key={it.id} to={`/producto/${it.id}`} className="mk-editor-tile"><div className="mk-editor-tile-img"><img src={it.colors[0].img} alt={`Imagen conceptual de ${it.kind.toLowerCase()}`} loading="lazy"/><small>Imagen de concepto</small></div><div className="mk-editor-tile-caption"><div><p>{it.kind}</p><h3>{it.model}</h3></div><span aria-hidden>↗</span></div></Link>)}</div>
    </div></section></>;
}
export function Producto() {
    const {id}=useParams();
    const it=byId(id??'');
    if (!it) return <><PageHead eyebrow="Catálogo" title="No encontramos ese concepto" lead="Vuelve al catálogo para ver los modelos."/><div className="mk-wrap mk-section"><Link className="mk-btn mk-btn-primary" to="/tienda">Ver el catálogo</Link></div></>;
    return <><PageHead eyebrow="Ritual de noche / Modelo conceptual" title={it.model} lead={it.kind+' · No disponible para compra.'}/><section className="mk-editor-lab"><div className="mk-editor-shell mk-editor-section mk-editor-product"><Configurator key={it.id} item={it} big/><div className="mk-actions"><Link to="/tienda" className="mk-btn mk-btn-ghost">Volver al catálogo</Link>{it.id==='brasa'&&<Link to="/lampara" className="mk-btn mk-btn-ghost">Estado de la lámpara</Link>}</div></div></section></>;
}
