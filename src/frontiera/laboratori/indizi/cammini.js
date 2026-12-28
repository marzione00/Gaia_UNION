/** Chi sa qualcosa di chi: i cammini fra due nodi, aperti o chiusi secondo ciò che si conosce, e la prova con i numeri. */
import { cammini, combinazioni, eliminando } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { el, pulsante, scelta } from '../comune.js';
import { disegnaRete, RETI, sottoIlDito } from './reti.js';

export const titolo = 'Indizi e credenze: chi sa qualcosa di chi';
export const predefiniti = { rete: 'giardino', da: 'I', a: 'S', noti: [] };

export function apri(q) {
    const { conf } = q;
    let R, da, a, noti;
    const scelte = q.aggiungi(el('div', { class: 'lab-riga' })),
        bottoni = q.aggiungi(el('div', { class: 'lab-bottoni', role: 'group', 'aria-label': 'Nodi conosciuti' })),
        nome = n => R.find(x => x.nome === n).scritta;
    const gira = n => {
        if (n === da || n === a) return;
        noti = noti.includes(n) ? noti.filter(x => x !== n) : [...noti, n];
        q.mostra();
    };
    const riparti = () => {
        R = RETI[conf.rete]();
        ({ da, a } = conf);
        noti = [...conf.noti];
        const cambia = quale => v => {
            if (quale === 'da') [da, a] = [v, v === a ? da : a];
            else [da, a] = [v === da ? a : da, v];
            noti = noti.filter(n => n !== da && n !== a);
            veste();
            q.mostra();
        };
        const veste = () =>
            scelte.replaceChildren(
                scelta(
                    'Da',
                    R.map(n => [n.nome, n.scritta]),
                    da,
                    cambia('da')
                ),
                scelta(
                    'A',
                    R.map(n => [n.nome, n.scritta]),
                    a,
                    cambia('a')
                )
            );
        veste();
    };
    riparti();
    /** Di quanto cambia, al massimo, la probabilità di `a` quando `da` passa da no a sì, a parità di nodi conosciuti. */
    const effetto = () =>
        Math.max(
            ...combinazioni(R, noti).map(c =>
                Math.abs(eliminando(R, a, { ...c, [da]: 0 }).p[1] - eliminando(R, a, { ...c, [da]: 1 }).p[1])
            )
        );
    return {
        disegna() {
            const tutti = cammini(R, da, a, noti),
                aperti = tutti.filter(c => c.aperto),
                fili = (vie, x, y) =>
                    vie.some(({ via }) => via.some((n, k) => [n, via[k + 1]].sort().join() === [x, y].sort().join())),
                E = effetto(),
                probabili = Object.fromEntries(R.map(n => [n.nome, eliminando(R, n.nome).p[1]]));
            bottoni.replaceChildren(
                ...R.filter(n => n.nome !== da && n.nome !== a).map(n =>
                    pulsante(`conosco: ${n.scritta}`, () => gira(n.nome), {
                        'aria-pressed': String(noti.includes(n.nome))
                    })
                )
            );
            q.conti([
                ...tutti.map((c, i) => [
                    `cammino ${i + 1}`,
                    `${c.via.map(nome).join(', ')}: ${c.aperto ? 'aperto' : `chiuso in ${nome(c.passaggi.find(p => !p.aperto).nodo)}`}`
                ]),
                ['quanto cambia uno sapendo l’altro', E < 1e-9 ? 'nulla' : numero(E, 3)]
            ]);
            return {
                figura: disegnaRete(R, {
                    probabili,
                    veste: n => (n === da || n === a ? 'capo' : noti.includes(n) ? 'conosciuto' : ''),
                    filo: (x, y) => (fili(aperti, x, y) ? 'via-aperta' : fili(tutti, x, y) ? 'via-chiusa' : '')
                }),
                toccato: sottoIlDito(R),
                bene: !aperti.length,
                frase: !tutti.length
                    ? 'Fra questi due nodi manca qualunque cammino: sapere l’uno lascia l’altro com’era.'
                    : aperti.length
                      ? `${aperti.length === 1 ? 'Un cammino è aperto' : `${aperti.length} cammini sono aperti`}: sapere «${nome(da)}» sposta la probabilità di «${nome(a)}».`
                      : `Ogni cammino è chiuso: con ciò che si conosce, sapere «${nome(da)}» lascia «${nome(a)}» com’era.`
            };
        },
        tocca: ([n]) => gira(n),
        riparti,
        stato: () => ({
            da,
            a,
            noti: [...noti],
            aperti: cammini(R, da, a, noti).filter(c => c.aperto).length,
            effetto: effetto()
        })
    };
}
