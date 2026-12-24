/** SIMULAZIONI: the console on screen, with its register and its keys. */
import { moduloPer } from '../../../quiz/padronanza.js';
import { chiave as chiaveScheda, scheda as schedaQuesito } from '../../../quiz/scheda.js';
import { tick as tickTerminal } from '../../../quiz/terminale.js';
import { trascorso as termTrascorso } from '../../../quiz/terminale/registro.js';
import { keys as consoleKeys } from '../../../quiz/vista/righe.js';
import { paint as paintConsole } from '../../../quiz/vista/pannello.js';
import { paintFigura, paintMappa } from '../../../quiz/vista/mappa.js';
import { clamp, color } from '../../../renderer/math.js';
import { palette } from '../../../ui/toolkit.js';
import { fogli, moduleShelf, renderer, ui } from '../../core/context.js';
import { state, store } from '../../core/state.js';
import { fit } from '../../core/text.js';
import { motionReduced } from '../../core/units.js';
import { title } from '../../frame/title.js';
import { startEdit } from '../../input/editing.js';
import { banche, openTerminal, saveRun } from './bank.js';
import { sceltaUI } from './choice.js';
import { apriScelta, termCommand } from './commands.js';
import { consoleLayout } from './layout.js';

const running = t => !!t.run && !t.run.ended;

/** La riga in attesa, scritta nell'indirizzo o da un'altra pagina. */
function runQueue(t) {
    if (!state.termQueue || state.termBusy) return;
    const line = state.termQueue;
    state.termQueue = null;
    if (state.termAvanzati !== null) {
        t.avanzati = state.termAvanzati;
        state.termAvanzati = null;
    }
    termCommand(line);
}

/** Il quesito sullo schermo: quello in corso, oppure l'ultimo consultato nella correzione. */
function questionInView(t) {
    if (running(t)) return t.run.questions[t.run.index];
    if (!t.run?.ended) return null;
    const last = t.lines.findLast?.(l => l.question)?.question;
    return t.run.questions.find(q => q.id === last);
}

function drawHeading(run, mobile) {
    const choosing = !run && !!state.termScelta?.aperta,
        hint = choosing
            ? 'Una disciplina intera, oppure soltanto le unità che ti servono.'
            : run
              ? 'Rispondi con una lettera; CONSEGNA chiude la prova e dà la valutazione.'
              : 'SIM <codice unità> prova una sola unità, SIM <disciplina> una materia intera; SCEGLI apre la scelta delle unità.';
    title('SIMULAZIONI / CONSOLE', choosing ? 'SCEGLI LA PROVA' : 'TERMINALE', mobile ? '' : hint);
}

/** Alla prima apertura, senza una prova in corso né un comando in arrivo, la pagina mostra la scelta (2.3.0). Una prova
 * in corso la chiude, perché la scelta vale soltanto prima di cominciare. Vero quando la scelta prende lo schermo. */
function drawChoice(run, L) {
    if (!state.termScelta && !run && !state.termQueue && banche.registerData) apriScelta();
    if (run && state.termScelta) state.termScelta.aperta = false;
    if (!state.termScelta?.aperta || !banche.registerData) return false;
    sceltaUI(L.rect, L.keys.y, L.keys.h, L.mobile && !L.low ? 2 : 1, L.mobile, L.low);
    return true;
}

/** Le righe nuove compaiono carattere per carattere, come su una telescrivente. */
function revealNewLines(t, moving) {
    const count = t.lines.length;
    if (count !== state.termRighe) {
        const revealed = moving && count > state.termRighe;
        state.termSvela = revealed ? { righe: state.termGrid?.rows ?? 0, da: Date.now() } : null;
        state.termRighe = count;
        state.termScroll = 0;
        state.termCapo = true;
    }
    if (state.termSvela && state.termGrid?.finito) state.termSvela = null;
}

const two = v => String(v).padStart(2, '0');

/** Il registro, con gli effetti di uno schermo a fosfori (2.5.0): l'accensione quando si arriva sulla pagina, la banda di
 * ritraccia e la vignettatura. Con il moto disattivato restano soltanto le righe fisse. */
