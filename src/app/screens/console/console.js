/** SIMULAZIONI: the console on screen, with its register and its keys. */
import { moduloPer } from '../../../quiz/padronanza.js';
import { chiave as chiaveScheda, scheda as schedaQuesito } from '../../../quiz/scheda.js';
import { tick as tickTerminal, trascorso as termTrascorso } from '../../../quiz/terminale.js';
import { keys as consoleKeys, paint as paintConsole, paintFigura, paintMappa } from '../../../quiz/vista.js';
import { clamp, color } from '../../../renderer.js';
import { C } from '../../../ui/toolkit.js';
import { fogli, moduleShelf, renderer, ui } from '../../core/context.js';
import { state, store } from '../../core/state.js';
import { fit } from '../../core/text.js';
import { motionReduced } from '../../core/units.js';
import { title } from '../../frame/title.js';
import { startEdit } from '../../input/editing.js';
import { banche, openTerminal, saveRun } from './bank.js';
import { sceltaUI } from './choice.js';
import { apriScelta, termCommand } from './commands.js';

export function terminaleUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        t = state.terminal;
    if (!t) {
        openTerminal();
        return;
    }
    if (state.termQueue && !state.termBusy) {
        const line = state.termQueue;
        state.termQueue = null;
        if (state.termAvanzati !== null) {
            t.avanzati = state.termAvanzati;
            state.termAvanzati = null;
        }
        termCommand(line);
    }
    if (tickTerminal(t, Date.now())) saveRun();
    const run = t.run && !t.run.ended;
    const scegliendo = !run && !!state.termScelta?.aperta;
    const corrente = run ? t.run.questions[t.run.index] : null,
        data = corrente ? t.run.answers[corrente.id] : null;
    const consultato = run
            ? corrente
            : t.run?.ended
              ? t.run.questions.find(q => q.id === t.lines.findLast?.(l => l.question)?.question)
              : null,
        figura = consultato?.figura || null;
    // 2.7.0: sul telefono la figura prende il posto del titolo, così la domanda resta sullo schermo con le alternative.
    // Su un telefono tenuto in orizzontale il titolo e la seconda fila di pulsanti coprirebbero la console: ne resta una.
    const bassa = h < 560,
        stretta = bassa || (mobile && !!figura && run);
    if (!stretta)
        title(
            'SIMULAZIONI / CONSOLE',
            scegliendo ? 'SCEGLI LA PROVA' : 'TERMINALE',
            mobile
                ? ''
                : scegliendo
                  ? 'Una disciplina intera, oppure soltanto le unità che ti servono.'
                  : run
                    ? 'Rispondi con una lettera; CONSEGNA chiude la prova e dà la valutazione.'
                    : 'SIM <codice unità> prova una sola unità, SIM <disciplina> una materia intera; SCEGLI apre la scelta delle unità.'
        );
    // La console tiene una colonna di lettura comoda invece di allargarsi a tutto lo schermo (2.1.0). 2.5.0: sugli
    // schermi larghi le sta accanto la mappa della prova, sugli altri la mappa si apre sopra il registro.
    const affianco = !mobile && !bassa && w >= 1180,
        lato = affianco ? (w >= 1500 ? 320 : 290) : 0;
    const larga = Math.min(w - 80, 1180 + (lato ? lato + 14 : 0)),
        x = mobile ? 12 : Math.max(40, Math.round((w - larga) / 2));
    const cw = mobile ? w - 24 : larga,
        y = stretta ? 108 : mobile ? 196 : 236;
    const tasti = consoleKeys(t, !affianco),
        rows = mobile && !bassa ? Math.ceil(tasti.length / (run ? 5 : 4)) : 1;
    const bh = mobile ? 42 : 44,
        by = h - (bassa ? 84 : mobile ? 118 : 110) - (rows - 1) * (bh + 8);
    const rect = { x, y, w: cw, h: Math.max(bassa ? 110 : 160, by - y - (bassa ? 8 : 16)) };
    const registro = lato ? { ...rect, w: cw - lato - 14 } : { ...rect };
    // 2.7.0: la figura del quesito: sotto la mappa sullo schermo largo, sopra il registro sugli altri.
    const altaFigura = figura
        ? lato
            ? Math.min(Math.round(rect.h * 0.42), 250)
            : Math.min(Math.round(rect.h * (stretta ? 0.3 : 0.38)), 220)
        : 0;
    const fianco = bassa && figura ? Math.min(260, Math.round(cw * 0.34)) : 0;
    if (fianco) registro.w -= fianco + 8;
    else if (altaFigura && !lato) {
        registro.y += altaFigura + 8;
        registro.h -= altaFigura + 8;
    }
    // 2.3.0: alla prima apertura, senza una prova in corso né un comando in arrivo, la pagina mostra la scelta.
    // Una prova in corso la chiude, perché la scelta vale soltanto prima di cominciare.
    if (!state.termScelta && !run && !state.termQueue && banche.registerData) apriScelta();
    if (run && state.termScelta) state.termScelta.aperta = false;
    if (state.termScelta?.aperta && banche.registerData) {
        sceltaUI(rect, by, bh, mobile && !bassa ? 2 : 1, mobile, bassa);
        return;
    }
    // 2.5.0: al posto della pioggia di glifi, gli effetti di uno schermo a fosfori: l'accensione quando si arriva
    // sulla pagina, la banda di ritraccia e la vignettatura. Con il moto disattivato restano soltanto le righe fisse.
    const vivo = !motionReduced(),
        adesso = Date.now();
    if (!state.termVisto || adesso - state.termVisto > 1500) state.termAcceso = adesso;
    state.termVisto = adesso;
    // Le righe nuove compaiono carattere per carattere, come su una telescrivente.
    const quante = t.lines.length;
    if (quante !== state.termRighe) {
        state.termSvela =
            vivo && quante > state.termRighe ? { righe: state.termGrid?.rows ?? 0, da: Date.now() } : null;
        state.termRighe = quante;
        state.termScroll = 0;
        state.termCapo = true;
    }
    if (state.termSvela && state.termGrid?.finito) state.termSvela = null;
    const due = v => String(v).padStart(2, '0'),
        oggi = new Date(adesso);
    // Under the sheet of the question the register stays at its end, so its pill does not show (3.1.0).
    if (t.scheda && !state.termRegistro && fogli?.attivi) {
        state.termScroll = 0;
        state.termCapo = false;
    }
    state.termGrid = paintConsole(renderer, C, color, registro, t, {
        input: state.termInput,
        caret: state.editing === 'terminale' && Math.floor(performance.now() / 500) % 2 === 0,
        scroll: state.termScroll,
        now: adesso,
        answered: data || null,
        svela: state.termSvela,
        crt: vivo ? { fase: performance.now() / 1000, acceso: state.termAcceso } : null,
        ora: `${due(oggi.getHours())}:${due(oggi.getMinutes())}`
    });
    if (state.termCapo) {
        state.termCapo = false;
        state.termScroll = state.termGrid.capo;
    }
    state.termScroll = clamp(state.termScroll, 0, state.termGrid.maxScroll);
    // 3.1.0: il quesito, o la sua correzione, sta in un foglio sopra il registro, con le formule composte; il pulsante
    // «Registro» lo toglie e riporta le righe della console.
    const G = state.termGrid,
        foglio =
            t.scheda && !state.termRegistro && fogli?.attivi && !(state.termMappa && !lato)
                ? fogli.mostra(
                      'quesito',
                      {
                          x: registro.x + 1,
                          y: registro.y + G.testa + 1,
                          w: registro.w - 2,
                          h: G.prompt.y - 5 - registro.y - G.testa
                      },
                      chiaveScheda(t),
                      () =>
                          schedaQuesito(t, {
                              studia: q => moduloPer(moduleShelf?.index, q.unita, q.concetti?.[0] || q.topic)
                          }),
                      {
                          classe: 'f-quesito',
                          scala: renderer.readingScale || 1,
                          etichetta: 'Quesito',
                          riserva: () => schedaQuesito(t, { formuleComposte: false }),
                          azione: d => {
                              if (d.azione === 'scelta') {
                                  termCommand(d.scelta);
                                  startEdit('terminale');
                              } else if (d.azione === 'registro') {
                                  state.termRegistro = true;
                                  startEdit('terminale');
                              } else if (d.azione === 'studia') moduleShelf?.openModule(d.modulo, { from: 'ricerca' });
                          }
                      }
                  )
                : null;
    // Il tocco sulla console porta a scrivere. Questo rettangolo entra nell'elenco prima delle alternative, perché
    // l'ultimo pulsante aggiunto è quello che risponde al tocco: messo in fondo, copriva le alternative e un tocco
    // su una risposta apriva soltanto la tastiera (2.2.0).
    ui.buttons.push({
        id: 'term-focus',
        label: 'Scrivi un comando',
        x: registro.x,
        y: registro.y,
        w: registro.w,
        h: registro.h,
        action: () => startEdit('terminale')
    });
    // 2.5.0: la barra di scorrimento si afferra e si trascina; la pastiglia in fondo riporta alle ultime righe.
    const guida = foglio ? null : state.termGrid.guida;
    if (t.scheda && state.termRegistro && fogli?.attivi)
        ui.button(
            'term-scheda',
            'QUESITO COMPOSTO',
            registro.x + registro.w - 190,
            registro.y + G.testa + 6,
            172,
            30,
            () => {
                state.termRegistro = false;
                startEdit('terminale');
            },
            { small: true, key: '' }
        );
    if (guida)
        ui.buttons.push({
            id: 'term-barra',
            label: 'Scorri il registro',
            x: guida.x,
            y: guida.y,
            w: guida.w,
            h: guida.h,
            action: () => {}
        });
    const fondo = foglio ? null : state.termGrid.fondo;
    if (fondo)
        ui.buttons.push({
            id: 'term-fondo',
            label: 'Torna alle ultime righe',
            ...fondo,
            action: () => {
                state.termScroll = 0;
                startEdit('terminale');
            }
        });
    // La mappa della prova: accanto al registro, oppure sopra di esso quando la si apre sul telefono.
    const sec = run ? termTrascorso(t, adesso) : 0,
        ore = Math.floor(sec / 3600);
    const orologio = run
        ? (ore ? ore + ':' : '') + due(ore ? Math.floor(sec / 60) % 60 : Math.floor(sec / 60)) + ':' + due(sec % 60)
        : '';
    const storia = store.data.simulazioni || [];
    state.termFigura =
        altaFigura && !(state.termMappa && !lato)
            ? lato
                ? { x: x + cw - lato, y: y + rect.h - altaFigura, w: lato, h: altaFigura }
                : fianco
                  ? { x: x + cw - fianco, y: rect.y, w: fianco, h: rect.h }
                  : { x: rect.x, y: rect.y, w: rect.w, h: altaFigura }
            : null;
    if (state.termFigura) paintFigura(renderer, C, color, state.termFigura, figura);
    const vediMappa = lato || (state.termMappa && t.run);
    if (vediMappa) {
        const mr = lato
            ? { x: x + cw - lato, y, w: lato, h: rect.h - (altaFigura ? altaFigura + 8 : 0) }
            : { x: rect.x + 6, y: rect.y + 6, w: rect.w - 12, h: rect.h - 12 };
        const m = paintMappa(renderer, C, color, mr, t, {
            now: adesso,
            hover: ui.hover,
            storia,
            orologio,
            sopra: !lato
        });
        if (!lato) {
            ui.buttons.push({ id: 'term-mappa-sfondo', label: 'Mappa della prova', ...mr, action: () => {} });
            ui.button(
                'term-mappa-chiudi',
                'CHIUDI',
                mr.x + mr.w - 92,
                mr.y + 4,
                84,
                26,
                () => {
                    state.termMappa = false;
                },
                { small: true }
            );
        }
        for (const c of m.celle)
            ui.buttons.push({
                id: c.id,
                label: (t.run?.ended ? 'Correzione del quesito ' : 'Vai al quesito ') + c.n,
                x: c.x,
                y: c.y,
                w: c.w,
                h: c.h,
                action: () => {
                    if (!lato) state.termMappa = false;
                    termCommand(c.comando);
                    startEdit('terminale');
                }
            });
        if (!lato) {
            drawTermKeys(t, tasti, x, by, cw, bh, rows, mobile);
            return;
        }
    }
    // Le alternative del quesito in corso si scelgono con un tocco, oltre che con la lettera (2.1.0).
    // Il registro può portare lo stesso quesito più volte, per esempio dopo INDIETRO: vale l'ultima copia scritta.
    const ultime = new Map();
    if (foglio) {
        // Le alternative del foglio entrano nell'elenco dei pulsanti con il loro posto sullo schermo, per la tastiera.
        if (run)
            for (const p of fogli.posti('quesito', 'scelta'))
                ui.buttons.push({
                    id: 'term-scelta-' + p.valore,
                    label: 'Risposta ' + p.valore,
                    x: p.x,
                    y: p.y,
                    w: p.w,
                    h: p.h,
                    action: () => {
                        termCommand(p.valore);
                        startEdit('terminale');
                    }
                });
        drawTermKeys(t, tasti, x, by, cw, bh, rows, mobile);
        return;
    }
    for (const s of state.termGrid.scelte)
        if (s.viva && (!ultime.has(s.answer) || ultime.get(s.answer).y < s.y)) ultime.set(s.answer, s);
    for (const s of ultime.values()) {
        if (ui.hover === 'term-scelta-' + s.answer && data !== s.answer)
            renderer.roundRect(s.x, s.y, s.w, s.h, 7, color('#8ab8ff', 0.12));
        ui.buttons.push({
            id: 'term-scelta-' + s.answer,
            label: 'Risposta ' + s.answer,
            x: s.x,
            y: s.y,
            w: s.w,
            h: s.h,
            action: () => {
                termCommand(s.answer);
                startEdit('terminale');
            }
        });
    }
    // 2.7.0: i concetti da riprendere aprono il loro modulo con un tocco; ogni riga vale per l'elenco in cui sta.
    for (const l of state.termGrid.legami) {
        const id = `term-studia-${l.n}-${l.riga}`;
        if (ui.hover === id) renderer.roundRect(l.x, l.y, l.w, l.h, 6, color('#ff9c8a', 0.14));
        ui.buttons.push({
            id,
            label: 'Studia il concetto ' + l.n,
            x: l.x,
            y: l.y,
            w: l.w,
            h: l.h,
            action: () => {
                t.daStudiare = l.elenco;
                termCommand('STUDIA ' + l.n);
            }
        });
    }
    drawTermKeys(t, tasti, x, by, cw, bh, rows, mobile);
}

