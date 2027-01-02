/** I segnali nel tempo: a ogni colpo di orologio le memorie prendono insieme ciò che trovano al loro ingresso. */
import { onda, RETI } from '../../sistemi.js';
import { sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Reti sequenziali: segnali nel tempo';
export const predefiniti = { rete: 'scorrimento', segnali: { d: '1011000000' } };

const X0 = 74,
    PASSO = 40;

export function apri(q) {
    const { conf } = q;
    let segnali = {},
        valori = [];
    const P = q.passi({ ritmo: 900, nome: 'Colpi di orologio' });
    const conta = () => conf.rete === 'contatore';
    function ricalcola(da) {
        valori = onda(RETI[conf.rete], segnali);
        P.nuovi(valori.length, da);
    }
    const leggi = () => {
        segnali = { ...conf.segnali };
        ricalcola(0);
    };
    leggi();

    function disegna() {
        const rete = RETI[conf.rete],
            n = valori.length,
            W = (LARGO - X0 - 12) / n,
            fili = [...rete.ingressi, ...rete.uscite],
            y = r => 50 + r * PASSO,
            ora = valori[P.i],
            forma = f => {
                let via = '';
                valori.forEach((v, k) => {
                    const h = f(v, k) ? -20 : 0;
                    via += `${k ? 'V' : `M${X0} `}${y(0) * 0 + h}H${(X0 + (k + 1) * W).toFixed(1)}`;
                });
                return via;
            };
        const traccia = (nome, r, f, classe) => [
            sv('text', { x: 62, y: y(r) - 4, class: 'nome-segnale' }, nome),
            sv('path', { d: forma(f), transform: `translate(0 ${y(r)})`, class: `segnale-onda ${classe}` })
        ];
        q.conti([
            ['colpi di orologio', String(P.i)],
            ['nelle memorie', rete.uscite.map(u => `${u} = ${ora[u]}`).join(', ')],
            ...(conta() ? [['letto come numero', String(rete.uscite.reduce((s, u) => 2 * s + ora[u], 0))]] : [])
        ]);
        const prossimo = valori[P.i + 1],
            cambia = prossimo && rete.uscite.filter(u => prossimo[u] !== ora[u]);
        return {
            figura: [
                sv('rect', {
                    x: X0 + P.i * W,
                    y: 14,
                    width: W,
                    height: 24 + fili.length * PASSO,
                    class: 'adesso',
                    rx: 5
                }),
                Array.from({ length: n + 1 }, (_, k) =>
                    sv('line', { x1: X0 + k * W, y1: 18, x2: X0 + k * W, y2: 30 + fili.length * PASSO, class: 'fine' })
                ),
                rete.ingressi.map((nome, r) => traccia(nome, r, v => v[nome], 'tinta-1')),
                rete.uscite.map((nome, r) => traccia(nome, r + rete.ingressi.length, v => v[nome], 'tinta-0'))
            ],
            bene: false,
            frase: !prossimo
                ? 'Fine della registrazione. Tocca la prima riga per cambiare l’ingresso e guarda che cosa ne segue.'
                : cambia.length
                  ? `Al prossimo colpo: ${cambia.map(u => `${u} diventa ${prossimo[u]}`).join(', ')}.`
                  : 'Al prossimo colpo nessuna memoria cambia: ciascuna trova al suo ingresso il valore che ha già.',
            toccato: {
                valori(svg, evento) {
                    const [x, py] = toccato(svg, evento),
                        k = Math.floor((x - X0) / W),
                        r = Math.floor((py - 22) / PASSO);
                    return k >= 0 && k < n && r >= 0 && r < rete.ingressi.length ? [rete.ingressi[r], k] : null;
                }
            }
        };
    }
    return {
        disegna,
        riparti: leggi,
        tocca([nome, k]) {
            const s = segnali[nome].padEnd(valori.length, '0');
            segnali[nome] = s.slice(0, k) + (s[k] === '1' ? '0' : '1') + s.slice(k + 1);
            ricalcola(P.i);
        },
        stato: () => ({ segnali, ora: valori[P.i], quanti: valori.length })
    };
}
