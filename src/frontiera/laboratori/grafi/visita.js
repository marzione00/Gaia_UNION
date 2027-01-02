/** Visitare un grafo: in ampiezza a cerchi, in profondità fino in fondo e poi indietro. */
import { visita } from '../../discreta.js';
import { scelta } from '../comune.js';
import { partenza } from './esecuzione.js';

export const titolo = 'Visite di un grafo: ampiezza e profondità';
export const predefiniti = { da: 'A', modo: 'ampiezza' };
export const parte = true;

export function comandi(q, rifai) {
    if (q.conf.scelte?.some(s => s.modo)) return;
    const campo = scelta(
        'Visita',
        [
            ['ampiezza', 'in ampiezza'],
            ['profondita', 'in profondità']
        ],
        q.conf.modo,
        v => {
            q.conf.modo = v;
            rifai();
        }
    );
    q.comandi.append(campo);
    return () => (campo.querySelector('select').value = q.conf.modo);
}
export const calcola = (G, conf) => visita(G, partenza(G, conf), conf.modo);

export function mostra(G, passi, i, { modo }, q) {
    const p = passi[i],
        nomi = l => l.map(k => G.nomi[k]).join(', ') || 'nessuno',
        ampiezza = modo === 'ampiezza',
        // i nodi di una parte separata non si raggiungono mai
        finita = i === passi.length - 1,
        fuori = G.nomi.length - p.ordine.length;
    q.conti([
        ['visitati, in ordine', nomi(p.ordine)],
        [ampiezza ? 'in fila' : 'nella pila', nomi(p.attesa)]
    ]);
    return {
        segni: {
            nodo: k => (k === p.nodo ? 'qui' : p.ordine.includes(k) ? 'fatto' : p.attesa.includes(k) ? 'attesa' : ''),
            arco: k => (p.albero.includes(k) ? 'preso' : ''),
            nota: k => (p.ordine.includes(k) ? (ampiezza ? p.distanza[k] : p.ordine.indexOf(k) + 1) : '')
        },
        bene: finita && !fuori,
        frase: finita
            ? fuori
                ? `Visita finita: ${fuori} nodi non si raggiungono da qui.`
                : ampiezza
                  ? 'Visita finita: il numero accanto a ogni nodo è la sua distanza, contata in archi.'
                  : 'Visita finita: il numero accanto a ogni nodo dice quando è stato raggiunto.'
            : p.nodo === null
              ? 'Tocca un nodo per partire da lì, poi vai avanti un passo alla volta.'
              : ampiezza
                ? `Si prende ${G.nomi[p.nodo]}, il primo della fila, e i suoi vicini nuovi si mettono in coda.`
                : `Si prende ${G.nomi[p.nodo]}, l’ultimo arrivato, e si prosegue dai suoi vicini.`
    };
}
