/** DIARIO: notes, results, export and import. */
import { unitStatus } from '../../../navigation/atlas-model.js';
import { conti as contiStudio, quadro as quadroStudio } from '../../../navigation/studio.js';
import {
    deboli as concettiDeboli,
    elenco as elencoConcetti,
    moduloPer,
    nomeConcetto
} from '../../../quiz/padronanza.js';
import { scopeLabel } from '../../../quiz/simulazione.js';
import { clamp } from '../../../renderer/math.js';
import { palette } from '../../../ui/toolkit.js';
import { catalogue, chapterSections, fogli, moduleShelf, renderer, ui } from '../../core/context.js';
import { editor } from '../../core/dom.js';
import { say } from '../../core/messages.js';
import { download } from '../../core/resources.js';
import { state, store } from '../../core/state.js';
import { moduleById, sectors, selected } from '../../core/units.js';
import { title } from '../../frame/title.js';
import { finishEdit, startEdit } from '../../input/editing.js';
import { resumeLast, resumeText } from '../../navigation/resume.js';
import { route } from '../../navigation/routes.js';
import { searchGo } from '../../navigation/search.js';
import { exploreLog } from './log.js';
import { notebookUI } from './notebook.js';
import { planetsState } from './progress.js';

/** The five tabs. The board of the study comes first since 3.1.0. */
function drawTabs(mobile, ww, x) {
    // Four tabs since 1.94.0: the notebook of the explorer joins the general diary, the unit and the exploration.
    // Five since 3.1.0: the board of the study comes first.
    const quote = mobile ? [1, 0.8, 0.78, 1, 1.24] : [1, 1, 1, 1, 1],
        gapT = mobile ? 5 : 8,
        unit = Math.min(220, (ww - 4 * gapT) / 5) / (quote.reduce((a, b) => a + b, 0) / 5),
        wide = k => unit * quote[k],
        tab = k => x + quote.slice(0, k).reduce((a, b) => a + b, 0) * unit + k * gapT;
    ui.button(
        'journal-studio',
        'STUDIO',
        tab(0),
        245,
        wide(0),
        35,
        () => {
            finishEdit();
            state.journalTab = 'studio';
            state.scroll = 0;
        },
        { active: state.journalTab === 'studio', aria: 'Il tuo studio: unità, moduli, concetti da riprendere e prove' }
    );
    ui.button(
        'journal-global',
        mobile ? 'NOTE' : 'DIARIO GENERALE',
        tab(1),
        245,
        wide(1),
        35,
        () => {
            finishEdit();
            state.journalTab = 'general';
            state.scroll = 0;
        },
        { active: state.journalTab === 'general' }
    );
    ui.button(
        'journal-module',
        mobile ? selected().code : 'UNITÀ ' + selected().code,
        tab(2),
        245,
        wide(2),
        35,
        () => {
            finishEdit();
            state.journalTab = 'course:' + selected().id;
            state.scroll = 0;
        },
        { active: state.journalTab === 'course:' + selected().id }
    );
    ui.button(
        'journal-explore',
        mobile ? 'ESPLORA' : 'ESPLORAZIONE',
        tab(3),
        245,
        wide(3),
        35,
        () => {
            finishEdit();
            state.journalTab = 'explore';
            state.scroll = 0;
        },
        { active: state.journalTab === 'explore' }
    );
    ui.button(
        'journal-notebook',
        'TACCUINO',
        tab(4),
        245,
        wide(4),
        35,
        () => {
            finishEdit();
            state.journalTab = 'taccuino';
            state.scroll = 0;
        },
        {
            active: state.journalTab === 'taccuino',
            aria: 'Taccuino dell’esploratore: traguardi, passaporto dei pianeti e tavole delle specie'
        }
    );
}

