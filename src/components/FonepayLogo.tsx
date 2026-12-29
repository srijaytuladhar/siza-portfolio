import React from 'react';

// Pixel-art take on the Fonepay wordmark: each '#' is one pixel.
const F = ['.###', '##..', '####', '##..', '##..', '##..', '##..', '##..', '##..'];
const O = ['.###.', '##.##', '##.##', '##.##', '##.##', '##.##', '.###.'];
const N = ['####.', '##.##', '##.##', '##.##', '##.##', '##.##', '##.##'];
const E = ['.###.', '##.##', '##.##', '#####', '##...', '##..#', '.###.'];
const P = ['####.', '##.##', '##.##', '##.##', '##.##', '##.##', '####.', '##...', '##...'];
const A = ['.###.', '...##', '.####', '##.##', '##.##', '##.##', '.####'];
const Y = ['##.##', '##.##', '##.##', '##.##', '##.##', '##.##', '.####', '...##', '###..'];
const SIGNAL = ['##..', '..#.', '#..#', '.#.#'];

type Glyph = [string[], number, number];

const toPath = (glyphs: Glyph[]) =>
    glyphs
        .flatMap(([rows, x, y]) =>
            rows.flatMap((row, dy) =>
                [...row].map((cell, dx) => (cell === '#' ? `M${x + dx} ${y + dy}h1v1h-1z` : ''))
            )
        )
        .join('');

// "fone" and the signal arcs sit on the red badge; "pay" sits on the page.
const FONE = toPath([[F, 2, 4], [O, 7, 6], [N, 13, 6], [E, 19, 6], [SIGNAL, 22, 1]]);
const PAY = toPath([[P, 30, 6], [A, 36, 6], [Y, 42, 6]]);

const FonepayLogo = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 48 16" role="img" aria-label="Fonepay" shapeRendering="crispEdges" className={`text-foreground ${className ?? ''}`}>
        {/* Red badge with notched corners */}
        <path fill="#d2232a" d="M1 0h26v1h1v14h-1v1H1v-1H0V1h1z" />
        <path fill="#fff" d={FONE} />
        <path fill="currentColor" d={PAY} />
    </svg>
);

export default FonepayLogo;
