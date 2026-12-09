import React from 'react';
const S = { fill: 'none', stroke: '#1a1416', strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const B = '#a31820';
export function Art({ id }: { id: string }) {
    return <svg viewBox="0 0 240 240" role="img" aria-hidden="true" className="mk-art">
        <circle cx="120" cy="120" r="96" fill="#f6eceb" />
        {id === 'gafas' && <g {...S}>
            <rect x="46" y="98" width="62" height="46" rx="18" fill="#fff" />
            <rect x="132" y="98" width="62" height="46" rx="18" fill="#fff" />
            <path d="M108 114q12-8 24 0" /><path d="M46 112L30 104M194 112l16-8" />
            <path d="M58 110q10-6 24-4" stroke={B} />
        </g>}
        {id === 'antifaz' && <g {...S}>
            <path d="M44 120q0-32 34-32 20 0 42 10 22-10 42-10 34 0 34 32 0 34-34 34-18 0-26-12h-32c-8 12-26 12-26 12-34 0-34-2-34-34z" fill="#1a1416" />
            <path d="M92 156q28 14 56 0" stroke="#fff" strokeWidth="2" />
            <path d="M70 118q8-6 18 0M152 118q8-6 18 0" stroke={B} strokeWidth="3" />
        </g>}
        {id === 'tapones' && <g {...S}>
            <path d="M82 92q0-22 22-22t22 22v52q0 22-22 22t-22-22z" fill="#fff" transform="rotate(-18 104 118)" />
            <path d="M126 106q0-22 22-22t22 22v52q0 22-22 22t-22-22z" fill="#fff" transform="rotate(14 148 132)" />
            <path d="M96 100q6-4 12 0" stroke={B} transform="rotate(-18 104 118)" />
        </g>}
        {id === 'lampara' && <g {...S}>
            <path d="M96 72h48l10 66H86z" fill="#fff" />
            <path d="M104 138h32v34h-32z" fill="#fff" /><path d="M88 176h64" />
            <circle cx="120" cy="104" r="14" fill={B} stroke="none" opacity=".85" />
            <path d="M60 104H48M192 104h-12M72 70l-8-8M168 70l8-8" stroke={B} />
        </g>}
        {id === 'pack' && <g {...S}>
            <rect x="52" y="78" width="136" height="100" rx="8" fill="#fff" />
            <path d="M52 108h136" /><path d="M120 78v100" stroke={B} />
            <circle cx="120" cy="78" r="8" fill={B} stroke="none" />
        </g>}
    </svg>;
}
