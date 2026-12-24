/** The pages of the handouts and of the theory, drawn as images. */
import { docKey, DOCUMENTS, printedLabel } from '../../documents.js';
import { clamp, color } from '../../renderer.js';
import { C } from '../../ui/toolkit.js';
import { cache, lessons, readerIndex, renderer, ui } from '../core/context.js';
import { say } from '../core/messages.js';
import { asset, copyText, pageIndex } from '../core/resources.js';
import { state, store } from '../core/state.js';
import { title } from '../frame/title.js';
import { startEdit } from '../input/editing.js';
import { openPDF, route, updateHash } from '../navigation/routes.js';

export function documentView(key, rect, { invert = false } = {}) {
    const doc = readerIndex[key];
    if (!doc) {
        ui.wrap('Documento non disponibile nel pacchetto.', rect.x + 15, rect.y + 20, rect.w - 30, C.red);
        return;
    }
    const variant = doc.variants[rect.w < 570 ? 'mobile' : 'desktop'],
        scale = rect.w / variant.width;
    state.maxScroll = Math.max(0, variant.height * scale - rect.h);
    state.scroll = clamp(state.scroll, 0, state.maxScroll);
    let pending = false;
    for (const tile of variant.tiles) {
        const y = rect.y + tile.top * scale - state.scroll,
            h = tile.height * scale;
        if (y + h <= rect.y || y >= rect.y + rect.h) continue;
        const top = Math.max(rect.y, y),
            bot = Math.min(rect.y + rect.h, y + h),
            v0 = (top - y) / h,
            v1 = (bot - y) / h;
        const o = cache.draw(tile.file, rect.x, top, rect.w, bot - top, [0, v0, 1, v1], invert);
        pending = pending || o.loading;
        if (o.error) ui.text('Errore nella pagina: ' + tile.file, rect.x + 16, top + 20, 'mini', C.red);
    }
    if (pending) ui.text('CARICAMENTO DEL TESTO…', rect.x + 14, rect.y + 8, 'mini', C.muted);
    if (state.maxScroll > 0) {
        const xx = rect.x + rect.w + 7,
            hh = Math.max(25, (rect.h * rect.h) / (variant.height * scale));
        renderer.roundRect(xx, rect.y, 3, rect.h, 1, color('#427472', 0.3));
        renderer.roundRect(xx, rect.y + ((rect.h - hh) * state.scroll) / state.maxScroll, 3, hh, 1, C.cyan);
    }
    state.visibleDoc = { key, variant, rect, scale };
}

export function theoryUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        l = lessons[state.reader] || lessons['math-c08'],
        s = l.sections[state.section] || l.sections[0];
    state.reader = l.id;
    title(
        l.id === 'gaia' ? 'DOSSIER TRASVERSALE' : 'TEORIA / ' + l.id.toUpperCase(),
        l.title + ' / TEORIA',
        `${state.section + 1} di ${l.sections.length} sezioni · spiegazioni, condizioni, esempi e dimostrazioni`
    );
    const x = mobile ? 16 : 274,
        y = 245,
        ww = mobile ? w - 32 : Math.min(1010, w - x - 45),
        hh = h - y - (mobile ? 162 : 121);
    ui.panel(x, y, ww, hh, C.cyan, state.light ? 0.98 : 0.83);
    if (state.light) renderer.roundRect(x + 1, y + 1, ww - 2, hh - 2, 15, color('#e8eedf', 0.98));
    if (!mobile) {
        ui.tag('INDICE DEL MODULO', 32, 250);
        l.sections.forEach((sec, i) => {
            const yy = 281 + i * 43;
            if (yy > h - 150) return;
            ui.button(
                'section-' + i,
                sec.sourceSection + ' · ' + sec.title.slice(0, 23) + (sec.title.length > 23 ? '…' : ''),
                30,
                yy,
                224,
                36,
                () => {
                    state.section = i;
                    state.scroll = 0;
                    updateHash();
                },
                { active: i === state.section, small: true }
            );
        });
    }
    documentView(s.id, { x: x + 8, y: y + 10, w: ww - 24, h: hh - 20 }, { invert: state.light });
    const by = h - (mobile ? 142 : 101),
        bw = mobile ? (w - 46) / 3 : 140;
    ui.button(
        'previous-section',
        '◂ PRECEDENTE',
        x,
        by,
        bw,
        36,
        () => {
            state.section = Math.max(0, state.section - 1);
            state.scroll = 0;
            updateHash();
        },
        { disabled: state.section === 0, small: mobile }
    );
    ui.button(
        'next-section',
        'SUCCESSIVA ▸',
        x + bw + 7,
        by,
        bw,
        36,
        () => {
            state.section = Math.min(l.sections.length - 1, state.section + 1);
            state.scroll = 0;
            updateHash();
        },
        { disabled: state.section === l.sections.length - 1, small: mobile }
    );
    ui.button(
        'mark-read',
        store.data.read.includes(s.id) ? 'STUDIATA ✓' : 'SEGNA STUDIATA',
        x + 2 * (bw + 7),
        by,
        mobile ? bw : 160,
        36,
        () => {
            if (!store.data.read.includes(s.id)) store.data.read.push(s.id);
            store.save();
            say('Registrata come studiata; non equivale a una verifica di comprensione.');
        },
        { active: store.data.read.includes(s.id), small: mobile }
    );
    if (mobile) {
        ui.button('copy-lesson', 'COPIA', x, h - 97, bw, 34, () => copyText(readerIndex[s.id].plainSource), {
            small: true
        });
        ui.button(
            'light-reader',
            state.light ? 'SCURO' : 'CHIARO',
            x + bw + 7,
            h - 97,
            bw,
            34,
            () => (state.light = !state.light),
            {
                small: true
            }
        );
        ui.button(
            'source-reader',
            l.id === 'gaia' ? 'FONTI' : 'FONTE PDF',
            x + 2 * (bw + 7),
            h - 97,
            bw,
            34,
            () => (l.id === 'gaia' ? route('sources') : openPDF((s.printedPage || l.source.printedPages[0]) + 12)),
            { small: true }
        );
    }
    if (!mobile) {
        ui.button('copy-lesson', 'COPIA TESTO', x + 477, by, 132, 36, () => copyText(readerIndex[s.id].plainSource));
        ui.button(
            'light-reader',
            state.light ? 'SCURO' : 'CHIARO',
            x + 617,
            by,
            90,
            36,
            () => (state.light = !state.light)
        );
        ui.button('source-reader', l.id === 'gaia' ? 'FONTI' : 'FONTE PDF', x + 715, by, 120, 36, () =>
            l.id === 'gaia' ? route('sources') : openPDF((s.printedPage || l.source.printedPages[0]) + 12)
        );
    }
}

