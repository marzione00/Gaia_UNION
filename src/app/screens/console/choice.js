/** The choice of the topics of a simulation. */
import { parola } from '../../../lingua.js';
import {
    alterna,
    ambitoDi,
    DISCIPLINE as SCELTA_DISCIPLINE,
    quesitiDi,
    riallinea,
    tutteNessuna,
    unitaDi
} from '../../../quiz/scelta.js';
import { scopeLabel } from '../../../quiz/simulazione.js';
import { clamp, color } from '../../../renderer/math.js';
import { palette } from '../../../ui/toolkit.js';
import { catalogue, renderer, ui } from '../../core/context.js';
import { asset } from '../../core/resources.js';
import { state } from '../../core/state.js';
import { fit } from '../../core/text.js';
import { startEdit } from '../../input/editing.js';
import { banche } from './bank.js';
import { nomeScelta, termCommand } from './commands.js';

/** The disciplines: one without units stays off and says it is being prepared. */
function drawDisciplines({ w0, reg, sc, mobile, x0, rect, pad }) {
    // Le discipline: una senza unità resta spenta e dice che è in preparazione.
    const tw = (w0 - 3 * 8) / 4;
    SCELTA_DISCIPLINE.forEach((d, i) => {
        const tutte = unitaDi(reg, d, sc.avanzati),
            vuota = !tutte.length;
        const etichetta = mobile
            ? ['MAT', 'FIS', 'CHI', 'BIO'][i]
            : vuota
              ? parola(d) + ' · in preparazione'
              : `${parola(d)} · ${tutte.length} unità`;
        ui.button(
            'scelta-disc-' + i,
            etichetta,
            x0 + i * (tw + 8),
            rect.y + pad,
            tw,
            38,
            () => {
                sc.disciplina = d;
                sc.pagina = 0;
            },
            {
                active: sc.disciplina === d,
                disabled: vuota,
                aria: vuota
                    ? parola(d) + ': banche in preparazione'
                    : `Prova di ${parola(d.toLowerCase())}: ${tutte.length} unità`
            }
        );
    });
}

/** The units, one box each, in pages when they do not fit. */
function drawUnits({ tutte, sc, per, x0, cols, cw, gap, gy, th, prese, mobile }) {
    tutte.slice(sc.pagina * per, (sc.pagina + 1) * per).forEach((u, i) => {
        const bx = x0 + (i % cols) * (cw + gap),
            byy = gy + Math.floor(i / cols) * (th + gap),
            presa = prese.has(u);
        ui.button('scelta-u-' + u, '', bx, byy, cw, th, () => alterna(sc, u), {
            aria: (presa ? 'Togli ' : 'Prendi ') + nomeScelta(u)
        });
        // La casella: piena e con il segno quando l'unità è presa.
        const cx = bx + 12,
            cy = byy + th / 2 - 9;
        renderer.roundRect(
            cx,
            cy,
            18,
            18,
            4,
            presa ? palette.lime : color('#0b1626', 1),
            presa ? palette.lime : palette.dim,
            1
        );
        if (presa) renderer.text('✓', cx + 3, cy + 1, 'mini', color('#04121c'));
        renderer.text(
            fit(nomeScelta(u), cw - 50, mobile ? 'micro' : 'mini'),
            cx + 28,
            byy + th / 2 - 8,
            mobile ? 'micro' : 'mini',
            presa ? palette.pale : palette.muted
        );
    });
}

/** At the bottom, in place of the keys of the console. */
function drawActions({ ambito, nq, sc, mobile, quante, tutte, reg, t, bassa, rect, by, bh }) {
    // In fondo, al posto dei pulsanti della console: avvia, tutte o nessuna sul telefono, avanzati, terminale.
    const azioni = [
        [
            ambito ? `AVVIA LA PROVA · ${nq} QUESITI` : 'AVVIA LA PROVA',
            () => {
                sc.aperta = false;
                termCommand('SIM ' + ambito);
                startEdit('terminale');
            },
            { active: !!ambito, disabled: !ambito },
            2.4,
            'scelta-avvia'
        ],
        ...(mobile
            ? [
                  [
                      quante === tutte.length ? 'NESSUNA' : 'TUTTE',
                      () => tutteNessuna(sc, reg, quante !== tutte.length),
                      {},
                      1,
                      'scelta-tutte'
                  ]
              ]
            : []),
        [t.avanzati ? 'SOLO BASE' : 'AVANZATI', () => termCommand('AVANZATI'), {}, 1, 'scelta-avanzati'],
        [
            'DOCENTE',
            () => {
                location.href = asset('leggera.html') + '#/docente';
            },
            {},
            1,
            'scelta-docente'
        ],
        [
            'TERMINALE',
            () => {
                sc.aperta = false;
                startEdit('terminale');
            },
            {},
            1,
            'scelta-terminale'
        ]
    ];
    // Sul telefono l'avvio prende da solo la prima riga e gli altri tre stanno sotto.
    const file = mobile && !bassa ? [azioni.slice(0, 1), azioni.slice(1)] : [azioni];
    file.forEach((fila, r) => {
        const somma = fila.reduce((n, a) => n + a[3], 0),
            spazio = rect.w - (fila.length - 1) * 8;
        let bx = rect.x;
        for (const [etichetta, azione, opz, peso, id] of fila) {
            const bw = (spazio * peso) / somma;
            ui.button(id, etichetta, bx, by + r * (bh + 8), bw, bh, azione, { ...opz });
            bx += bw + 8;
        }
    });
    ui.buttons.find(b => b.id === 'scelta-avvia').label = ambito
        ? `Avvia la prova: ${nq} quesiti su ${scopeLabel(ambito)}`
        : 'Prendi almeno una unità';
    ui.buttons.find(b => b.id === 'scelta-docente').label =
        'Prova per la classe: collegamento, codice QR e fogli da stampare';
    ui.buttons.find(b => b.id === 'scelta-terminale').label = 'Torna al terminale e scrivi i comandi';
}

