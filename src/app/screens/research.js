/** The research on the surface of a planet. */
import { RESEARCH } from '../../scene/world/constants.js';
import { palette } from '../../ui/toolkit.js';
import { renderer, ui, world } from '../core/context.js';
import { state } from '../core/state.js';
import { wrapClipText } from '../core/text.js';
import { moduleById, selectIndex } from '../core/units.js';
import { title } from '../frame/title.js';
import { openTheory, route } from '../navigation/routes.js';

export function researchUI() {
    const w = renderer.w,
        h = renderer.h,
        n = RESEARCH[state.node],
        mobile = w < 850;
    title(
        'RETE DELLA RICERCA',
        'LE CONOSCENZE SI COLLEGANO',
        'I legami descrivono connessioni concettuali, non prerequisiti completati o blocchi di accesso.'
    );
    const px = mobile ? 18 : w - 350,
        pw = mobile ? w - 36 : 316,
        py = mobile ? h - 295 : 250,
        ph = mobile ? 211 : 365;
    ui.panel(px, py, pw, ph, palette.cyan, 0.78);
    ui.tag('NODO ' + String(state.node + 1).padStart(2, '0'), px + 18, py + 20);
    wrapClipText(n.label, px + 18, py + 53, pw - 36, 'sub', palette.pale, 2);
    const m = moduleById(n.module);
    const available = n.lab || n.module === 'gaia' || m?.status !== 'planned';
    wrapClipText(
        n.lab
            ? 'Laboratorio interattivo con modello dichiarato.'
            : n.module === 'gaia'
              ? 'Dossier trasversale Gaia. Lezioni, ipotesi e limiti del modello.'
              : m?.description || '',
        px + 18,
        py + 113,
        pw - 36,
        'body',
        palette.muted,
        mobile ? 2 : 5
    );
    if (!mobile)
        ui.text(
            available ? 'PERCORSO DISPONIBILE' : 'CONTENUTI IN PREPARAZIONE',
            px + 18,
            py + 270,
            'micro',
            palette.lime
        );
    ui.button(
        'open-node',
        'ESPLORA IL COLLEGAMENTO',
        px + 16,
        py + ph - 54,
        pw - 32,
        39,
        () => {
            if (n.lab) route('lab', { lab: n.lab });
            else if (n.module === 'gaia') openTheory('gaia', n.section || 0);
            else if (m) {
                selectIndex(m.planetIndex);
                openTheory(m.id);
            }
        },
        { active: true }
    );
    for (const p of world.projections) {
        if (p.x > 45 && p.x < px - 20 && p.y > 235 && p.y < h - 80) {
            ui.text(
                RESEARCH[p.index].label,
                p.x,
                p.y + 17,
                'micro',
                p.index === state.node ? palette.pale : palette.muted,
                {
                    align: 'center'
                }
            );
        }
    }
    ui.button(
        'node-prev',
        '◂',
        35,
        h - 84,
        44,
        34,
        () => (state.node = (state.node + RESEARCH.length - 1) % RESEARCH.length)
    );
    ui.button('node-next', '▸', 87, h - 84, 44, 34, () => (state.node = (state.node + 1) % RESEARCH.length));
    ui.text(state.node + 1 + ' / ' + RESEARCH.length + ' NODI', 145, h - 74, 'micro', palette.muted);
}