function paintRegister(t, box, answered) {
    const moving = !motionReduced(),
        now = Date.now(),
        date = new Date(now);
    if (!state.termVisto || now - state.termVisto > 1500) state.termAcceso = now;
    state.termVisto = now;
    revealNewLines(t, moving);
    // Sotto il foglio del quesito il registro resta in fondo, così la sua pastiglia non compare (3.1.0).
    if (t.scheda && !state.termRegistro && fogli?.attivi) {
        state.termScroll = 0;
        state.termCapo = false;
    }
    const grid = paintConsole(renderer, palette, color, box, t, {
        input: state.termInput,
        caret: state.editing === 'terminale' && Math.floor(performance.now() / 500) % 2 === 0,
        scroll: state.termScroll,
        now,
        answered,
        svela: state.termSvela,
        crt: moving ? { fase: performance.now() / 1000, acceso: state.termAcceso } : null,
        ora: `${two(date.getHours())}:${two(date.getMinutes())}`
    });
    state.termGrid = grid;
    if (state.termCapo) {
        state.termCapo = false;
        state.termScroll = grid.capo;
    }
    state.termScroll = clamp(state.termScroll, 0, grid.maxScroll);
    return grid;
}

/** Esegue un comando e torna a scrivere. */
function runAndType(command) {
    termCommand(command);
    startEdit('terminale');
}

/** Il quesito, o la sua correzione, in un foglio sopra il registro, con le formule composte (3.1.0); il pulsante
 * «Registro» lo toglie e riporta le righe della console. */
function showSheet(t, box, grid) {
    const study = q => moduloPer(moduleShelf?.index, q.unita, q.concetti?.[0] || q.topic),
        act = {
            scelta: d => runAndType(d.scelta),
            registro: () => {
                state.termRegistro = true;
                startEdit('terminale');
            },
            studia: d => moduleShelf?.openModule(d.modulo, { from: 'ricerca' })
        };
    return fogli.mostra(
        'quesito',
        {
            x: box.x + 1,
            y: box.y + grid.testa + 1,
            w: box.w - 2,
            h: grid.prompt.y - 5 - box.y - grid.testa
        },
        chiaveScheda(t),
        () => schedaQuesito(t, { studia: study }),
        {
            classe: 'f-quesito',
            scala: renderer.readingScale || 1,
            etichetta: 'Quesito',
            riserva: () => schedaQuesito(t, { formuleComposte: false }),
            azione: d => act[d.azione]?.(d)
        }
    );
}

/** Una zona che risponde al tocco senza essere un pulsante disegnato. */
const area = (id, label, { x, y, w, h }, action) => ui.buttons.push({ id, label, x, y, w, h, action });

/** Le zone del registro. La prima porta a scrivere ed entra nell'elenco prima delle alternative, perché l'ultimo pulsante
 * aggiunto è quello che risponde al tocco: messa in fondo, copriva le alternative (2.2.0). La barra di scorrimento si
 * afferra e si trascina; la pastiglia in fondo riporta alle ultime righe (2.5.0). */
function drawRegisterAreas(t, box, grid, sheet) {
    area('term-focus', 'Scrivi un comando', box, () => startEdit('terminale'));
    if (t.scheda && state.termRegistro && fogli?.attivi)
        ui.button(
            'term-scheda',
            'QUESITO COMPOSTO',
            box.x + box.w - 190,
            box.y + grid.testa + 6,
            172,
            30,
            () => {
                state.termRegistro = false;
                startEdit('terminale');
            },
            { key: '' }
        );
    if (sheet) return;
    if (grid.guida) area('term-barra', 'Scorri il registro', grid.guida, () => {});
    if (grid.fondo)
        ui.buttons.push({
            id: 'term-fondo',
            label: 'Torna alle ultime righe',
            ...grid.fondo,
            action: () => {
                state.termScroll = 0;
                startEdit('terminale');
            }
        });
}

/** Il tempo della prova: minuti e secondi, con le ore quando servono. */
function clockOf(t) {
    if (!running(t)) return '';
    const seconds = termTrascorso(t, Date.now()),
        hours = Math.floor(seconds / 3600),
        minutes = Math.floor(seconds / 60);
    return (hours ? hours + ':' : '') + two(hours ? minutes % 60 : minutes) + ':' + two(seconds % 60);
}

/** La mappa della prova: accanto al registro, oppure sopra di esso quando la si apre sul telefono. */
function drawMap(t, box, beside) {
    const map = paintMappa(renderer, palette, color, box, t, {
        now: Date.now(),
        hover: ui.hover,
        storia: store.data.simulazioni || [],
        orologio: clockOf(t),
        sopra: !beside
    });
    if (!beside) {
        area('term-mappa-sfondo', 'Mappa della prova', box, () => {});
        ui.button('term-mappa-chiudi', 'CHIUDI', box.x + box.w - 92, box.y + 4, 84, 26, () => {
            state.termMappa = false;
        });
    }
    for (const c of map.celle)
        area(c.id, (t.run?.ended ? 'Correzione del quesito ' : 'Vai al quesito ') + c.n, c, () => {
            if (!beside) state.termMappa = false;
            runAndType(c.comando);
        });
}

/** Le alternative del quesito in corso si scelgono con un tocco, oltre che con la lettera (2.1.0). Il registro può
 * portare lo stesso quesito più volte, per esempio dopo INDIETRO: vale l'ultima copia scritta. */