/** Import, export and the way to what each tab keeps. */
function drawJournalButtons({ h, mobile, ww, book, x, log, w }) {
    const bottom = h - 156,
        bw = mobile ? (ww - 16) / 3 : 170;
    if (book) {
        ui.button(
            'open-progress',
            mobile ? 'LETTURA' : 'AVANZAMENTO',
            x,
            bottom,
            bw,
            38,
            () => searchGo({ to: 'library', tab: 'avanzamento' }),
            { aria: 'Avanzamento della lettura nella biblioteca dei moduli' }
        );
        ui.button('open-map', 'MAPPA', x + bw + 8, bottom, bw, 38, () => route('galaxy'), {
            aria: 'La mappa della galassia, con le aree illuminate da ciò che hai fatto'
        });
    } else if (log) {
        ui.button('open-ship', 'LA NAVE', x, bottom, bw, 38, () => route('ship'));
        ui.button('open-gaia', mobile ? 'GAIA' : 'NUCLEO DI GAIA', x + bw + 8, bottom, bw, 38, () => route('gaia'), {
            aria: 'Apri il Nucleo di Gaia: la diagnosi di Lovelock dei pianeti misurati'
        });
    } else {
        ui.button('edit-notes', 'SCRIVI', x, bottom, bw, 38, () => startEdit('notes'), {
            active: state.editing === 'notes'
        });
        ui.button('save-notes', 'SALVA', x + bw + 8, bottom, bw, 38, () => finishEdit(true));
    }
    ui.button('export-journal', 'ESPORTA', x + 2 * (bw + 8), bottom, bw, 38, () => {
        if (state.editing === 'notes') finishEdit();
        download('GAIA_Diario.json', store.export());
    });
    if (mobile)
        ui.button('import-journal', 'IMPORTA JSON', x, h - 79, ww, 30, () =>
            document.querySelector('#fileInput').click()
        );
    if (!mobile)
        ui.button('import-journal', 'IMPORTA JSON', x + 3 * (bw + 8), bottom, bw, 38, () =>
            document.querySelector('#fileInput').click()
        );
    ui.text(
        mobile
            ? `${store.data.read.length} sezioni studiate · ${store.data.scenarios.length} scenari`
            : `${store.data.read.length} sezioni segnate come studiate · ${store.data.scenarios.length} scenari conservati`,
        x,
        mobile ? h - 113 : h - 95,
        'mini',
        palette.muted
    );
    if (!mobile) {
        ui.button('import-old', 'IMPORTA REGISTRO V7', w - 300, h - 85, 240, 34, () => {
            try {
                const old = JSON.parse(localStorage.getItem('mentat-science-atlas-v1') || 'null');
                if (!old) {
                    say('Nessun registro precedente trovato su questa origine. Importa il suo JSON.');
                    return;
                }
                importJournal(old);
                say('Registro precedente importato senza cancellare la chiave originale.');
            } catch {
                say('Registro precedente non accessibile.');
            }
        });
    }
}

export function journalUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850;
    // 1.106.0: one eyebrow for every tab and a heading that names the tab, with the full title of the unit.
    title(
        'DIARIO',
        state.journalTab.startsWith('course:')
            ? 'Unità: ' + (moduleById(state.journalTab.slice(7))?.title || 'unità')
            : state.journalTab === 'mission:echo08-signal'
              ? 'Missione Echo-08'
              : state.journalTab === 'studio'
                ? 'Il tuo studio'
                : state.journalTab === 'explore'
                  ? 'Esplorazione'
                  : state.journalTab === 'taccuino'
                    ? 'Taccuino dell’esploratore'
                    : 'Diario generale',
        store.persistent
            ? mobile
                ? 'Salvataggio attivo in questo browser.'
                : 'Salvataggio locale attivo. Esporta una copia per trasferire il lavoro fra dispositivi.'
            : 'Persistenza non disponibile: esporta il diario prima di chiudere.'
    );
    const x = mobile ? 20 : 40,
        ww = mobile ? w - 40 : w - 80;
    drawTabs(mobile, ww, x);
    const by = 298,
        study = state.journalTab === 'studio',
        hh = h - by - (study ? 52 : 180),
        log = state.journalTab === 'explore',
        book = state.journalTab === 'taccuino';
    if (study && fogli?.attivi) {
        studySheet({ x, y: by - 6, w: ww, h: hh + 6 });
        return;
    }
    ui.panel(x, by, ww, hh, palette.cyan, 0.85);
    if (book) notebookUI(x, by, ww, hh);
    else {
        const text = log
            ? exploreLog()
            : state.editing === 'notes'
              ? editor.value
              : store.data.notes[state.journalTab] ||
                'Domanda → Ipotesi → Parametri → Osservazioni → Conclusioni → Limiti.\n\nSeleziona «Scrivi» per iniziare.';
        const rows = [];
        for (const paragraph of text.split('\n')) {
            let line = '';
            for (const word of paragraph.split(/\s+/)) {
                const next = line ? line + ' ' + word : word;
                if (renderer.textWidth(next, 'body') > ww - 44 && line) {
                    rows.push(line);
                    line = word;
                } else line = next;
            }
            rows.push(line || ' ');
            rows.push(' ');
        }
        state.maxScroll = Math.max(0, rows.length * 27 - hh + 46);
        state.scroll = clamp(state.scroll, 0, state.maxScroll);
        if (state.journalAutoEnd) {
            state.scroll = state.maxScroll;
            state.journalAutoEnd = false;
        }
        let yy = by + 23 - state.scroll;
        for (const line of rows) {
            if (yy >= by + 12 && yy < by + hh - 23) ui.text(line, x + 22, yy, 'body', palette.pale);
            yy += 27;
        }
        if (state.editing === 'notes' && Math.floor(performance.now() / 600) % 2 === 0)
            renderer.rect(x + 24, Math.min(yy, by + hh - 25), 2, 19, palette.lime);
    }
    drawJournalButtons({ h, mobile, ww, book, x, log, w });
}

