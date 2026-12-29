/** Una spedizione affidabile disegnata nel tempo: chi manda a sinistra, chi riceve a destra, il tempo che scende. Toccando una
 * partenza la si fa perdere. */
import { resa, spedisci } from '../../sistemi.js';
import { numero } from '../../calcolo.js';
import { scelta, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Trasmissione affidabile: finestra e conferme';
export const predefiniti = { pacchetti: 8, finestra: 4, ritardo: 3, perde: [], modo: 'indietro' };
const XA = 74,
    XB = LARGO - 74,
    Y0 = 34;

export function apri(q) {
    const { conf } = q;
    let { finestra, ritardo, modo } = conf,
        perde = [...conf.perde];
    const campo = scelta(
        'Dopo una perdita',
        [
            ['indietro', 'si rimanda tutto da lì'],
            ['singolo', 'si rimanda il mancante']
        ],
        modo,
        v => {
            modo = v;
            q.mostra();
        }
    );
    q.comandi.append(campo);
    const corsaF = q.corsa('pacchetti in viaggio insieme', finestra, { min: 1, max: 8, al: v => (finestra = v) }),
        corsaR = q.corsa('tempo per arrivare', ritardo, { min: 1, max: 6, al: v => (ritardo = v) });
    const calcola = () => spedisci({ pacchetti: conf.pacchetti, finestra, ritardo, perde, modo });

    function disegna() {
        const x = calcola(),
            passo = Math.min(20, 420 / (x.fine + 1)),
            Y = t => Y0 + t * passo,
            partenze = x.eventi.filter(e => e.tipo === 'dati');
        q.conti([
            ['tempo in tutto', String(x.fine)],
            ['spedizioni', `${x.spediti} per ${conf.pacchetti} pacchetti`],
            ['canale usato senza perdite, a lungo andare', `${numero(100 * resa(finestra, ritardo), 0)}%`],
            ['andata e ritorno', String(2 * ritardo)]
        ]);
        const linea = e => {
            const va = e.tipo === 'dati',
                [xa, xb] = va ? [XA, XB] : [XB, XA],
                k = e.perso ? 0.55 : 1;
            return sv('line', {
                x1: xa,
                y1: Y(e.da),
                x2: xa + (xb - xa) * k,
                y2: Y(e.da) + (Y(e.a) - Y(e.da)) * k,
                class: `volo ${e.tipo} ${e.perso ? 'perso' : ''}`
            });
        };
        return {
            figura: [
                sv('text', { x: XA, y: 18, class: 'nome-dati centro' }, 'chi manda'),
                sv('text', { x: XB, y: 18, class: 'nome-dati centro' }, 'chi riceve'),
                sv('line', { x1: XA, y1: Y0 - 6, x2: XA, y2: Y(x.fine) + 8, class: 'asse' }),
                sv('line', { x1: XB, y1: Y0 - 6, x2: XB, y2: Y(x.fine) + 8, class: 'asse' }),
                x.eventi.map(e => {
                    if (e.tipo === 'scadenza')
                        return sv('text', { x: XA - 23, y: Y(e.da) + 4, class: 'sopra destra tinta-4' }, 'scaduto');
                    const croce = [XA + (XB - XA) * 0.55, Y(e.da) + (Y(e.a) - Y(e.da)) * 0.55];
                    return [
                        linea(e),
                        e.perso &&
                            sv('path', {
                                d: `M${(e.tipo === 'dati' ? croce[0] : XB - (croce[0] - XA)) - 5} ${croce[1] - 5}l10 10m0 -10l-10 10`,
                                class: 'croce'
                            }),
                        e.tipo === 'dati' &&
                            sv('text', { x: XA - 9, y: Y(e.da) + 4.5, class: 'numero-pacchetto' }, e.n + 1)
                    ];
                })
            ],
            alto: Y(x.fine) + 20,
            bene: x.sprecati === 0 && resa(finestra, ritardo) === 1,
            frase: perde.length
                ? modo === 'indietro'
                    ? `Dopo la perdita chi riceve scarta ciò che arriva fuori posto, e si rimanda tutto da lì. Spedizioni in più: ${x.sprecati}.`
                    : `Chi riceve tiene ciò che arriva fuori posto, e si rimanda soltanto ciò che manca. Spedizioni in più: ${x.sprecati}.`
                : finestra === 1
                  ? 'Un pacchetto alla volta: quasi tutto il tempo si passa ad aspettare la conferma.'
                  : finestra >= 1 + 2 * ritardo
                    ? 'La finestra copre l’andata e il ritorno: si spedisce senza mai fermarsi.'
                    : 'Partono alcuni pacchetti, poi si aspetta la prima conferma. Tocca una partenza per far perdere quel pacchetto.',
            toccato: {
                valori(svg, evento) {
                    const [px, py] = toccato(svg, evento),
                        k = partenze.findIndex(e => Math.abs(Y(e.da) - py) < Math.max(7, passo / 2));
                    return px < XA + 60 && k >= 0 ? k : null;
                }
            }
        };
    }
    return {
        disegna,
        riparti() {
            ({ finestra, ritardo, modo } = conf);
            perde = [...conf.perde];
            campo.querySelector('select').value = modo;
            corsaF.scrivi(finestra);
            corsaR.scrivi(ritardo);
        },
        tocca: k => (perde = perde.includes(k) ? perde.filter(x => x !== k) : [...perde, k]),
        stato: () => {
            const { fine, spediti } = calcola();
            return { finestra, ritardo, modo, perde, fine, spediti };
        }
    };
}
