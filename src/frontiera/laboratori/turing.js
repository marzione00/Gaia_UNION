/** Laboratorio «Macchina di Turing» (3.2.0): il nastro, la testina, la tabella delle regole e l'esecuzione a passi. La macchina
 * si può riscrivere come testo, e la storia del nastro si vede tutta insieme (3.11.0). */
import { macchina, esegui, scritto, VUOTO } from '../automi.js';
import { aParole, casella, el, pulsante, scelta, cornice, passi, sv } from './comune.js';
import { alfabetoDi, leggiMacchina, MACCHINE, scriviMacchina } from './turing/macchine.js';

const MASSIMO = 600,
    /** Quanti passi mostra al più la storia del nastro. */
    STORIA = 220;
const segno = s => (s === VUOTO ? '␣' : s);

/** La storia del nastro: una riga per passo, con le caselle scritte e il punto dov'era la testina. */
function storia(P, ora) {
    const righe = P.slice(0, STORIA),
        da = Math.min(...righe.map(p => Math.min(p.da, p.testa))),
        a = Math.max(...righe.map(p => Math.max(p.da + p.celle.length - 1, p.testa))),
        c = Math.min(12, 440 / (a - da + 1)),
        h = Math.min(8, Math.max(2.4, 420 / righe.length)),
        simboli = [...new Set(righe.flatMap(p => p.celle))].filter(x => x !== VUOTO).sort(),
        x0 = (460 - c * (a - da + 1)) / 2,
        quadri = simboli.map(() => '');
    let teste = '';
    const via = (x, t) =>
        `M${(x0 + (x - da) * c).toFixed(1)} ${(4 + t * h).toFixed(1)}h${c.toFixed(1)}v${h.toFixed(1)}h-${c.toFixed(1)}z`;
    righe.forEach((p, t) => {
        p.celle.forEach((s, k) => s !== VUOTO && (quadri[simboli.indexOf(s)] += via(p.da + k, t)));
        teste += via(p.testa, t);
    });
    return sv(
        'svg',
        {
            viewBox: `0 0 460 ${(8 + righe.length * h).toFixed(1)}`,
            class: 'lab-piano lab-storia',
            role: 'img',
            'aria-label': `Storia del nastro in ${righe.length} righe`
        },
        quadri.map((d, k) => sv('path', { d: d || 'M0 0', class: `simbolo-${k % 5}` })),
        sv('path', { d: teste, class: 'testine' }),
        sv('rect', {
            x: 1,
            y: (4 + Math.min(ora, righe.length - 1) * h).toFixed(1),
            width: 458,
            height: h.toFixed(1),
            class: 'riga-ora'
        })
    );
}

