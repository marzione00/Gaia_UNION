/** The sources of the unit and the paths. */
import { docOf, DOCUMENTS } from '../../documents.js';
import { clamp, color } from '../../renderer/math.js';
import { palette, theme } from '../../ui/toolkit.js';
import { courseProgress, LEVELS } from '../course-engine.js';

// What a path of the units covers, where it differs from the school programme (1.109.0).
export const PATH_NOTES = { 'sector-3': 'Percorso di astrobiologia, complementare al programma di scienze naturali.' };

export const sourcesMethods = {
    sourcesUI(U, rect) {
        const d = this.definition,
            list = [
                ...d.sources.map(id => this.bundle.sources.find(s => s.id === id)),
                ...(this.id === 'math-c08'
                    ? [{ id: 'pilot', title: 'Missione pilota: Il segnale di Simbiosi', route: 'pilot' }]
                    : [])
            ];
        this.sourceIndex = clamp(this.sourceIndex, 0, list.length - 1);
        const s = list[this.sourceIndex];
        // 1.106.0: the editorial state of the text is for the teacher's documents, not for the student's page.
        const paragraphs = [
            d.editorialStatus === 'hand-written-draft'
                ? `Copertura: ${d.scope}.`
                : `Copertura: ${d.scope}. È un nucleo guidato: per lo studio completo usa anche il capitolo del libro o la dispensa.`,
            ...d.objectives,
            ...d.glossary.map(g => g.term + ': ' + g.definition),
            `Riferimento di approfondimento ${this.sourceIndex + 1}/${list.length}: ${s.title}. ${s.route ? 'Il collegamento apre la missione pilota locale.' : 'Il collegamento apre un sito esterno; nessun testo o immagine è scaricato durante l’uso del laboratorio.'}`,
            `Prerequisiti consigliati: ${d.prerequisites.join(', ') || 'nessuno'}. Collegamento: ${d.connections.join(', ')}.`,
            ...(d.originalSource
                ? [
                      `Dispensa originale: ${DOCUMENTS[docOf(d.originalSource)].title}${d.originalSource.sections ? ', sezioni ' + d.originalSource.sections : ''}, pagine stampate ${d.originalSource.printedPages[0]}-${d.originalSource.printedPages[1]}. Il pulsante «Dispensa PDF» la apre alla prima pagina.`
                  ]
                : [])
        ];
        // 1.107.0: a unit with a laboratory of the site (labIds of the catalogue) leads to it.
        const labs = this.api.labsOf?.(this.id) || [],
            reserve = labs.length ? 124 : 84;
        this.readingUI(U, paragraphs, rect, 'Fonti, obiettivi e glossario', reserve);
        const x = rect.x + 16,
            w = rect.w - 32,
            y = rect.y + rect.h - reserve,
            bw = (w - 6) / 2,
            bh = 32;
        U.button(
            'course-source-prev',
            '◂ Fonte',
            x,
            y,
            84,
            bh,
            () => {
                this.sourceIndex--;
                this.page = 0;
            },
            { disabled: this.sourceIndex === 0 }
        );
        U.button('course-source-open', 'Apri', x + 90, y, w - 180, bh, () =>
            s.route ? this.api.route(s.route) : this.api.openExternal(s.url)
        );
        U.button(
            'course-source-next',
            'Fonte ▸',
            x + w - 84,
            y,
            84,
            bh,
            () => {
                this.sourceIndex++;
                this.page = 0;
            },
            { disabled: this.sourceIndex === list.length - 1 }
        );
        U.button('course-original', d.originalSource ? 'Dispensa PDF' : 'Testo locale', x, y + 40, bw, bh, () =>
            d.originalSource
                ? this.api.openPDF(d.originalSource.pdfPages[0], docOf(d.originalSource))
                : this.api.download(
                      'GAIA_' + this.id + '_testo.txt',
                      d.steps
                          .map(
                              s =>
                                  s.title +
                                  '\n' +
                                  s.text[LEVELS.includes(this.record.level) ? this.record.level : 'base'].join('\n\n')
                          )
                          .join('\n\n'),
                      'text/plain;charset=utf-8'
                  )
        );
        U.button('course-connection', 'Unità collegata', x + bw + 6, y + 40, bw, bh, () =>
            this.goUnit(d.connections[0])
        );
        labs.forEach((id, i) => {
            const lw = (w - 6 * (labs.length - 1)) / labs.length;
            U.button(
                'course-lab-' + id,
                labs.length > 1 ? this.api.labName(id) : 'Apri il laboratorio «' + this.api.labName(id) + '»',
                x + i * (lw + 6),
                y + 80,
                lw,
                bh,
                () => this.api.openLab(id),
                { aria: 'Apri il laboratorio ' + this.api.labName(id) }
            );
        });
    },

    /** The paths of the units (page PERCORSI): below the choice between the paths of the units and the thematic ones
     * (src/app.js, 1.92.0), from `top`; on short screens without the heading. */
    drawPathsUI(U, state, top = 104) {
        const R = this.R,
            pad = R.w < 500 ? 14 : 24,
            paths = this.bundle.paths,
            ww = R.w - pad * 2,
            compact = R.h < 600;
        this.pathIndex = clamp(this.pathIndex, 0, paths.length - 1);
        const path = paths[this.pathIndex];
        if (!compact) {
            U.tag('Le unità in sequenza · navigazione libera', pad, top, palette.lime);
            this.txt(U, 'Percorsi delle unità', pad, top + 24, R.w < 500 ? 'sub' : 'head', palette.pale);
        }
        // On short and wide screens (a phone held across) the seven paths share one row.
        const one = compact && R.w >= 640,
            ys = compact ? top : top + 70,
            yc = one ? ys : ys + 40,
            yl = one ? ys + 44 : ys + 85,
            y0 = one ? ys + 72 : ys + 118;
        const cw = one ? (ww - 30) / 7 : (ww - 15) / 4;
        ['MATEMATICA', 'FISICA', 'CHIMICA', 'BIOLOGIA'].forEach((name, i) =>
            U.button(
                'path-select-' + i,
                R.w < 400 || one ? ['MAT', 'FIS', 'CHI', 'BIO'][i] : name,
                pad + i * (cw + 5),
                ys,
                cw,
                34,
                () => {
                    this.pathIndex = i;
                    this.pathPage = 0;
                },
                { active: this.pathIndex === i }
            )
        );
        const tw = one ? cw : (ww - 10) / 3,
            tx = one ? pad + 4 * (cw + 5) : pad;
        ['CLIMA', 'MATERIA', 'POPOLAZIONI'].forEach((name, j) => {
            const i = j + 4;
            U.button(
                'path-select-' + i,
                name,
                tx + j * (tw + 5),
                yc,
                tw,
                34,
                () => {
                    this.pathIndex = i;
                    this.pathPage = 0;
                },
                { active: this.pathIndex === i }
            );
        });
        const complete = path.units.filter(id => {
            const r = this.store.data.courses?.[id];
            return r && courseProgress(this.byId.get(id), r, this.store.data.notes['course:' + id] || '').completed;
        }).length;
        this.txt(
            U,
            this.short(path.title + ' · ' + complete + ' di ' + path.units.length + ' unità completate', ww, 'mini'),
            pad,
            yl,
            'mini',
            palette.lime
        );
        const rows = Math.max(1, Math.floor((R.h - 106 - y0) / 68)),
            pages = Math.max(1, Math.ceil(path.units.length / rows));
        this.pathPage = clamp(this.pathPage, 0, pages - 1);
        path.units.slice(this.pathPage * rows, (this.pathPage + 1) * rows).forEach((id, i) => {
            const d = this.byId.get(id),
                r = this.store.data.courses?.[id],
                y = y0 + i * 68,
                s = r ? courseProgress(d, r, this.store.data.notes['course:' + id] || '') : null;
            // 3.1.0: the units are the stops of a route: a line joins them, and the mark of each fills with what has been done.
            const cx = pad + 13,
                cy = y + 30,
                q = s ? (s.completed ? 1 : s.total ? (s.correct / s.total) * 0.8 + 0.1 : 0.1) : 0,
                first = this.pathPage * rows + i === 0,
                last = this.pathPage * rows + i === path.units.length - 1,
                bx = pad + 34,
                bw = ww - 34;
            if (!first) R.line([cx, y - 7], [cx, cy - 11], color(theme.line, 1), 2);
            if (!last) R.line([cx, cy + 11], [cx, y + 61], color(theme.line, 1), 2);
            R.roundRect(
                cx - 10,
                cy - 10,
                20,
                20,
                10,
                s?.completed ? palette.lime : color(theme.raised, 1),
                q ? palette.lime : color('#4a5c7c', 1)
            );
            if (s?.completed) this.txt(U, '✓', cx, cy - 8, 'mini', color(theme.ink), { align: 'center' });
            else if (q) R.roundRect(cx - 5, cy - 5, 10, 10, 5, palette.lime);
            U.button('path-unit-' + id, '', bx, y, bw, 61, () => this.goUnit(id), {
                aria: d.title + (s?.completed ? ' — percorso registrato' : '')
            });
            this.txt(U, this.short(d.title, bw - 28, 'mini'), bx + 14, y + 9, 'mini', palette.pale);
            this.txt(
                U,
                s?.completed ? 'Attività registrate' : s ? 'Autoverifica ' + s.correct + '/' + s.total : 'Da iniziare',
                bx + 14,
                y + 30,
                'micro',
                s?.completed ? palette.lime : palette.muted
            );
            R.roundRect(bx + 14, y + 50, bw - 28, 3, 1.5, color(theme.line, 1));
            if (q) R.roundRect(bx + 14, y + 50, (bw - 28) * q, 3, 1.5, palette.lime);
        });
        if (!compact)
            this.txt(
                U,
                this.short(PATH_NOTES[path.id] || 'Il completamento non è una certificazione.', ww, 'micro'),
                pad,
                R.h - 111,
                'micro',
                palette.muted
            );
        const bw = (ww - 12) / 3,
            by = R.h - 82;
        U.button('paths-prev', '◂', pad, by, bw, 40, () => this.pathPage--, {
            disabled: this.pathPage === 0,
            aria: 'Pagina precedente'
        });
        U.button('paths-catalogue', 'Catalogo', pad + bw + 6, by, bw, 40, () => this.api.route('catalogue'));
        U.button('paths-next', '▸', pad + 2 * (bw + 6), by, bw, 40, () => this.pathPage++, {
            disabled: this.pathPage === pages - 1,
            aria: 'Pagina successiva'
        });
    }
};