/** I pulsanti della console: le cinque lettere strette come tasti, i comandi larghi quanto serve alla parola. */
function drawTermKeys(t, list, x, by, cw, bh, rows, mobile) {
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
            ui.button(
                'term-' + command,
                label,
                bx,
                by + r * (bh + gap),
                bw,
                bh,
                () => {
                    termCommand(command);
                    startEdit('terminale');
                },
                {
                    small: mobile,
                    key: '',
                    active: command === 'MAPPA' && state.termMappa,
                    disabled: command === 'PDF' && state.termStampa
                }
            );
            bx += bw + gap;
        });
        i0 += per;
    }
    if (renderer.h < 560) return; // in orizzontale l'avviso starebbe sopra il piè di pagina
    const ky = by + rows * (bh + 8) + 3;
    const avviso = state.termBusy
        ? 'Lettura della banca dei modelli…'
        : state.termStampa
          ? 'Composizione del risultato in PDF…'
          : mobile
            ? 'Tocca la console per scrivere; trascina per scorrere il registro.'
            : 'Scrivi il comando e premi Invio; rotella, trascinamento, ↑ ↓ e PagSu PagGiù scorrono il registro, Inizio e Fine vanno ai due capi, Esc torna indietro.';
    renderer.text(fit(avviso, cw, 'mini'), x, ky, 'mini', C.dim);
}
