/** Una rete di cause ed effetti: si accende un indizio e tutte le altre probabilità si aggiornano. */
import { eliminando, intervieni } from '../../apprendimento.js';
import { somma } from '../../statistica.js';
import { casella, el, pulsante } from '../comune.js';
import { percento } from '../punti.js';
import { disegnaRete, RETI, sottoIlDito } from './reti.js';

export const titolo = 'Rete bayesiana: aggiornamento delle probabilità';
export const predefiniti = { rete: 'giardino', noti: {}, aMano: [], mani: false, guarda: null };

export function apri(q) {
    const { conf } = q;
    let R, noti, aMano, mani;
    const bottoni = q.aggiungi(el('div', { class: 'lab-bottoni', role: 'group', 'aria-label': 'Indizi' }));
    let spunta = null;
    const riparti = () => {
        R = RETI[conf.rete]();
        noti = { ...conf.noti };
        aMano = [...conf.aMano];
        ({ mani } = conf);
        spunta?.remove();
        spunta = q.aggiungi(casella('Il prossimo valore lo fisso io, con le mie mani', mani, v => (mani = v)));
    };
    /** Sconosciuto, sì, no, di nuovo sconosciuto. */
    const gira = nome => {
        if (!(nome in noti)) {
            noti[nome] = 1;
            if (mani) aMano.push(nome);
        } else if (noti[nome]) noti[nome] = 0;
        else {
            delete noti[nome];
            aMano = aMano.filter(n => n !== nome);
        }
        q.mostra();
    };
    riparti();
    const viva = () => aMano.reduce((r, n) => intervieni(r, n, noti[n]), R),
        quote = () => {
            const rete = viva(),
                soli = Object.fromEntries(Object.entries(noti).filter(([n]) => !aMano.includes(n)));
            return {
                p: Object.fromEntries(
                    R.map(n => [n.nome, n.nome in noti ? noti[n.nome] : eliminando(rete, n.nome, { ...noti }).p[1]])
                ),
                indizi: eliminando(rete, R[0].nome in soli ? R.at(-1).nome : R[0].nome, soli).indizi
            };
        };
    return {
        disegna() {
            const { p } = quote(),
                prima = Object.fromEntries(R.map(n => [n.nome, eliminando(R, n.nome).p[1]])),
                nome = n => R.find(x => x.nome === n).scritta,
                mosso = R.filter(n => !(n.nome in noti))
                    .map(n => ({ n, d: p[n.nome] - prima[n.nome] }))
                    .sort((a, b) => Math.abs(b.d) - Math.abs(a.d))[0];
            bottoni.replaceChildren(
                ...R.map(n =>
                    pulsante(
                        `${n.scritta}: ${n.nome in noti ? (noti[n.nome] ? 'sì' : 'no') : '?'}`,
                        () => gira(n.nome),
                        { 'aria-pressed': String(n.nome in noti) }
                    )
                )
            );
            q.conti([
                ['numeri scritti nelle tabelle', String(somma(R.map(n => 2 ** n.genitori.length)))],
                ['numeri di una tabella unica', String(2 ** R.length - 1)],
                ...(conf.guarda ? [[nome(conf.guarda), percento(p[conf.guarda])]] : []),
                ...(mosso && Object.keys(noti).length
                    ? [
                          [
                              'cambia di più',
                              `${mosso.n.scritta}: da ${percento(prima[mosso.n.nome])} a ${percento(p[mosso.n.nome])}`
                          ]
                      ]
                    : [])
            ]);
            const quanti = Object.keys(noti).length;
            return {
                figura: disegnaRete(R, { probabili: p, noti, aMano }),
                toccato: sottoIlDito(R),
                bene: quanti > 0,
                frase: !quanti
                    ? 'Senza indizi ogni nodo mostra quanto è probabile in un giorno qualunque. Tocca un nodo: una volta è sì, due volte è no.'
                    : aMano.length
                      ? `Ciò che si fissa a mano perde le frecce che arrivano: ${nome(aMano.at(-1))} smette di dire qualcosa sulle proprie cause.`
                      : mosso && Math.abs(mosso.d) > 0.005
                        ? `Con ${quanti === 1 ? 'questo indizio' : 'questi indizi'} «${mosso.n.scritta}» passa da ${percento(prima[mosso.n.nome])} a ${percento(p[mosso.n.nome])}.`
                        : 'Con questi indizi nessuna delle altre probabilità si sposta in modo visibile.'
            };
        },
        tocca: ([nome]) => gira(nome),
        riparti,
        stato: () => ({ noti: { ...noti }, aMano: [...aMano], ...quote() })
    };
}
