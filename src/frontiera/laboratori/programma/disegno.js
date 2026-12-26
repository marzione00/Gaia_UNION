/** La memoria di un programma disegnata: a sinistra i nomi, divisi per funzione aperta, a destra gli oggetti a cui puntano. Due
 * frecce verso lo stesso oggetto sono due nomi per la stessa cosa. */
import { freccia, sv } from '../comune.js';
import { LARGO } from '../piano.js';

const RIGA = 28,
    CELLA = 27,
    /** Dove finiscono i nomi e dove cominciano gli oggetti. */
    VALORE = 92,
    OGGETTI = 214;
const accorcia = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

/** I nomi con il loro valore; ciò che è cambiato rispetto al passo di prima si accende. */
function nomi(cornici, prima) {
    const figura = [],
        punte = [];
    let y = 8;
    cornici.forEach((c, k) => {
        const ultima = k === cornici.length - 1,
            vecchi = new Map(prima?.cornici[k]?.nome === c.nome ? prima.cornici[k].variabili : []);
        figura.push(
            sv('text', { x: 10, y: y + 14, class: `nome-cornice ${ultima ? 'attiva' : ''}` }, c.nome ?? 'programma')
        );
        y += 22;
        for (const [nome, v] of c.variabili) {
            const nuovo = prima && JSON.stringify(vecchi.get(nome)) !== JSON.stringify(v);
            figura.push(
                sv(
                    'g',
                    { class: `variabile ${nuovo ? 'nuova' : ''} ${ultima ? '' : 'sotto'}` },
                    sv('text', { x: VALORE - 8, y: y + 17, class: 'nome-variabile' }, accorcia(nome, 9)),
                    sv('rect', { x: VALORE, y, width: 'id' in v ? 34 : 104, height: RIGA - 5, rx: 6 }),
                    'id' in v
                        ? sv('circle', { cx: VALORE + 17, cy: y + 11.5, r: 4 })
                        : sv('text', { x: VALORE + 52, y: y + 16.5, class: 'valore-variabile' }, accorcia(v.s, 13))
                )
            );
            if ('id' in v) punte.push({ x: VALORE + 17, y: y + 11.5, id: v.id, nuovo });
            y += RIGA;
        }
        y += 8;
    });
    return { figura, punte, alto: y };
}
/** Un oggetto come una fila di caselle; un dizionario ha le chiavi sopra. */
function oggetto(id, { tipo, v }, y, prima) {
    const chiavi = tipo === 'dizionario',
        quante = v.length,
        largo = Math.max(16, Math.min(chiavi ? 46 : 38, (LARGO - 8 - OGGETTI) / Math.max(1, quante))),
        lettere = Math.max(2, Math.floor(largo / 7.6)),
        punte = [],
        dentro = k => (chiavi ? v[k][1] : v[k]),
        prima0 = prima?.oggetti[id]?.v,
        figura = [
            sv(
                'text',
                { x: OGGETTI, y: y + 11, class: 'tipo-oggetto' },
                { lista: 'lista', tupla: 'tupla' }[tipo] ?? 'dizionario'
            )
        ];
    if (!quante)
        figura.push(sv('rect', { x: OGGETTI, y: y + 16, width: 28, height: CELLA, rx: 5, class: 'cella-vuota' }));
    v.forEach((_, k) => {
        const x = OGGETTI + k * largo,
            e = dentro(k),
            nuovo = prima && JSON.stringify(prima0?.[k]) !== JSON.stringify(v[k]);
        figura.push(
            sv(
                'g',
                { class: `cella-oggetto ${nuovo ? 'nuova' : ''}` },
                sv('rect', { x: x + 0.5, y: y + 16, width: largo - 1, height: CELLA, rx: 4 }),
                'id' in e
                    ? sv('circle', { cx: x + largo / 2, cy: y + 16 + CELLA / 2, r: 3.5 })
                    : sv(
                          'text',
                          { x: x + largo / 2, y: y + 34, class: largo < 26 ? 'stretto' : '' },
                          accorcia(e.s, lettere)
                      ),
                sv(
                    'text',
                    { x: x + largo / 2, y: y + 56, class: 'indice' },
                    chiavi ? accorcia(v[k][0], lettere) : String(k)
                )
            )
        );
        if ('id' in e) punte.push({ x: x + largo / 2, y: y + 16 + CELLA / 2, id: e.id, nuovo });
    });
    return { figura, punte };
}
export function memoria({ cornici, oggetti }, prima) {
    const N = nomi(cornici, prima),
        posti = {},
        disegni = [];
    let y = 8;
    // gli oggetti nell'ordine in cui i nomi li incontrano
    const fila = [],
        visita = id => {
            if (fila.includes(id)) return;
            fila.push(id);
            for (const e of oggetti[id].v.map(x => (Array.isArray(x) ? x[1] : x))) if ('id' in e) visita(e.id);
        };
    N.punte.forEach(p => visita(p.id));
    for (const id of fila) {
        const vicino = N.punte.find(p => p.id === id)?.y;
        if (vicino && vicino - 30 > y) y = vicino - 30;
        posti[id] = y;
        disegni.push(oggetto(id, oggetti[id], y, prima));
        y += 68;
    }
    const frecce = [...N.punte, ...disegni.flatMap(d => d.punte)].map(p =>
        freccia(p.x, p.y, OGGETTI - 3, posti[p.id] + 16 + CELLA / 2, {
            classe: `punta ${p.nuovo ? 'nuova' : ''}`,
            testa: 9
        })
    );
    return { figura: [N.figura, disegni.map(d => d.figura), frecce], alto: Math.max(N.alto, y, 60) };
}