/** The board of the study (3.1.0, src/navigation/studio.js), from what the diary already records. */
function studySheet(rect) {
    const D = store.data,
        key = [D.updatedAt, D.read.length, D.simulazioni.length, moduleShelf?.index ? 1 : 0, D.ultimo?.t || ''].join(
            '|'
        );
    fogli.mostra(
        'studio',
        rect,
        key,
        () => {
            const P = planetsState(),
                concepts = elencoConcetti(D.padronanza),
                read = id => D.read.filter(k => k.startsWith('libro:' + id + '#')).length;
            const subjects = sectors.map((name, d) => ({
                nome: name,
                d,
                c: contiStudio(
                    catalogue.modules.filter(m => m.sector === d),
                    {
                        pianeti: P,
                        stato: m => unitStatus(m, D).code,
                        sezioniLette: read,
                        sezioniTotali: id => chapterSections[id]?.length || 0,
                        padronanza: concepts
                    }
                )
            }));
            const weak = concettiDeboli(D.padronanza)
                .slice(0, 8)
                .map(c => ({
                    nome: nomeConcetto(c.concetto),
                    unita: moduleById(c.unita)?.title || c.unita,
                    esatti: Math.round(c.quota * c.esiti),
                    esiti: c.esiti,
                    modulo: moduloPer(moduleShelf?.index, c.unita, c.concetto)?.key || ''
                }));
            return quadroStudio({
                riprendi: D.ultimo ? resumeText(D.ultimo).replace(/^Riprendi /, '') : null,
                materie: subjects,
                deboli: weak,
                prove: [...D.simulazioni].reverse().slice(0, 6),
                nomeProva: s => scopeLabel(s, true)
            });
        },
        {
            classe: 'f-studio',
            scala: renderer.readingScale || 1,
            etichetta: 'Il tuo studio',
            azione: d => {
                if (d.azione === 'riprendi') resumeLast();
                else if (d.azione === 'argomenti') route('catalogue');
                else if (d.azione === 'studia') moduleShelf?.openModule(d.modulo, { from: 'ricerca' });
            }
        }
    );
}

export function importJournal(value) {
    if (value?.schemaVersion === 1) {
        const mapped = {
            schema: 1,
            notes: {},
            read: value.readSections || [],
            quiz: {},
            scenarios: [],
            preferences: store.data.preferences
        };
        for (const [k, v] of Object.entries(value.notes || {}))
            if (typeof v?.text === 'string') mapped.notes[k] = v.text;
        for (const [key, v] of Object.entries(value.quiz || {})) {
            const id = key.split(':').pop();
            mapped.quiz[id] = v;
        }
        store.import(mapped);
    } else store.import(value);
    say('Diario importato e verificato.');
}
