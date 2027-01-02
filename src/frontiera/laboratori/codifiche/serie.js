/** Un qubit che riceve lo stesso dato più volte e impara una curva. Ogni ricarica aggiunge una frequenza: oltre quella, nessun
 * addestramento può arrivare. */
import { numero } from '../../calcolo.js';
import { addestraRicarica, armonicheDi, BERSAGLI, ricarica } from '../../quantistica.js';
import { sv } from '../comune.js';
import { colonneQ, postiPer } from '../oracolo/barre.js';
import { Piano } from '../piano.js';
import { assi, quote } from '../punti.js';

export const titolo = 'Ricarica dei dati: serie di Fourier del circuito';
export const predefiniti = { bersaglio: 'doppia', strati: 1, giri: 300 };
const MASSIMA = 5,
    OGNI = 10,
    FATTI = new Map();
/** Ogni addestramento dura qualche decimo di secondo: si fa una volta, con il migliore di due inizi. */
function addestrata(bersaglio, strati) {
    const chiave = `${bersaglio} ${strati}`;
    if (!FATTI.has(chiave)) {
        const prove = [1, 2].map(seme => addestraRicarica(BERSAGLI[bersaglio], strati, { seme, ogni: OGNI }));
        FATTI.set(chiave, prove[0].errore <= prove[1].errore ? prove[0] : prove[1]);
    }
    return FATTI.get(chiave);
}
const forti = f => {
    const { costante, coseni, seni } = armonicheDi(f, MASSIMA);
    return [Math.abs(costante), ...coseni.map((c, k) => Math.hypot(c, seni[k]))];
};

export function apri(q) {
    const { conf } = q;
    let { strati, giri } = conf;
    const cs = q.corsa('ricariche del dato', strati, { min: 1, max: 5, al: v => (strati = v) }),
        cg = q.corsa('giri di addestramento', giri, { min: 0, max: 300, passo: OGNI, al: v => (giri = v) }),
        conto = () => {
            const f = BERSAGLI[conf.bersaglio],
                { angoli, errore } = addestrata(conf.bersaglio, strati).tappe[Math.round(giri / OGNI)],
                g = x => ricarica(angoli, x);
            return { f, g, errore };
        };
    return {
        disegna() {
            const { f, g, errore } = conto(),
                P = new Piano([0, 2 * Math.PI], [-1.1, 1.1], { alto: 30, basso: 168, sinistra: 44, destra: 444 }),
                B = postiPer(MASSIMA + 1, [0, 1], { alto: 222, basso: 292, sinistra: 44, destra: 444 }),
                [voluto, avuto] = [forti(f), forti(g)],
                manca = Math.sqrt(voluto.reduce((s, v, k) => s + (k > strati ? v * v : 0), 0) / 2);
            q.conti([
                ['errore tipico', numero(Math.sqrt(errore), 3)],
                ['errore che resta sempre', manca < 1e-3 ? 'nessuno' : `almeno ${numero(manca, 3)}`],
                ['frequenze disponibili', `da 0 a ${strati}`]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 18, class: 'tacca sinistra nome-due' }, 'curva voluta'),
                    sv('text', { x: 116, y: 18, class: 'tacca sinistra nome-uno' }, 'curva del circuito'),
                    ...quote(P, [-1, 0, 1], v => numero(v, 0)),
                    P.curva(f, 'spezzata due'),
                    P.curva(g, 'spezzata uno'),
                    ...assi(P, { segni: [0, Math.PI, 2 * Math.PI], scrivi: v => (v ? (v < 4 ? 'π' : '2π') : '0') }),
                    sv('text', { x: 14, y: 212, class: 'tacca sinistra' }, 'quanto pesa ogni frequenza'),
                    ...quote(B, [0, 1], v => numero(v, 0)),
                    ...colonneQ(B, voluto, { classe: () => 'uno', larga: 0.72 }),
                    ...colonneQ(B, avuto, { classe: () => 'zero', larga: 0.36 }),
                    ...voluto.map((_, k) => sv('text', { x: B.X(k).toFixed(1), y: 308, class: 'tacca' }, String(k)))
                ],
                alto: 318,
                bene: Math.sqrt(errore) < 0.05,
                frase:
                    Math.sqrt(errore) < 0.05
                        ? 'Il circuito ha tutte le frequenze che servono, e l’addestramento le ha trovate.'
                        : giri < 100
                          ? 'L’addestramento è appena cominciato: la curva si sta ancora muovendo.'
                          : manca > 0.05
                            ? `Alla curva voluta serve una frequenza più alta di ${strati}: allenare di più è inutile, ci vuole un’altra ricarica.`
                            : 'Le frequenze ci sono, gli angoli giusti ancora no: l’addestramento si è fermato prima.'
            };
        },
        riparti() {
            ({ strati, giri } = conf);
            cs.scrivi(strati);
            cg.scrivi(giri);
        },
        stato: () => ({ bersaglio: conf.bersaglio, strati, giri, errore: conto().errore })
    };
}
