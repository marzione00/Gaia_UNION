/** Un ordinamento un gesto alla volta: ogni elemento è una colonna, chi si confronta e chi si sposta si accende. */
import { fila, ordina, ORDINA } from '../../algoritmi.js';
import { scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Ordinamento: confronti e spostamenti';
export const predefiniti = {
    algoritmo: 'inserimento',
    dati: null,
    quanti: 12,
    disposizione: 'caso',
    perno: 'primo',
    passo: 0
};
export const NOMI = {
    selezione: 'per selezione',
    inserimento: 'per inserimento',
    fusione: 'per fusione',
    rapido: 'rapido, con un perno',
    mucchio: 'con un mucchio',
    conteggio: 'contando i valori'
};
const FRASI = {
    inizio: 'La fila da ordinare. Vai avanti e prova a indovinare il prossimo gesto.',
    fine: 'Fila ordinata.',
    guarda: (a, b) => `Si confrontano ${a} e ${b}.`,
    scambia: (a, b) => `${a} e ${b} si sono scambiati di posto.`,
    scrivi: a => `${a} prende il suo posto.`,
    conta: a => `Si conta un ${a}: nessun confronto con gli altri.`
};
/** Che cosa sta facendo l'algoritmo in quel tratto. */
const STRATEGIE = {
    selezione: 'Si cerca il più piccolo della parte chiara e lo si porta davanti.',
    inserimento: 'La parte chiara è già in ordine; il nuovo arrivato scende finché trova posto.',
    fusione: 'Due metà già in ordine si fondono guardando le loro teste.',
    rapido: 'Il primo elemento del tratto fa da perno: i minori passano davanti.',
    mucchio: 'In cima al mucchio sta il più grande: va in fondo, e il resto si risistema.',
    conteggio: 'Ogni valore si conta, poi la fila si riscrive.'
};

export function apri(q) {
    const { conf } = q;
    let { algoritmo } = conf,
        corsa = null;
    const P = q.passi({ ritmo: 420, nome: 'Gesti' }),
        campo = scelta(
            'Come',
            Object.keys(ORDINA).map(k => [k, NOMI[k]]),
            algoritmo,
            v => {
                algoritmo = v;
                calcola(0);
                q.mostra();
            }
        ),
        strategia = document.createElement('p');
    strategia.className = 'lab-spiega';
    q.comandi.append(campo);
    q.aggiungi(strategia);
    const dati = () => conf.dati ?? fila(conf.quanti, conf.disposizione);
    function calcola(passo) {
        corsa = ordina(dati(), algoritmo, { perno: conf.perno });
        P.nuovi(corsa.passi.length, Math.min(passo, corsa.passi.length - 1));
    }
    calcola(conf.passo);
    return {
        disegna() {
            const p = corsa.passi[P.i],
                n = p.v.length,
                massimo = Math.max(...p.v),
                c = Math.min(44, (LARGO - 20) / n),
                x0 = (LARGO - c * n) / 2,
                H = x => 18 + (x / massimo) * 168,
                stato = k =>
                    p.posti.includes(k)
                        ? p.gesto
                        : p.fermi.has(k)
                          ? 'fermo'
                          : k >= p.zona[0] && k <= p.zona[1]
                            ? 'zona'
                            : '';
            strategia.textContent = STRATEGIE[algoritmo];
            q.conti([
                ['confronti', String(p.confronti)],
                ['spostamenti', String(p.spostamenti)]
            ]);
            const f = FRASI[p.gesto],
                [a, b] = p.posti.map(k => p.v[k]);
            return {
                figura: p.v.map((x, k) => [
                    sv('rect', {
                        x: x0 + k * c + 1.5,
                        y: 200 - H(x),
                        width: c - 3,
                        height: H(x),
                        rx: 4,
                        class: `colonna-fila ${stato(k)}`
                    }),
                    n <= 24 && sv('text', { x: x0 + (k + 0.5) * c, y: 217, class: 'tacca centro' }, x)
                ]),
                alto: 226,
                bene: p.gesto === 'fine',
                frase: typeof f === 'string' ? f : f(a, b)
            };
        },
        riparti() {
            ({ algoritmo } = conf);
            campo.querySelector('select').value = algoritmo;
            calcola(conf.passo);
        },
        stato: () => ({ algoritmo, passo: P.i, quanti: corsa.passi.length, confronti: corsa.confronti, v: corsa.v })
    };
}
