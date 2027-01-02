/** Laboratorio «Serie di Fourier» (3.7.0): un'onda ricostruita sommando seni e coseni, con l'ampiezza di ciascuno e la parte di
 * energia raccolta. */
import { ONDE, armoniche, quota } from '../analisi.js';
import { numero, numeroTeX } from '../calcolo.js';
import { casella, cornice, corsa, el, elenco, formula, scelta, sv } from './comune.js';
import { LARGO, Piano } from './piano.js';

const { PI } = Math,
    NOMI = {
        quadra: 'Onda quadra',
        dente: 'Dente di sega',
        triangolo: 'Onda triangolare',
        impulso: 'Impulso ripetuto'
    },
    /** La finestra verticale di ciascuna onda. */
    FINESTRE = { quadra: [-1.45, 1.45], dente: [-4.2, 4.2], triangolo: [-0.5, 3.7], impulso: [-0.35, 1.35] },
    MASSIMO = 60,
    /** Quante armoniche si disegnano una per una, e quanti termini entrano nella formula. */
    SINGOLE = 6,
    TERMINI = 4,
    NULLO = 1e-9;

const ampiezza = ({ a, b }, n) => Math.hypot(a(n), b(n));
/** Le prime armoniche che contano davvero, fino alla N. */
const presenti = (onda, N) => Array.from({ length: N }, (_, k) => k + 1).filter(n => ampiezza(onda, n) > NULLO);

function sommaTeX(onda, N) {
    const pezzi = Math.abs(onda.a(0)) > NULLO ? [numeroTeX(onda.a(0) / 2, 3)] : [];
    for (const n of presenti(onda, N)) {
        if (pezzi.length >= TERMINI) break;
        for (const [valore, funzione] of [
            [onda.a(n), 'cos'],
            [onda.b(n), 'sin']
        ])
            if (Math.abs(valore) > NULLO)
                pezzi.push(
                    `${valore < 0 ? '-' : '+'}${numeroTeX(Math.abs(valore), 3)}\\,\\${funzione} ${n === 1 ? '' : n}x`
                );
    }
    return `S_{${N}}(x)=${pezzi.join('').replace(/^\+/, '') || '0'}${N > SINGOLE ? '+\\dots' : ''}`;
}

/** Lo scarto quadratico medio e i valori più alti dell'onda e della somma, su un periodo. */
function misure(onda, somma) {
    const punti = Array.from({ length: 1201 }, (_, k) => -PI + (2 * PI * k) / 1200),
        quadrati = punti.reduce((t, x) => t + (onda.f(x) - somma(x)) ** 2, 0);
    return {
        scarto: Math.sqrt(quadrati / punti.length),
        piccoSomma: Math.max(...punti.map(somma)),
        piccoOnda: Math.max(...punti.map(onda.f))
    };
}

/** In alto l'onda con la somma, ed eventualmente le prime armoniche una per una. */
function disegnaOnda(nome, N, conSingole) {
    const onda = ONDE[nome],
        P = new Piano([-1.5 * PI, 1.5 * PI], FINESTRE[nome], { basso: 238 }),
        singole = conSingole ? presenti(onda, N).slice(0, SINGOLE) : [];
    return [
        ...P.assi(),
        ...P.dentro(
            ...singole.map(n =>
                P.curva(x => onda.a(n) * Math.cos(n * x) + onda.b(n) * Math.sin(n * x), 'armonica', { passi: 700 })
            ),
            P.curva(onda.f, 'curva pallida', { passi: 1500, salto: 0.25 }),
            P.curva(armoniche(nome, N), 'secante spessa', { passi: 1500 })
        )
    ];
}

/** In basso l'ampiezza di ogni armonica: accese quelle già sommate. */
function disegnaAmpiezze(onda, N) {
    const quante = Math.max(12, Math.min(MASSIMO, N + 4)),
        ampiezze = Array.from({ length: quante }, (_, k) => ampiezza(onda, k + 1)),
        P = new Piano([0, quante + 1], [0, Math.max(...ampiezze) * 1.1], { alto: 278, basso: 374 }),
        meta = Math.min(10, (P.X(1) - P.X(0)) * 0.35) / (P.X(1) - P.X(0));
    return [
        ...P.assi({ nx: 8, ny: 3 }),
        ...ampiezze.map((v, k) => P.rettangolo(k + 1 - meta, k + 1 + meta, 0, v, k < N ? 'colonna scelta' : 'colonna')),
        P.scritta(LARGO - 16, 292, 'ampiezza delle armoniche', 'tacca destra')
    ];
}

export function crea(radice, { onda = 'quadra', n = 1, singole = false, scelte = Object.keys(NOMI) } = {}) {
    const L = cornice(radice, 'Serie di Fourier: ampiezza ed energia delle armoniche', 'lab-fourier'),
        disegno = sv('svg', { viewBox: `0 0 ${LARGO} 400`, class: 'lab-piano lab-legge', role: 'img' }),
        scritta = el('div', { class: 'lab-formula' }),
        esito = el('p', { class: 'lab-esito' }),
        conti = elenco();
    let nome = onda,
        N = n,
        conSingole = singole;
    const numeri = corsa('numero di armoniche', N, {
        min: 0,
        max: MASSIMO,
        al: v => {
            N = v;
            mostra();
        }
    });

    function mostra() {
        const { scarto, piccoSomma, piccoOnda } = misure(ONDE[nome], armoniche(nome, N)),
            raccolta = quota(nome, N) * 100,
            detto =
                N === 0
                    ? 'Senza armoniche resta la media dell’onda.'
                    : `Con ${N === 1 ? 'una armonica' : `${N} armoniche`} la somma raccoglie il ${numero(raccolta, 1)}% dell’energia dell’onda.`;
        disegno.replaceChildren(...disegnaOnda(nome, N, conSingole), ...disegnaAmpiezze(ONDE[nome], N));
        disegno.setAttribute('aria-label', `${NOMI[nome]}. ${detto}`);
        esito.textContent = detto;
        L.di(detto);
        conti.scrivi([
            ['energia raccolta', `${numero(raccolta, 2)}%`],
            ['scarto quadratico medio', numero(scarto, 4)],
            ['valore più alto della somma', numero(piccoSomma, 3)],
            ['valore più alto dell’onda', numero(piccoOnda, 3)]
        ]);
        formula(scritta, sommaTeX(ONDE[nome], N));
    }

    if (scelte.length > 1)
        L.comandi.append(
            scelta(
                'Onda',
                scelte.map(k => [k, NOMI[k]]),
                nome,
                x => {
                    nome = x;
                    mostra();
                }
            )
        );
    L.comandi.append(
        casella('Mostra le prime armoniche una per una', conSingole, x => {
            conSingole = x;
            mostra();
        })
    );
    L.corpo.append(
        el('div', { class: 'lab-figura' }, disegno, scritta),
        el('div', { class: 'lab-lato' }, numeri.nodo, esito, conti.nodo)
    );
    mostra();
    return { chiudi: L.chiudi, stato: () => ({ onda: nome, n: N, quota: quota(nome, N) }) };
}
