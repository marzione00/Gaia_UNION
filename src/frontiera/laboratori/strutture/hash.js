/** Una tabella hash che si riempie: ogni chiave calcola la sua casella; chi trova occupato si mette in coda o prova accanto. */
import { impronta, ricercaMedia, spargi } from '../../algoritmi.js';
import { numero } from '../../calcolo.js';
import { scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Tabella hash: inserimento e collisioni';
export const predefiniti = { chiavi: [42, 17, 63, 28, 91, 35], posti: 7, modo: 'liste', passo: undefined };

export function apri(q) {
    const { conf } = q;
    let { posti, modo } = conf;
    const P = q.passi({ ritmo: 1100, nome: 'Chiavi inserite' }),
        campo = scelta(
            'Se è occupata',
            [
                ['liste', 'ci si mette in coda'],
                ['vicini', 'si prova quella accanto']
            ],
            modo,
            v => {
                modo = v;
                q.mostra();
            }
        );
    q.comandi.append(campo);
    const corsaP = q.corsa('caselle', posti, { min: 3, max: 16, al: v => (posti = v) });
    P.nuovi(conf.chiavi.length + 1, conf.passo ?? conf.chiavi.length);

    function disegna() {
        const corsa = spargi(conf.chiavi, { posti, modo }),
            p = corsa[Math.min(P.i, corsa.length) - 1],
            T = p?.tabella ?? Array.from({ length: posti }, () => []),
            passo = Math.min(30, 300 / posti),
            Y = k => 10 + k * passo,
            X = 116,
            largo = Math.min(62, (LARGO - X - 10) / Math.max(1, ...T.map(l => l.length)));
        const dentro = T.flat().length;
        q.conti([
            ['chiavi per casella', numero(dentro / posti, 2)],
            ['chiavi arrivate su un posto occupato', String(p?.scontri ?? 0)],
            ['confronti per ritrovarne una, in media', dentro ? numero(ricercaMedia(T, modo), 2) : '0']
        ]);
        return {
            figura: T.map((l, k) => {
                const guardata = p?.prove.indexOf(k) ?? -1;
                return [
                    sv(
                        'text',
                        { x: 62, y: Y(k) + passo / 2 + 5, class: `tacca destra ${guardata === 0 ? 'forte' : ''}` },
                        k
                    ),
                    sv('rect', {
                        x: 70,
                        y: Y(k) + 2,
                        width: 34,
                        height: passo - 4,
                        rx: 5,
                        class: `casella-hash ${guardata >= 0 ? (k === p.dove ? 'arrivo' : 'provata') : ''}`
                    }),
                    guardata === 0 &&
                        sv('text', { x: 12, y: Y(k) + passo / 2 + 5, class: 'tacca sinistra forte' }, '▸'),
                    l.map((c, i) =>
                        sv(
                            'g',
                            { class: `chiave-hash ${c === p.chiave && k === p.dove ? 'nuova' : ''}` },
                            sv('rect', { x: X + i * largo, y: Y(k) + 2, width: largo - 4, height: passo - 4, rx: 5 }),
                            sv('text', { x: X + i * largo + (largo - 4) / 2, y: Y(k) + passo / 2 + 4.5 }, c)
                        )
                    )
                ];
            }),
            alto: Y(posti) + 8,
            bene: false,
            frase: !p
                ? 'La tabella è vuota. Vai avanti: ogni chiave dirà da sola la casella in cui andare.'
                : p.piena
                  ? `La chiave ${p.chiave} ha provato tutte le ${posti} caselle: la tabella è piena, e servirebbe una tabella più grande.`
                  : p.confronti === 0
                    ? `${impronta(p.chiave)} diviso ${posti} dà resto ${p.casa}: la casella ${p.casa} era libera.`
                    : modo === 'liste'
                      ? `${impronta(p.chiave)} diviso ${posti} dà resto ${p.casa}: nella casella c’era già qualcuno, e ci si mette in coda.`
                      : `${impronta(p.chiave)} diviso ${posti} dà resto ${p.casa}: occupata. Provando accanto si arriva alla casella ${p.dove}.`
        };
    }
    return {
        disegna,
        riparti() {
            ({ posti, modo } = conf);
            campo.querySelector('select').value = modo;
            corsaP.scrivi(posti);
            P.nuovi(conf.chiavi.length + 1, conf.passo ?? conf.chiavi.length);
        },
        stato: () => ({ posti, modo, scontri: spargi(conf.chiavi, { posti, modo }).at(-1).scontri })
    };
}
