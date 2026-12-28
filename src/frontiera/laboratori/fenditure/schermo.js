/** Due fenditure e uno schermo: gli arrivi cadono uno alla volta, ognuno in un punto solo, e la figura nasce dal loro numero.
 * Se qualcosa registra la strada, le frange sbiadiscono. */
import { numero } from '../../calcolo.js';
import { APPARATO, arrivo, frangia, pioggia } from '../../quantistica.js';
import { scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, colonne, percento } from '../punti.js';

export const titolo = 'Strade: due fenditure, un arrivo alla volta';
export const predefiniti = {
    aperte: 'entrambe',
    distanza: APPARATO.distanza,
    onda: APPARATO.onda,
    sapere: 0,
    seme: 1,
    momento: 4
};
/** Quanti arrivi a ogni passo. */
export const ARRIVI = [0, 1, 10, 50, 200, 1000, 5000];
const META = 150,
    LARGHE = 5;
/** Le frange restano nitide quanto manca alla conoscenza della strada: i quadrati delle due quote sommano a uno. */
export const nitidezza = sapere => Math.sqrt(1 - sapere * sapere);

export function apri(q) {
    const { conf } = q;
    let { aperte, distanza, onda, sapere } = conf,
        A,
        posti;
    const conta = () => {
        A = { ...APPARATO, distanza, onda };
        posti = pioggia(A, ARRIVI.at(-1), { meta: META, seme: conf.seme, aperte, nitide: nitidezza(sapere) });
    };
    conta();
    const P = q.passi({ ritmo: 700, nome: 'Arrivi sullo schermo' });
    P.nuovi(ARRIVI.length, conf.momento);
    const muta = f => v => {
            f(v);
            conta();
        },
        cd = q.corsa('distanza fra le fenditure', distanza, {
            min: 130,
            max: 500,
            passo: 2,
            scritto: v => `${v} nm`,
            al: muta(v => (distanza = v))
        }),
        co = q.corsa('lunghezza d’onda', onda, {
            min: 20,
            max: 100,
            scritto: v => `${v} pm`,
            al: muta(v => (onda = v))
        }),
        cs = q.corsa('quanto si sa della strada', sapere, {
            min: 0,
            max: 1,
            passo: 0.05,
            scritto: v => percento(v, 0),
            al: muta(v => (sapere = v))
        }),
        menu = scelta(
            'Fenditure aperte',
            [
                ['entrambe', 'tutte e due'],
                ['sinistra', 'solo la sinistra'],
                ['destra', 'solo la destra']
            ],
            aperte,
            v => {
                aperte = v;
                conta();
                veste();
                q.mostra();
            }
        );
    q.aggiungi(menu);
    /** Con una fenditura sola la strada è nota, e nessuna frangia da cambiare. */
    const veste = () => [cd, cs].forEach(c => (c.nodo.hidden = aperte !== 'entrambe'));
    veste();
    return {
        disegna() {
            const quanti = ARRIVI[P.i],
                visti = posti.slice(0, quanti),
                due = aperte === 'entrambe',
                nitide = nitidezza(sapere),
                S = new Piano([-META, META], [0, 1], { alto: 26, basso: 122, sinistra: 16, destra: 444 }),
                classi = Array.from({ length: (2 * META) / LARGHE }, (_, k) => {
                    const da = -META + k * LARGHE;
                    return { da, a: da + LARGHE, quanti: 0 };
                });
            for (const x of visti) classi[Math.min(classi.length - 1, Math.floor((x + META) / LARGHE))].quanti++;
            const passi = 600,
                curva = Array.from({ length: passi + 1 }, (_, k) => {
                    const x = -META + (2 * META * k) / passi;
                    return [x, arrivo(A, x, { aperte, nitide })];
                }),
                area = curva.reduce((s, [, y]) => s + y, 0) * ((2 * META) / passi),
                attesi = curva.map(([x, y]) => [x, (y / area) * LARGHE * quanti]),
                tetto = 1.15 * Math.max(1, ...classi.map(c => c.quanti), ...attesi.map(([, y]) => y)),
                F = new Piano([-META, META], [0, tetto], { alto: 146, basso: 290, sinistra: 16, destra: 444 }),
                buio = frangia(A) / 2;
            q.conti([
                ['arrivi', String(quanti)],
                ...(due
                    ? [
                          ['distanza fra due frange', `${numero(frangia(A), 1)} µm`],
                          ['nitidezza delle frange', percento(nitide, 0)],
                          [
                              'arrivi a meno di 3 µm dal primo punto buio',
                              String(visti.filter(x => Math.abs(Math.abs(x) - buio) < 3).length)
                          ]
                      ]
                    : [])
            ]);
            return {
                figura: [
                    sv('text', { x: 18, y: 18, class: 'tacca sinistra' }, 'lo schermo, visto di fronte'),
                    sv('rect', { x: 16, y: 26, width: 428, height: 96, class: 'schermo-q' }),
                    ...visti.map((x, k) =>
                        sv('circle', {
                            cx: S.X(x).toFixed(1),
                            cy: (32 + ((k * 0.618034 + 0.31) % 1) * 84).toFixed(1),
                            r: quanti > 1500 ? 0.9 : quanti > 300 ? 1.4 : 2.4,
                            class: 'arrivo-q'
                        })
                    ),
                    ...colonne(F, classi),
                    quanti ? F.spezzata(attesi, 'spezzata due') : null,
                    ...assi(F, { segni: [-150, -100, -50, 0, 50, 100, 150] }),
                    sv('text', { x: 444, y: 322, class: 'tacca destra' }, 'posto sullo schermo, in micrometri')
                ],
                alto: 330,
                bene: due && nitide > 0.95 && quanti >= 1000,
                frase: !quanti
                    ? 'Lo schermo è vuoto. Fai partire gli elettroni, uno alla volta.'
                    : quanti <= 10
                      ? 'Ogni elettrone lascia un punto solo, in un posto che nessuno può prevedere.'
                      : !due
                        ? 'Da una fenditura sola nasce una macchia larga, senza frange.'
                        : nitide < 0.2
                          ? 'La strada è nota quasi sempre: restano due macchie sovrapposte.'
                          : nitide < 0.95
                            ? 'Si sa qualcosa della strada, e le frange sbiadiscono.'
                            : quanti < 1000
                              ? 'Le frange cominciano a intravedersi.'
                              : 'Frange nitide: dove le due strade si annullano non arriva quasi nessuno.'
            };
        },
        riparti() {
            ({ aperte, distanza, onda, sapere } = conf);
            cd.scrivi(distanza);
            co.scrivi(onda);
            cs.scrivi(sapere);
            menu.querySelector('select').value = aperte;
            veste();
            conta();
            P.nuovi(ARRIVI.length, conf.momento);
        },
        stato: () => ({ aperte, distanza, onda, sapere, arrivi: ARRIVI[P.i], frangia: frangia(A) })
    };
}