function drawAnswers(grid, answered) {
    const last = new Map();
    for (const s of grid.scelte)
        if (s.viva && (!last.has(s.answer) || last.get(s.answer).y < s.y)) last.set(s.answer, s);
    for (const s of last.values()) {
        const id = 'term-scelta-' + s.answer;
        if (ui.hover === id && answered !== s.answer) renderer.roundRect(s.x, s.y, s.w, s.h, 7, color('#8ab8ff', 0.12));
        area(id, 'Risposta ' + s.answer, s, () => runAndType(s.answer));
    }
}

/** I concetti da riprendere aprono il loro modulo con un tocco (2.7.0); ogni riga vale per l'elenco in cui sta. */
function drawStudyLinks(t, grid) {
    for (const l of grid.legami) {
        const id = `term-studia-${l.n}-${l.riga}`;
        if (ui.hover === id) renderer.roundRect(l.x, l.y, l.w, l.h, 6, color('#ff9c8a', 0.14));
        area(id, 'Studia il concetto ' + l.n, l, () => {
            t.daStudiare = l.elenco;
            termCommand('STUDIA ' + l.n);
        });
    }
}

export function terminaleUI() {
    const t = state.terminal;
    if (!t) {
        openTerminal();
        return;
    }
    runQueue(t);
    if (tickTerminal(t, Date.now())) saveRun();
    const run = running(t),
        question = questionInView(t),
        figure = question?.figura || null,
        answered = run ? t.run.answers[question.id] : null,
        L = consoleLayout({ keys: compact => consoleKeys(t, compact), run, figure: !!figure }),
        mapOver = state.termMappa && !L.beside;
    if (!L.tight) drawHeading(run, L.mobile);
    if (drawChoice(run, L)) return;
    const grid = paintRegister(t, L.register, answered || null),
        sheet = t.scheda && !state.termRegistro && fogli?.attivi && !mapOver ? showSheet(t, L.register, grid) : null;
    drawRegisterAreas(t, L.register, grid, sheet);
    state.termFigura = mapOver ? null : L.picture;
    if (state.termFigura) paintFigura(renderer, palette, color, state.termFigura, figure);
    const mapShown = L.beside || (state.termMappa && t.run);
    if (mapShown) drawMap(t, L.map, L.beside);
    if (sheet) {
        // Le alternative del foglio entrano nell'elenco dei pulsanti con il loro posto sullo schermo, per la tastiera.
        if (run)
            for (const p of fogli.posti('quesito', 'scelta'))
                area('term-scelta-' + p.valore, 'Risposta ' + p.valore, p, () => runAndType(p.valore));
    } else if (L.beside || !mapShown) {
        drawAnswers(grid, answered);
        drawStudyLinks(t, grid);
    }
    drawTermKeys(L);
}

/** I pulsanti della console: le cinque lettere strette come tasti, i comandi larghi quanto serve alla parola. */
function drawTermKeys({ mobile, low, keys: { list, x, y: by, w: cw, h: bh, rows } }) {
    const peso = list.map(([l]) => (l.length === 1 ? 1 : l.length <= 3 ? 1.4 : 2.1));
    const per = Math.ceil(list.length / rows),
        gap = 8;
    let i0 = 0;
    for (let r = 0; r < rows; r++) {
        const fetta = list.slice(i0, i0 + per),
            pesi = peso.slice(i0, i0 + per);
        const somma = pesi.reduce((a, b) => a + b, 0),
            spazio = cw - (fetta.length - 1) * gap;
        let bx = x;
        fetta.forEach(([label, command], j) => {
            const bw = (spazio * pesi[j]) / somma;
            ui.button('term-' + command, label, bx, by + r * (bh + gap), bw, bh, () => runAndType(command), {
                key: '',
                active: command === 'MAPPA' && state.termMappa,
                disabled: command === 'PDF' && state.termStampa
            });
            bx += bw + gap;
        });
        i0 += per;
    }
    if (low) return; // in orizzontale l'avviso starebbe sopra il piè di pagina
    const ky = by + rows * (bh + 8) + 3;
    const avviso = state.termBusy
        ? 'Lettura della banca dei modelli…'
        : state.termStampa
          ? 'Composizione del risultato in PDF…'
          : mobile
            ? 'Tocca la console per scrivere; trascina per scorrere il registro.'
            : 'Scrivi il comando e premi Invio; rotella, trascinamento, ↑ ↓ e PagSu PagGiù scorrono il registro, Inizio e Fine vanno ai due capi, Esc torna indietro.';
    renderer.text(fit(avviso, cw, 'mini'), x, ky, 'mini', palette.dim);
}
