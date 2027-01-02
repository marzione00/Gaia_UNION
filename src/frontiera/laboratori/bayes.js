/** Laboratorio «Teorema di Bayes» (3.6.0): mille casi disegnati uno per uno, tre probabilità da spostare e la
 * fiducia che resta dopo un segnale. Un secondo segnale riparte da quella fiducia. */
import { bayes } from '../probabilita.js';
import { numero, numeroTeX } from '../calcolo.js';
import { el, sv, formula, pulsante, scelta, cornice } from './comune.js';

const COL = 40,
    RIG = 25,
    QUANTI = COL * RIG,
    perc = x => numero(x * 100, x > 0.0995 && x < 0.9995 ? 1 : 2) + '%';
const STORIE = {
    esame: {
        nome: 'Un esame medico',
        con: 'malati',
        senza: 'sani',
        si: 'positivi',
        no: 'negativi',
        prima: 'malati su cento persone',
        vero: 'positivi su cento malati',
        falso: 'positivi su cento sani',
        frase: (a, b) => `Su 1000 persone gli esami positivi sono ${a}: ${b} riguardano malati.`
    },
    posta: {
        nome: 'La posta indesiderata',
        con: 'indesiderati',
        senza: 'buoni',
        si: 'con la parola',
        no: 'senza la parola',
        prima: 'indesiderati su cento messaggi',
        vero: 'con la parola su cento indesiderati',
        falso: 'con la parola su cento buoni',
        frase: (a, b) => `Su 1000 messaggi ${a} contengono la parola: ${b} sono indesiderati.`
    },
    allarme: {
        nome: 'Un allarme',
        con: 'giorni con guasto',
        senza: 'giorni normali',
        si: 'con allarme',
        no: 'senza allarme',
        prima: 'giorni con guasto su cento',
        vero: 'allarmi su cento guasti',
        falso: 'allarmi su cento giorni normali',
        frase: (a, b) => `Su 1000 giorni l’allarme suona ${a} volte: ${b} con un guasto vero.`
    }
};

export function crea(radice, { storia, prima = 1, vero = 90, falso = 5 } = {}) {
    const L = cornice(radice, 'Teorema di Bayes: frequenze su mille casi', 'lab-bayes'),
        inizio = { prima, vero, falso },
        v = { ...inizio };
    const libera = !storia;
    let S = STORIE[storia || 'esame'],
        segnali = 1;
    const quadro = sv('svg', {
            viewBox: `0 0 ${COL * 10 + 4} ${RIG * 10 + 4}`,
            class: 'lab-piano lab-folla',
            role: 'img'
        }),
        chiave = el('ul', { class: 'lab-chiave' }),
        esito = el('p', { class: 'lab-esito' }),
        conto = el('div', { class: 'lab-formula' }),
        corse = el('div', { class: 'lab-corse' }),
        punti = Array.from({ length: QUANTI }, (_, k) =>
            sv('circle', { cx: 7 + Math.floor(k / RIG) * 10, cy: 7 + (k % RIG) * 10, r: 3.9 })
        );
    quadro.append(...punti);
    const campi = { prima: [0, 100, 0.1], vero: [0, 100, 1], falso: [0, 100, 0.5] },
        cursori = {};
    function righe() {
        corse.replaceChildren(
            ...Object.entries(campi).map(([k, [min, max, step]]) => {
                const o = el('output', { class: 'lab-conto' }),
                    i = el('input', {
                        type: 'range',
                        min,
                        max,
                        step,
                        value: v[k],
                        'aria-label': S[k],
                        oninput: () => {
                            v[k] = Number(i.value);
                            segnali = 1;
                            mostra();
                        }
                    });
                cursori[k] = [i, o];
                return el('label', { class: 'lab-dose' }, el('span', {}, S[k]), i, o);
            })
        );
    }
    function mostra() {
        for (const k in campi) {
            cursori[k][0].value = v[k];
            cursori[k][1].textContent = numero(v[k], 1);
        }
        const [a, s, f] = [v.prima, v.vero, v.falso].map(x => x / 100),
            B = bayes(a, s, f),
            M = Math.round(QUANTI * a),
            MS = Math.round(QUANTI * a * s),
            F = Math.round(QUANTI * (1 - a) * f),
            tinta = k => (k < MS ? 'giusto' : k < M ? 'perso' : k < M + F ? 'falso' : 'quieto'),
            n = numeroTeX;
        punti.forEach((p, k) => p.setAttribute('class', tinta(k)));
        quadro.setAttribute('aria-label', S.frase(MS + F, MS));
        chiave.replaceChildren(
            ...[
                ['giusto', MS, S.con, S.si],
                ['perso', M - MS, S.con, S.no],
                ['falso', F, S.senza, S.si],
                ['quieto', QUANTI - M - F, S.senza, S.no]
            ].map(([c, q, x, y]) => el('li', { class: c }, el('i', {}), el('b', {}, String(q)), ` ${x}, ${y}`))
        );
        esito.textContent =
            `${S.frase(MS + F, MS)} ` +
            (B.segnale
                ? `Dopo il segnale la fiducia passa da ${perc(a)} a ${perc(B.dopo)}.`
                : 'Con questi numeri il segnale non arriva mai.') +
            (segnali > 1 ? ` È il segnale numero ${segnali}.` : '');
        L.di(esito.textContent);
        formula(
            conto,
            B.segnale
                ? `P=\\frac{${n(s, 3)}\\cdot ${n(a, 4)}}{${n(s, 3)}\\cdot ${n(a, 4)}+${n(f, 4)}\\cdot ${n(1 - a, 4)}}=\\frac{${n(s * a, 5)}}{${n(B.segnale, 5)}}=${n(B.dopo, 3)}`
                : 'P(E)=0'
        );
        ancora.disabled = !B.segnale || B.dopo > 0.9999;
    }
    const ancora = pulsante('Arriva un secondo segnale', () => {
            v.prima = bayes(v.prima / 100, v.vero / 100, v.falso / 100).dopo * 100;
            segnali++;
            mostra();
        }),
        daccapo = pulsante('Ricomincia', () => {
            Object.assign(v, inizio);
            segnali = 1;
            mostra();
        });
    if (libera)
        L.comandi.append(
            scelta(
                'Storia',
                Object.entries(STORIE).map(([k, s]) => [k, s.nome]),
                'esame',
                x => {
                    S = STORIE[x];
                    righe();
                    mostra();
                }
            )
        );
    L.corpo.append(
        el('div', { class: 'lab-figura' }, quadro, chiave),
        el('div', { class: 'lab-lato' }, corse, esito, conto, el('div', { class: 'lab-riga' }, ancora, daccapo))
    );
    righe();
    mostra();
    return { chiudi: L.chiudi, stato: () => ({ ...v, segnali }) };
}