/**
 * La scelta della prova sulla pagina della console (2.3.0): in alto le quattro discipline, sotto le unità della
 * disciplina in vista, ciascuna con la sua casella, e in fondo il pulsante che avvia la prova su quelle prese.
 */
export function sceltaUI(rect, by, bh, rows, mobile, bassa = false) {
    const reg = banche.registerData,
        sc = state.termScelta,
        t = state.terminal;
    riallinea(sc, reg, !!t.avanzati);
    ui.panel(rect.x, rect.y, rect.w, rect.h, palette.cyan, 0.9);
    const pad = mobile ? 12 : 18,
        x0 = rect.x + pad,
        w0 = rect.w - pad * 2;
    drawDisciplines({ w0, reg, sc, mobile, x0, rect, pad });
    // Le unità nell'ordine del catalogo, lo stesso della pagina ARGOMENTI.
    const posto = u => {
        const i = catalogue.modules.findIndex(m => m.id === u);
        return i < 0 ? 1e6 : i;
    };
    const tutte = unitaDi(reg, sc.disciplina, sc.avanzati).sort((a, b) => posto(a) - posto(b)),
        prese = sc.scelte[sc.disciplina] || new Set();
    const quante = tutte.filter(u => prese.has(u)).length,
        ambito = ambitoDi(sc, reg),
        nq = quesitiDi(sc, reg);
    // Che cosa darà la prova, in una riga: la disciplina intera, una sola unità, o alcune unità.
    const spiega = !ambito
        ? 'Prendi almeno una unità per avviare la prova.'
        : ambito.includes(',')
          ? `${quante} unità prese su ${tutte.length}: prova di ${nq} quesiti presi a turno da quelle unità.`
          : quante === 1
            ? `Una sola unità: prova di ${nq} quesiti su quell'unità.`
            : `Tutte le ${tutte.length} unità: prova complessiva di ${nq} quesiti su tutta la disciplina.`;
    const ry = rect.y + pad + 38 + 14;
    if (mobile)
        ui.wrap(
            bassa ? fit(spiega, w0 - 210, 'micro') : spiega,
            x0,
            ry,
            w0,
            ambito ? palette.lime : palette.amber,
            17,
            2,
            'micro'
        );
    else ui.text(fit(spiega, w0 - 250, 'mini'), x0, ry + 6, 'mini', ambito ? palette.lime : palette.amber);
    if (!mobile) {
        ui.button('scelta-tutte', 'TUTTE', x0 + w0 - 236, ry, 112, 30, () => tutteNessuna(sc, reg, true), {
            disabled: quante === tutte.length
        });
        ui.button('scelta-nessuna', 'NESSUNA', x0 + w0 - 116, ry, 116, 30, () => tutteNessuna(sc, reg, false), {
            disabled: !quante
        });
    }
    // Le unità, una casella ciascuna, a pagine quando non ci stanno tutte.
    const cols = bassa ? (rect.w >= 700 ? 3 : 2) : mobile ? 1 : rect.w >= 1050 ? 3 : 2,
        gy = ry + (mobile ? (bassa ? 24 : 42) : bassa ? 38 : 44),
        th = bassa ? 34 : mobile ? 40 : 44,
        gap = bassa ? 6 : 8;
    const righe = Math.max(1, Math.floor((rect.y + rect.h - (bassa ? 2 : pad + 40) - gy) / (th + gap)));
    const per = righe * cols,
        pagine = Math.max(1, Math.ceil(tutte.length / per));
    sc.pagina = clamp(sc.pagina, 0, pagine - 1);
    const cw = (w0 - (cols - 1) * gap) / cols;
    drawUnits({ tutte, sc, per, x0, cols, cw, gap, gy, th, prese, mobile });
    if (pagine > 1) {
        // Con poca altezza le pagine si girano accanto alla spiegazione invece che in fondo al riquadro.
        const py = bassa ? ry - 10 : rect.y + rect.h - pad - 32,
            px = bassa ? x0 + w0 - (mobile ? 196 : 446) : x0,
            ph = bassa ? 28 : 32;
        ui.button('scelta-prec', '◂', px, py, 44, ph, () => sc.pagina--, { disabled: sc.pagina === 0 });
        ui.button('scelta-succ', '▸', px + 52, py, 44, ph, () => sc.pagina++, {
            disabled: sc.pagina >= pagine - 1
        });
        ui.text(`pagina ${sc.pagina + 1} di ${pagine}`, px + 108, py + (bassa ? 7 : 9), 'micro', palette.muted);
    }
    drawActions({ ambito, nq, sc, mobile, quante, tutte, reg, t, bassa, rect, by, bh });
    const avviso = mobile
        ? 'Tocca le unità da prendere, poi avvia la prova.'
        : 'Prendi una disciplina e, dentro di essa, le unità che vuoi; con tutte le unità la prova è quella complessiva della materia.';
    if (!bassa) renderer.text(fit(avviso, rect.w, 'mini'), rect.x, by + rows * (bh + 8) + 3, 'mini', palette.dim);
}
