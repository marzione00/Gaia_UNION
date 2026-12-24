/** PERCORSI: the paths of the units and the thematic paths of the modules. */
import { pathProgress } from '../../moduli/biblioteca.js';
import { clamp, color } from '../../renderer/math.js';
import { palette, theme } from '../../ui/toolkit.js';
import { atlas, education, library, moduleShelf, renderer, ui } from '../core/context.js';
import { signatures } from '../core/input.js';
import { hoursText } from '../core/numbers.js';
import { state } from '../core/state.js';
import { fit, wrapClipText } from '../core/text.js';
import { sectors } from '../core/units.js';
import { MODULE_TINT } from '../exploration/signals.js';
import { dockButton } from '../frame/icons.js';
import { openThematic, route } from '../navigation/routes.js';

export function pathsUI() {
    const w = renderer.w,
        pad = w < 500 ? 14 : 24,
        ww = w - pad * 2,
        mobile = w < 850,
        kind = library ? state.pathsKind || 'unita' : 'unita',
        bw = (ww - 8) / 2,
        n = library?.paths?.length;
    [
        ['unita', mobile ? 'DELLE UNITÀ' : `PERCORSI DELLE UNITÀ · ${education.bundle.paths.length}`],
        ['tematici', mobile ? 'TEMATICI' : `PERCORSI TEMATICI DEI MODULI${n ? ' · ' + n : ''}`]
    ].forEach(([k, label], i) => {
        ui.button(
            'paths-kind-' + k,
            label,
            pad + i * (bw + 8),
            104,
            bw,
            36,
            () => {
                state.pathsKind = k;
                state.pathsPage = 0;
                signatures.buttons = '';
            },
            { active: kind === k, disabled: k === 'tematici' && !library }
        );
    });
    if (kind === 'unita') {
        education.drawPathsUI(ui, state, 154);
        return;
    }
    thematicUI(pad, ww, 154);
}

function thematicUI(x, ww, top) {
    const w = renderer.w,
        h = renderer.h,
        compact = h < 600,
        paths = library.paths;
    if (!paths) {
        library.loadPaths().then(() => {
            signatures.buttons = '';
        });
        ui.text(
            library.pathError ? 'I percorsi tematici non sono disponibili.' : 'Caricamento dei percorsi tematici…',
            x,
            top + 10,
            'mini',
            palette.muted
        );
        return;
    }
    if (!compact) {
        ui.tag(
            w < 600 ? 'Itinerari fra pianeti diversi' : 'Itinerari fra pianeti diversi, nelle quattro discipline',
            x,
            top,
            palette.lime
        );
        ui.text('Percorsi tematici dei moduli', x, top + 24, w < 500 ? 'sub' : 'head', palette.pale);
    }
    const y0 = compact ? top : top + 76,
        rows = Math.max(1, Math.floor((h - 106 - y0) / 74)),
        pages = Math.max(1, Math.ceil(paths.length / rows));
    state.pathsPage = clamp(state.pathsPage || 0, 0, pages - 1);
    // Beside each path, the button of its route on the map (1.94.0).
    const done = e => library.state(e) === 'letto',
        gw = w < 600 ? 104 : 150,
        cw = ww - gw - 8 - 52;
    paths.slice(state.pathsPage * rows, (state.pathsPage + 1) * rows).forEach((p, i) => {
        const y = y0 + i * 74,
            g = pathProgress(p, done),
            tags = p.disciplines.map(d => sectors[d]).join(' e ');
        ui.button('thematic-' + p.id, '', x, y, cw, 66, () => openThematic(p.id), {
            aria: `${p.title}: ${p.stages.length} tappe, ${g.done} lette. Apri il percorso nella biblioteca dei moduli`
        });
        if (w < 600) wrapClipText(p.title, x + 12, y + 5, cw - 20, 'micro', palette.pale, 2);
        else ui.text(fit(p.title, cw - 28, 'mini'), x + 14, y + 9, 'mini', palette.pale);
        if (w < 600) ui.text(`${p.stages.length} tappe · lette ${g.done}`, x + 12, y + 41, 'micro', palette.muted);
        else
            ui.text(
                fit(
                    `${tags} · ${p.stages.length} tappe · ${hoursText(p.minutes)} · lette ${g.done} di ${g.total}`,
                    cw - 28,
                    'micro'
                ),
                x + 14,
                y + 32,
                'micro',
                palette.muted
            );
        const barY = y + (w < 600 ? 59 : 52);
        renderer.rect(x + 14, barY, cw - 28, 3, color(theme.line, 1));
        if (g.share > 0) renderer.rect(x + 14, barY, (cw - 28) * g.share, 3, palette.lime);
        dockButton(
            'thematic-route-' + p.id,
            'ROTTA',
            'mappa',
            x + cw + 8,
            y + 15,
            44,
            36,
            () => {
                route('galaxy');
                atlas?.showRoute('tema-' + p.id);
            },
            { tint: MODULE_TINT, hint: `Mostra sulla mappa la rotta del percorso «${p.title}»` }
        );
        if (g.next) {
            ui.button(
                'thematic-next-' + p.id,
                g.done ? 'CONTINUA' : 'COMINCIA',
                x + ww - gw,
                y + 15,
                gw,
                36,
                () => moduleShelf?.openModule(g.next.entry.key, { from: 'ricerca' }),
                {
                    active: g.done > 0,
                    aria: `${g.done ? 'Continua' : 'Comincia'} il percorso «${p.title}» con il modulo «${g.next.entry.title}»`
                }
            );
        } else ui.text('Completato ✓', x + ww - gw / 2, y + 25, 'mini', palette.lime, { align: 'center' });
    });
    const bw = (ww - 12) / 3,
        by = h - 82;
    ui.button('thematic-prev', '◂', x, by, bw, 40, () => state.pathsPage--, {
        disabled: state.pathsPage === 0,
        aria: 'Pagina precedente'
    });
    ui.button('thematic-library', w < 600 ? 'Biblioteca' : 'Biblioteca dei moduli', x + bw + 6, by, bw, 40, () =>
        openThematic(null)
    );
    ui.button('thematic-next', '▸', x + 2 * (bw + 6), by, bw, 40, () => state.pathsPage++, {
        disabled: state.pathsPage === pages - 1,
        aria: 'Pagina successiva'
    });
}

export function thematicText() {
    return [
        'Percorsi tematici dei moduli: itinerari nelle quattro discipline.',
        ...(library?.paths || []).map(p => `${p.title}: ${p.about} ${p.stages.length} tappe.`)
    ].join('\n\n');
}