export function crea(
    radice,
    {
        macchina: quale = 'incremento',
        regole: testo = null,
        parola = null,
        scelte = Object.keys(MACCHINE),
        storia: conStoria = false
    } = {}
) {
    const L = cornice(radice, 'Macchina di Turing: il nastro e le regole', 'lab-turing'),
        /** La macchina scritta nella configurazione o dallo studente: vive accanto a quelle pronte. */
        SCRITTA = {
            nome: 'Scritta qui',
            spiega: 'Le regole sono quelle scritte sotto, una per riga.',
            parola: parola ?? ''
        };
    let id = testo ? null : quale,
        M = testo ? leggiMacchina([].concat(testo).join('\n')) : macchina(MACCHINE[id].m),
        alfabeto = testo ? alfabetoDi(M) : MACCHINE[id].alfabeto,
        p = parola ?? MACCHINE[id]?.parola ?? '',
        mostraStoria = conStoria,
        T;
    const questa = () => (id ? MACCHINE[id] : SCRITTA);
    const nastro = el('div', { class: 'lab-nastro largo' }),
        nota = el('p', { class: 'lab-esito' }),
        regole = el('div', { class: 'lab-tabella' }),
        spiega = el('p', { class: 'lab-spiega' }),
        avviso = el('p', { class: 'lab-avviso', role: 'alert' }),
        disegno = el('div', { class: 'lab-storia-nastro' }),
        editor = el('textarea', {
            class: 'lab-editor',
            rows: 8,
            spellcheck: 'false',
            autocapitalize: 'off',
            'aria-label': 'Regole della macchina'
        }),
        sbaglio = el('p', { class: 'lab-avviso', role: 'alert' });
    const campo = el('input', {
            type: 'text',
            value: p,
            maxlength: 16,
            spellcheck: 'false',
            autocapitalize: 'none',
            autocomplete: 'off',
            oninput: () => {
                p = campo.value.trim();
                lancia();
            }
        }),
        comandi = passi(mostra, { ritmo: 600, nome: 'Esecuzione della macchina' });
    const mossa = m => (m > 0 ? 'destra' : m < 0 ? 'sinistra' : 'ferma');
    function lancia() {
        const buoni = [...p].filter(x => alfabeto.includes(x)).join('');
        avviso.textContent = buoni === p ? '' : `Questa macchina legge soltanto ${aParole([...alfabeto])}.`;
        T = esegui(M, buoni, MASSIMO);
        comandi.nuovi(T.passi.length);
    }
    function tabella() {
        regole.replaceChildren(
            el(
                'table',
                {},
                el(
                    'thead',
                    {},
                    el(
                        'tr',
                        {},
                        ['Stato', 'Legge', 'Scrive', 'Si sposta', 'Nuovo stato'].map(t => el('th', { scope: 'col' }, t))
                    )
                ),
                el(
                    'tbody',
                    {},
                    Object.entries(M.delta).map(([k, [q, b, m]]) => {
                        const i = k.lastIndexOf(',');
                        return el(
                            'tr',
                            { 'data-regola': k },
                            el('td', {}, k.slice(0, i)),
                            el('td', {}, segno(k.slice(i + 1))),
                            el('td', {}, segno(b)),
                            el('td', {}, mossa(m)),
                            el('td', {}, q)
                        );
                    })
                )
            )
        );
        spiega.textContent = questa().spiega;
        editor.value = scriviMacchina(M);
        editor.rows = Math.min(14, Object.keys(M.delta).length + 1);
        sbaglio.textContent = '';
    }
    function mostra(i) {
        const m = T.passi[i],
            fine = i === T.passi.length - 1,
            da = Math.min(m.da, m.testa - 1) - 1,
            a = Math.max(m.da + m.celle.length - 1, m.testa + 1) + 1;
        nastro.replaceChildren(
            ...Array.from({ length: a - da + 1 }, (_, k) => {
                const x = da + k,
                    s = m.celle[x - m.da] ?? VUOTO;
                return el('span', { class: (x === m.testa ? 'qui' : '') + (s === VUOTO ? ' vuota' : '') }, segno(s));
            })
        );
        const q = nastro.querySelector('.qui');
        if (q && nastro.scrollWidth > nastro.clientWidth) nastro.scrollLeft = q.offsetLeft - nastro.clientWidth / 2;
        // La regola in evidenza è quella che si sta per applicare.
        const prossima = T.passi[i + 1]?.regola;
        regole
            .querySelectorAll('tr[data-regola]')
            .forEach(r => r.classList.toggle('qui', r.dataset.regola === prossima));
        const r = prossima ? M.delta[prossima] : null,
            letto = segno(m.celle[m.testa - m.da] ?? VUOTO);
        let t = r
            ? `Stato ${m.stato}, legge ${letto}: scrive ${segno(r[1])}, ${r[2] ? `si sposta a ${mossa(r[2])}` : 'resta ferma'} e ${r[0] === m.stato ? 'resta in questo stato' : 'passa allo stato ' + r[0]}.`
            : `Stato ${m.stato}.`;
        if (fine)
            t =
                T.esito === 'continua'
                    ? `Dopo ${MASSIMO} passi la macchina lavora ancora.`
                    : T.esito === 'accetta'
                      ? ['palindromi', 'uguali'].includes(id)
                          ? `Accettata in ${T.passi.length - 1} passi.`
                          : id?.startsWith('castoro')
                            ? `Ferma dopo ${T.passi.length - 1} passi, con ${m.celle.filter(x => x === '1').length} segni sul nastro.`
                            : `Finito in ${T.passi.length - 1} passi. ${scritto(m) ? `Sul nastro c’è ${scritto(m)}.` : 'Il nastro è vuoto.'}`
                      : `Rifiutata in ${T.passi.length - 1} passi, nello stato ${m.stato}.`;
        nota.className = 'lab-esito' + (fine ? (T.esito === 'accetta' ? ' si' : ' no') : '');
        nota.textContent = t;
        L.di(t);
        disegno.replaceChildren(...(mostraStoria ? [storia(T.passi, i)] : []));
    }
    /** Passa a un'altra macchina, pronta oppure scritta nell'editor. */
    function cambia(nuova, macchinaNuova) {
        id = nuova;
        M = macchinaNuova;
        alfabeto = id ? MACCHINE[id].alfabeto : alfabetoDi(M);
        tabella();
        lancia();
    }
    if (scelte.length > 1 && !testo)
        L.comandi.append(
            scelta(
                'Macchina',
                scelte.map(k => [k, MACCHINE[k].nome]),
                id,
                k => {
                    p = campo.value = MACCHINE[k].parola;
                    cambia(k, macchina(MACCHINE[k].m));
                }
            )
        );
    L.comandi.append(
        el('label', { class: 'lab-campo' }, el('span', {}, 'Parola'), campo),
        casella('storia del nastro', mostraStoria, v => {
            mostraStoria = v;
            mostra(comandi.i);
        })
    );
    L.corpo.append(
        el('div', { class: 'lab-largo' }, nastro, avviso, spiega, disegno),
        el('details', { class: 'lab-altro lab-largo', open: true }, el('summary', {}, 'Le regole'), regole),
        el(
            'details',
            { class: 'lab-altro lab-largo', open: Boolean(testo) },
            el('summary', {}, 'La macchina scritta come testo'),
            el(
                'p',
                { class: 'lab-spiega' },
                'Una regola per riga: stato, simbolo letto, due punti, simbolo scritto, mossa, nuovo stato. La mossa è > a destra, < a sinistra, = ferma; _ è la casella vuota. Si parte dallo stato della prima riga.'
            ),
            editor,
            el(
                'div',
                { class: 'lab-riga' },
                pulsante('Costruisci', () => {
                    try {
                        cambia(null, leggiMacchina(editor.value));
                    } catch (e) {
                        sbaglio.textContent = `Da rivedere: ${e.message}.`;
                    }
                })
            ),
            sbaglio
        )
    );
    L.guida.append(nota, comandi.nodo);
    tabella();
    lancia();
    return {
        chiudi() {
            comandi.ferma();
            L.chiudi();
        },
        stato: () => ({ id, esito: T.esito, passi: T.passi.length }),
        vai: comandi.vai
    };
}
