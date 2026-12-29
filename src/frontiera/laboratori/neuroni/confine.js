/** Una rete piccola impara un confine: ogni neurone nascosto traccia una retta sfumata, e l'uscita le combina. */
import { sigmoide } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { allena, copia, percorri, quantiPesi, reteDensa, uscite } from '../../neurali.js';
import { scelta } from '../comune.js';
import { percento } from '../punti.js';
import { errori } from '../validazione/gradi.js';
import { dipingi, nuvola, pianoDi, RACCOLTE } from '../zone.js';

export const titolo = 'Addestramento di una rete: confine di decisione';
export const predefiniti = {
    dati: 'anelli',
    neuroni: 3,
    strati: 1,
    attivazione: 'tanh',
    passo: 0.05,
    seme: 2,
    momento: 0
};
/** Quanti giri fra due momenti salvati, e quanti momenti. */
const [SALTO, MOMENTI] = [10, 40];

export function apri(q) {
    const { conf } = q;
    let { neuroni, strati, attivazione } = conf,
        D,
        storia;
    const impara = () => {
        D = RACCOLTE[conf.dati]();
        const rete = reteDensa([2, ...new Array(strati).fill(neuroni), 1], { attivazione, seme: conf.seme }),
            corsa = allena(rete, D.X, D.y, { passo: conf.passo }),
            misura = r => {
                const z = X => X.map(x => uscite(r, x)[0]),
                    sorpresa = (v, y) => v.reduce((s, a, i) => s + Math.log1p(Math.exp(y[i] ? -a : a)), 0) / y.length,
                    sbaglia = (v, y) => v.filter((a, i) => +(a > 0) !== y[i]).length / y.length,
                    [visti, nuovi] = [z(D.X), z(D.nuovi.X)];
                return {
                    rete: copia(r),
                    visti: sorpresa(visti, D.y),
                    nuovi: sorpresa(nuovi, D.nuovi.y),
                    sbagliVisti: sbaglia(visti, D.y),
                    sbagliNuovi: sbaglia(nuovi, D.nuovi.y)
                };
            };
        storia = [misura(rete)];
        for (let k = 0; k < MOMENTI; k++) {
            corsa.avanza(SALTO);
            storia.push(misura(rete));
        }
    };
    impara();
    const P = q.passi({ ritmo: 260 });
    P.nuovi(MOMENTI + 1, conf.momento);
    const rifai = () => {
        impara();
        P.nuovi(MOMENTI + 1, 0);
    };
    const cn = q.corsa('neuroni in ogni strato nascosto', neuroni, {
            min: 1,
            max: 8,
            al: v => {
                neuroni = v;
                rifai();
            }
        }),
        cs = q.corsa('strati nascosti', strati, {
            min: 1,
            max: 3,
            al: v => {
                strati = v;
                rifai();
            }
        }),
        menu = scelta(
            'Attivazione',
            [
                ['tanh', 'tangente iperbolica'],
                ['relu', 'rampa'],
                ['lineare', 'nessuna']
            ],
            attivazione,
            v => {
                attivazione = v;
                rifai();
                q.mostra();
            }
        );
    q.aggiungi(menu);
    return {
        disegna() {
            const S = storia[P.i],
                F = pianoDi(D, { alto: 12, basso: 250 }),
                primo = S.rete.strati[0],
                rette = Array.from({ length: neuroni }, (_, j) => {
                    const [a, b, c] = [primo.W[2 * j], primo.W[2 * j + 1], primo.b[j]];
                    return Math.abs(b) > Math.abs(a) * 0.02
                        ? F.linea([F.x0, -(a * F.x0 + c) / b], [F.x1, -(a * F.x1 + c) / b], 'retta-neurone')
                        : F.verticale(-c / a, 'retta-neurone');
                });
            q.conti([
                ['pesi da imparare', String(quantiPesi(S.rete))],
                ['giri sui dati', String(P.i * SALTO)],
                ['errori sui punti visti', percento(S.sbagliVisti)],
                ['errori sui punti nuovi', percento(S.sbagliNuovi)],
                ['sorpresa media sui visti', numero(S.visti, 3)]
            ]);
            const dritta = attivazione === 'lineare';
            return {
                figura: [
                    ...dipingi(
                        F,
                        x => {
                            const p = sigmoide(uscite(S.rete, x)[0]);
                            return [+(p > 0.5), Math.abs(2 * p - 1)];
                        },
                        8
                    ),
                    ...F.dentro(...rette),
                    ...nuvola(F, D.X, D.y),
                    ...errori([storia.map(s => s.visti), storia.map(s => s.nuovi)], {
                        qui: P.i,
                        alto: 284,
                        basso: 370,
                        segni: [0, 10, 20, 30, 40],
                        nomi: ['punti visti', 'punti nuovi']
                    })
                ],
                alto: 394,
                bene: S.sbagliNuovi < 0.03,
                frase: dritta
                    ? 'Senza attivazione gli strati si riducono a uno solo, e il confine resta una retta.'
                    : P.i === 0
                      ? 'Prima di imparare le rette stanno dove le ha messe il caso.'
                      : `Ogni neurone porta la sua retta e l’uscita le combina: sui punti nuovi la rete sbaglia il ${percento(S.sbagliNuovi)}.`
            };
        },
        riparti() {
            ({ neuroni, strati, attivazione } = conf);
            impara();
            P.nuovi(MOMENTI + 1, conf.momento);
            cn.scrivi(neuroni);
            cs.scrivi(strati);
            menu.querySelector('select').value = attivazione;
        },
        stato: () => ({
            neuroni,
            strati,
            momento: P.i,
            pesi: quantiPesi(storia[P.i].rete),
            visti: storia[P.i].sbagliVisti,
            nuovi: storia[P.i].sbagliNuovi,
            nascosti: percorri(storia[P.i].rete, [0, 0])[1].a.length
        })
    };
}
