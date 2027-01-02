/** Una fila di indirizzi, uno alla volta: le tre parti dell'indirizzo, l'insieme in cui si cerca, chi entra e chi esce. */
import { bilancio, campi, segui } from '../../sistemi.js';
import { scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Memoria cache: sequenza di accessi';
export const predefiniti = {
    indirizzi: [0, 4, 8, 12, 16, 64, 0, 68, 4, 128],
    blocco: 16,
    insiemi: 4,
    vie: 1,
    politica: 'lru',
    bit: 8,
    passo: 1
};
/** Le disposizioni possibili dello stesso numero di blocchi. */
const forme = blocchi =>
    [1, 2, 4, 8]
        .filter(v => v <= blocchi)
        .map(v => [String(v), v === 1 ? 'una via' : v === blocchi ? 'tutta insieme' : `${v} vie`]);

export function apri(q) {
    const { conf } = q;
    let vie = 1,
        passi = [];
    const P = q.passi({ ritmo: 1000, nome: 'Accessi alla memoria' }),
        blocchi = () => conf.insiemi * conf.vie,
        forma = () => ({ blocco: conf.blocco, insiemi: blocchi() / vie, vie, politica: conf.politica });
    const campo = scelta('Posti per blocco', forme(conf.insiemi * conf.vie), String(conf.vie), v => {
        vie = Number(v);
        rifai(P.i);
        q.mostra();
    });
    q.comandi.append(campo);
    const rifai = da => {
        passi = segui(conf.indirizzi, forma());
        P.nuovi(passi.length + 1, da);
    };
    const leggi = () => {
        ({ vie } = conf);
        campo.querySelector('select').value = String(vie);
        rifai(conf.passo);
    };
    leggi();

    function disegna() {
        const p = passi[P.i - 1],
            F = forma(),
            C = campi(F, conf.bit),
            stato = p?.stato ?? Array.from({ length: F.insiemi }, () => []),
            b = bilancio(passi.slice(0, P.i)),
            bit = p ? p.indirizzo.toString(2).padStart(conf.bit, '0') : '',
            lato = Math.min(34, (LARGO - 40) / conf.bit),
            x0 = (LARGO - conf.bit * lato) / 2,
            parte = k => (k < C.etichetta ? 3 : k < C.etichetta + C.insieme ? 1 : 0);
        q.conti([
            ['a segno', `${b.preso} su ${P.i}`],
            ['mancati alla prima visita', String(b.obbligatorio)],
            ['mancati per un posto conteso', String(b.conflitto)],
            ['mancati per poco spazio', String(b.capacita)]
        ]);
        const largo = Math.min(120, (LARGO - 130) / vie),
            alto = Math.min(30, 200 / F.insiemi);
        const centro = (da, quanti) => x0 + (da + quanti / 2) * lato;
        return {
            figura: [
                p && [
                    sv('text', { x: LARGO / 2, y: 20, class: 'conto-fila piccola' }, `indirizzo ${p.indirizzo}`),
                    [...bit].map((v, k) =>
                        sv(
                            'g',
                            { class: `bit ${v === '1' ? 'acceso' : ''} tinta-${parte(k)}` },
                            sv('rect', { x: x0 + k * lato + 1, y: 30, width: lato - 2, height: 28, rx: 4 }),
                            sv('text', { x: x0 + (k + 0.5) * lato, y: 49.5, class: 'cifra' }, v)
                        )
                    ),
                    [
                        [0, C.etichetta, 'etichetta', 3],
                        [C.etichetta, C.insieme, 'insieme', 1],
                        [C.etichetta + C.insieme, C.scarto, 'byte', 0]
                    ].map(
                        ([da, n, nome, t]) =>
                            n > 0 && sv('text', { x: centro(da, n), y: 76, class: `sopra tinta-${t}` }, nome)
                    )
                ],
                stato.map((posto, s) => {
                    const y = 96 + s * alto,
                        qui = p?.insieme === s;
                    return [
                        sv(
                            'text',
                            { x: 92, y: y + alto / 2 + 3, class: `sopra destra ${qui ? 'tinta-1' : ''}` },
                            `insieme ${s}`
                        ),
                        Array.from({ length: vie }, (_, v) => {
                            const n = posto[v],
                                attivo = qui && p.via === v;
                            return sv(
                                'g',
                                { class: `posto ${n === undefined ? 'vuoto' : ''} ${attivo ? p.esito : ''}` },
                                sv('rect', { x: 104 + v * largo, y, width: largo - 4, height: alto - 4, rx: 5 }),
                                n !== undefined &&
                                    sv(
                                        'text',
                                        { x: 102 + (v + 0.5) * largo, y: y + alto / 2 + 3 },
                                        largo > 90 ? `${n * F.blocco}–${(n + 1) * F.blocco - 1}` : n * F.blocco
                                    )
                            );
                        })
                    ];
                })
            ],
            alto: 104 + F.insiemi * alto,
            bene: p?.esito === 'preso',
            frase: !p
                ? 'La cache è vuota. Vai avanti: ogni accesso cerca il suo blocco in un insieme solo.'
                : p.esito === 'preso'
                  ? `Il blocco che comincia a ${p.numero * F.blocco} è già nella cache: a segno.`
                  : `Mancato: il blocco che comincia a ${p.numero * F.blocco} arriva dalla memoria${p.esce === null ? '' : `, e quello che comincia a ${p.esce * F.blocco} esce`}.`
        };
    }
    return { disegna, riparti: leggi, stato: () => ({ vie, ...bilancio(passi) }) };
}