export function pdfUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        key = docKey(state.pdfDoc),
        d = DOCUMENTS[key],
        index = pageIndex(key),
        p = index?.[state.pdfPage - 1],
        label = printedLabel(key, state.pdfPage, p);
    title(
        'Archivio / dispensa originale',
        d.title,
        `Pagina PDF ${state.pdfPage} di ${d.pages}${label && label !== String(state.pdfPage) ? ' · pagina stampata ' + label : label ? '' : ' · preliminari'}`
    );
    const by = h - 90;
    let bx = mobile ? 16 : 34;
    if (p) {
        const top = 238,
            bottom = h - 110,
            available = bottom - top,
            baseW = Math.min(mobile ? w - 30 : w - 150, 900),
            scale = (baseW / p.width) * state.pdfZoom,
            ww = p.width * scale,
            hh = p.height * scale,
            x = (w - ww) / 2;
        state.maxScroll = Math.max(0, hh - available);
        state.scroll = clamp(state.scroll, 0, state.maxScroll);
        let cropTop = state.scroll / hh,
            cropBottom = Math.min(1, (state.scroll + available) / hh);
        cache.draw(p.file, x, top, ww, (cropBottom - cropTop) * hh, [0, cropTop, 1, cropBottom]);
    } else ui.text('Caricamento delle pagine…', w / 2, 300, 'body', C.muted, { align: 'center' });
    ui.button(
        'pdf-prev',
        '◂',
        bx,
        by,
        40,
        37,
        () => {
            state.pdfPage = Math.max(1, state.pdfPage - 1);
            state.scroll = 0;
            updateHash();
        },
        { disabled: state.pdfPage === 1 }
    );
    ui.button(
        'pdf-next',
        '▸',
        bx + 47,
        by,
        40,
        37,
        () => {
            state.pdfPage = Math.min(d.pages, state.pdfPage + 1);
            state.scroll = 0;
            updateHash();
        },
        { disabled: state.pdfPage === d.pages }
    );
    ui.button('pdf-goto', 'PAGINA ' + state.pdfPage, bx + 96, by, 108, 37, () => startEdit('page'), { small: mobile });
    ui.button('pdf-plus', '+', bx + 211, by, 38, 37, () => (state.pdfZoom = clamp(state.pdfZoom + 0.2, 0.6, 2)));
    ui.button('pdf-minus', '−', bx + 256, by, 38, 37, () => (state.pdfZoom = clamp(state.pdfZoom - 0.2, 0.6, 2)));
    if (!mobile) {
        ui.button('pdf-copy', 'COPIA TESTO ESTRATTO', bx + 315, by, 206, 37, () => copyText(p?.text || ''), {
            disabled: !p
        });
        ui.button('pdf-original', 'APRI PDF ORIGINALE', bx + 529, by, 200, 37, () =>
            window.open(asset(d.file) + '#page=' + state.pdfPage, '_blank', 'noopener')
        );
    }
}
