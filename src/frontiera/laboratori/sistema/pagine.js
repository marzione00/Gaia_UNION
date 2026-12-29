/** Pochi quadri e molte pagine: a ogni richiesta una colonna, con chi c'è, chi entra e chi è uscito. */
import { mancate, sostituisci } from '../../sistemi.js';
import { scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Sostituzione delle pagine';
export const predefiniti = {
    richieste: [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
    quadri: 3,
    regola: 'fifo',
    passo: undefined
};

export function apri(q) {
    const { conf } = q;
    let { quadri, regola } = conf,
        passi = [];
    const P = q.passi({ ritmo: 900, nome: 'Richieste di pagine' }),
        rifai = da => {
            passi = sostituisci(conf.richieste, quadri, regola);
            P.nuovi(passi.length + 1, da);
        };
    const campo = scelta(
            'Esce',
            [
                ['fifo', 'la più vecchia'],
                ['lru', 'la meno usata di recente'],
                ['orologio', 'la prima senza segno'],
                ['ottima', 'quella che servirà più tardi']
            ],
            regola,
            v => {
                regola = v;
                rifai(P.i);
                q.mostra();
            }
        ),
        corsa = q.corsa('quadri di memoria', quadri, { min: 1, max: 6, al: v => ((quadri = v), rifai(P.i)) });
    q.comandi.append(campo);
    rifai(conf.passo ?? conf.richieste.length);

    function disegna() {
        const n = passi.length,
            w = Math.min(38, (LARGO - 24) / n),
            x0 = (LARGO - w * n) / 2,
            fatti = passi.slice(0, P.i),
            p = passi[P.i - 1],
            m = p?.mancate ?? 0;
        q.conti([
            ['richieste servite', `${P.i} su ${n}`],
            ['pagine mancate', String(m)],
            ['alla fine, con la regola migliore', String(mancate(conf.richieste, quadri, 'ottima'))]
        ]);
        return {
            figura: [
                conf.richieste.map((r, k) =>
                    sv(
                        'text',
                        {
                            x: x0 + (k + 0.5) * w,
                            y: 26,
                            class: `richiesta ${k === P.i - 1 ? 'ora' : ''} ${k >= P.i ? 'dopo' : ''}`
                        },
                        r
                    )
                ),
                fatti.map((s, k) =>
                    Array.from({ length: quadri }, (_, f) => {
                        const v = s.quadri[f],
                            entra = s.posto === f;
                        return sv(
                            'g',
                            {
                                class: `posto ${v === undefined ? 'vuoto' : ''} ${entra ? (s.manca ? 'conflitto' : 'preso') : ''}`
                            },
                            sv('rect', { x: x0 + k * w + 1.5, y: 40 + f * 32, width: w - 3, height: 29, rx: 5 }),
                            v !== undefined && sv('text', { x: x0 + (k + 0.5) * w, y: 59 + f * 32 }, v)
                        );
                    })
                ),
                fatti.map(
                    (s, k) =>
                        s.esce !== null &&
                        sv('text', { x: x0 + (k + 0.5) * w, y: 58 + quadri * 32, class: 'sopra tinta-4' }, `−${s.esce}`)
                )
            ],
            alto: 72 + quadri * 32,
            bene: false,
            frase: !p
                ? 'La memoria è vuota. Ogni richiesta chiede una pagina: se manca, va caricata dal disco.'
                : P.i === n
                  ? `In tutto ${m} pagine mancate su ${n} richieste.`
                  : p.manca
                    ? p.esce === null
                        ? `La pagina ${p.pagina} manca, e trova un quadro libero.`
                        : `La pagina ${p.pagina} manca, e prende il posto della ${p.esce}.`
                    : `La pagina ${p.pagina} è già in memoria.`
        };
    }
    return {
        disegna,
        riparti() {
            ({ quadri, regola } = conf);
            campo.querySelector('select').value = regola;
            corsa.scrivi(quadri);
            rifai(conf.passo ?? conf.richieste.length);
        },
        stato: () => ({ quadri, regola, mancate: passi.at(-1).mancate })
    };
}
