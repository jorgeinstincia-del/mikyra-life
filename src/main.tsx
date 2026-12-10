import React from 'react';
import { createRoot } from 'react-dom/client';
import { FileRouter } from '@instinct/files';
import { App } from './App';
import './style.css';
import './editorial.css';

createRoot(document.getElementById('root')!).render(<FileRouter><App /></FileRouter>);

// Scroll-reveal: fade+rise sections as they enter the viewport
const seen = new WeakSet<Element>();
const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('mk-in'); io.unobserve(e.target); }
}, { threshold: 0.08 });
function scan(root: ParentNode) {
    root.querySelectorAll('.mk-hero, .mk-section, .mk-band, .mk-pagehead').forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        el.classList.add('mk-reveal');
        io.observe(el);
    });
}
scan(document);
new MutationObserver((muts) => { for (const m of muts) m.addedNodes.forEach((n) => { if (n instanceof Element) scan(n); }); })
    .observe(document.getElementById('root')!, { childList: true, subtree: true });
