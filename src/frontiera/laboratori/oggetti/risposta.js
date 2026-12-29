/** Chi risponde a una chiamata: si parte dalla classe dell'oggetto e si sale finché una classe ha quel metodo. Le chiamate fatte
 * dal metodo ripartono dal basso, oppure dalla classe in cui sono scritte. */
import { chiamate } from '../../software.js';
import { casella, scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Selezione del metodo ed ereditarietà';
export const predefiniti = {
    classi: [
        { nome: 'Figura', padre: null, metodi: { descrivi: ['area'], area: [] } },
        { nome: 'Cerchio', padre: 'Figura', metodi: { area: [] } },
        { nome: 'Rettangolo', padre: 'Figura', metodi: { area: [] } },
        { nome: 'Quadrato', padre: 'Rettangolo', metodi: { descrivi: ['super.descrivi'] } }
    ],
    oggetto: 'Quadrato',
    metodo: 'descrivi',
    fissa: false,
    passo: 0
};
const RIGA = 20;

const scritto = ([m, chiama]) => (chiama.length ? `${m} → ${chiama.join(', ')}` : m),
    lungo = c => Math.max(...Object.entries(c.metodi).map(m => scritto(m).length));

/** Il posto di ogni classe: un piano per ogni grado di discendenza, larga quanto le sue discendenti. */
function posti(classi) {
    const figli = n => classi.filter(c => c.padre === n),
        largo = c => Math.max(1, ...[figli(c.nome).reduce((s, f) => s + largo(f), 0)]),
        alto = c => 32 + RIGA * Math.max(1, Object.keys(c.metodi).length),
        P = {},
        grado = c => (c.padre ? 1 + grado(classi.find(x => x.nome === c.padre)) : 0),
        livelli = [];
    classi.forEach(c => (livelli[grado(c)] = Math.max(livelli[grado(c)] ?? 0, alto(c))));
    const cime = figli(null),
        unita = (LARGO - 12) / cime.reduce((s, c) => s + largo(c), 0);
    const metti = (c, da) => {
        const g = grado(c),
            w = Math.min(unita * largo(c) - 8, Math.max(112, 18 + 7.7 * lungo(c))),
            x = 6 + (da + largo(c) / 2) * unita;
        P[c.nome] = { x, w, y: 10 + livelli.slice(0, g).reduce((s, h) => s + h + 34, 0), h: alto(c) };
        let d = da;
        for (const f of figli(c.nome)) {
            metti(f, d);
            d += largo(f);
        }
    };
    let da = 0;
    for (const c of cime) {
        metti(c, da);
        da += largo(c);
    }
    return { P, alto: 20 + livelli.reduce((s, h) => s + h + 34, 0) - 34 };
}
export function apri(q) {
    const { conf } = q;
    let mio, passi, completa, T;
    const P = q.passi({ ritmo: 1100, nome: 'Classi guardate' }),
        comandi = [];
    function calcola(da = 0) {
        const C = chiamate(conf.classi, mio.oggetto, mio.metodo, mio.fissa);
        completa = C.completa;
        passi = C.passi.flatMap(p =>
            p.visitate.map((c, k) => ({
                ...p,
                classe: c,
                prima: k === 0,
                ultima: k === p.visitate.length - 1 && p.trovata === c
            }))
        );
        P.nuovi(passi.length + 1, da);
    }
    const cambia = (voce, x) => {
        mio[voce] = x;
        calcola();
        q.mostra();
    };
    function parti() {
        mio = { oggetto: conf.oggetto, metodo: conf.metodo, fissa: conf.fissa };
        T = posti(conf.classi);
        const metodi = [...new Set(conf.classi.flatMap(c => Object.keys(c.metodi)))];
        comandi.splice(0).forEach(c => c.remove());
        comandi.push(
            scelta(
                'Oggetto di classe',
                conf.classi.map(c => [c.nome, c.nome]),
                mio.oggetto,
                x => cambia('oggetto', x)
            ),
            scelta(
                'Chiamata',
                metodi.map(m => [m, `${m}()`]),
                mio.metodo,
                x => cambia('metodo', x)
            ),
            casella('Scelta fatta prima di eseguire', mio.fissa, x => cambia('fissa', x))
        );
        q.comandi.append(...comandi);
        calcola(conf.passo);
    }
    parti();
    return {
        disegna() {
            const p = passi[P.i - 1],
                fatti = passi.slice(0, P.i),
                risposte = fatti.filter(x => x.ultima).map(x => `${x.classe}.${x.metodo}`),
                fine = P.i === passi.length;
            q.conti([
                ['ha risposto', risposte.join(', poi ') || 'ancora nessuno'],
                ['classi guardate', String(P.i)]
            ]);
            return {
                figura: [
                    conf.classi
                        .filter(c => c.padre)
                        .map(c => {
                            const [a, b] = [T.P[c.nome], T.P[c.padre]];
                            return sv('path', {
                                d: `M${a.x} ${a.y}V${a.y - 17}H${b.x}V${b.y + b.h}`,
                                class: 'filo-classi'
                            });
                        }),
                    conf.classi.map(c => {
                        const { x, y, w, h } = T.P[c.nome],
                            sua = c.nome === mio.oggetto,
                            qui = p?.classe === c.nome;
                        return sv(
                            'g',
                            { class: `classe ${sua ? 'sua' : ''} ${qui ? 'qui' : ''}`, 'data-classe': c.nome },
                            sv('rect', { x: x - w / 2, y, width: w, height: h, rx: 9 }),
                            sv('text', { x, y: y + 20, class: 'nome-classe' }, c.nome),
                            Object.entries(c.metodi).map((m, k) =>
                                sv(
                                    'text',
                                    {
                                        x,
                                        y: y + 41 + k * RIGA,
                                        class: `metodo-classe ${qui && p.ultima && m[0] === p.metodo ? 'risponde' : ''}`
                                    },
                                    scritto(m)
                                )
                            )
                        );
                    })
                ],
                alto: T.alto,
                bene: fine && completa,
                frase: !p
                    ? `L’oggetto è di classe ${mio.oggetto} e riceve ${mio.metodo}(). Quale versione risponderà?`
                    : !p.ultima && fine
                      ? `Nessuna classe ha ${p.metodo}(): la chiamata si ferma con un errore.`
                      : !p.ultima
                        ? `${p.classe} non ha ${p.metodo}(): si guarda nella classe da cui discende.`
                        : `Risponde ${p.classe}.${p.metodo}().` +
                          (fine
                              ? ' Tutte le chiamate hanno trovato chi risponde.'
                              : passi[P.i].sopra
                                ? ' Con super la ricerca prosegue dalla classe sopra.'
                                : mio.fissa
                                  ? ' La chiamata che contiene parte dalla classe in cui è scritta.'
                                  : ' La chiamata che contiene riparte dalla classe dell’oggetto.')
            };
        },
        riparti: parti,
        stato: () => ({
            ...mio,
            passo: P.i,
            completa,
            risposte: passi.filter(x => x.ultima).map(x => `${x.classe}.${x.metodo}`)
        })
    };
}
