/** Un cerchio da posare in un campo: quanto il campo gira lungo il bordo, quanto ne esce, e che cosa resta dividendo per
 * l'area quando il cerchio si stringe. */
import { campo, giro, inTeX } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { fraEstremi } from '../comune.js';
import { pianoUguale } from '../livelli/mappa.js';
import { cerchio, frecce, vettore } from './frecce.js';

export const titolo = 'Divergenza e rotore di un campo piano';
export const predefiniti = { campo: ['-y', 'x'], x: [-3, 3], cy: 0, x0: 1, y0: 0.5, r: 0.8 };

/** Dove il campo manca, come al centro di un gorgo ideale, il numero è assente. */
const n3 = x => (Number.isFinite(x) ? numero(x, 3) : 'assente'),
    INTORNO = 8;

export function apri(q) {
    const { conf } = q;
    let { x0, y0, r } = conf,
        P = null,
        F = null,
        sfondo = [];
    const prepara = () => {
        P = pianoUguale(conf.x, conf.cy);
        F = campo(conf.campo);
        sfondo = frecce(P, F);
    };
    prepara();
    const corsaX = q.corsa('centro x', x0, { ...fraEstremi(() => [P.x0, P.x1]), scritto: n3, al: v => (x0 = v) }),
        corsaY = q.corsa('centro y', y0, { ...fraEstremi(() => [P.y0, P.y1]), scritto: n3, al: v => (y0 = v) }),
        corsaR = q.corsa('raggio', r, { min: 0.05, max: 1.6, passo: 0.05, scritto: n3, al: v => (r = v) });

    function disegna() {
        const { circolazione, flusso } = giro(F, [x0, y0], r),
            area = Math.PI * r * r,
            rotore = F.rotore(x0, y0),
            divergenza = F.divergenza(x0, y0),
            vicini = Math.abs(circolazione / area - rotore) < 0.02 && Math.abs(flusso / area - divergenza) < 0.02,
            bordo = Array.from({ length: INTORNO }, (_, k) => (2 * Math.PI * k) / INTORNO).map(a => [
                x0 + r * Math.cos(a),
                y0 + r * Math.sin(a)
            ]);
        q.conti([
            ['circolazione lungo il bordo', n3(circolazione)],
            ['circolazione diviso area', n3(circolazione / area)],
            ['rotore al centro', n3(rotore)],
            ['flusso attraverso il bordo', n3(flusso)],
            ['flusso diviso area', n3(flusso / area)],
            ['divergenza al centro', n3(divergenza)]
        ]);
        return {
            toccato: P,
            figura: [
                P.dentro(
                    ...sfondo,
                    cerchio(P, [x0, y0], r, 'giro'),
                    ...bordo.map(p => vettore(P, p, F.in(...p), 'v', { scala: 20, minima: 6, massima: 50 })),
                    P.punto(x0, y0, 'punto forte')
                ),
                P.assi().filter(e => e.tagName === 'text')
            ],
            bene: vicini,
            frase: !Number.isFinite(rotore)
                ? `Al centro il campo manca, e lì rotore e divergenza sono senza valore. La circolazione attorno vale ${n3(circolazione)}.`
                : vicini
                  ? `Divisi per l’area del cerchio, giro e uscita danno rotore ${n3(rotore)} e divergenza ${n3(divergenza)}.`
                  : `Il cerchio è largo e il campo cambia al suo interno: stringendolo, i due rapporti si avvicinano a rotore e divergenza.`
        };
    }

    return {
        disegna,
        riparti() {
            ({ x0, y0, r } = conf);
            prepara();
            corsaX.scrivi(x0);
            corsaY.scrivi(y0);
            corsaR.scrivi(r);
        },
        tocca([x, y]) {
            [x0, y0] = [x, y];
            corsaX.scrivi(x0);
            corsaY.scrivi(y0);
        },
        scritta: () => `\\mathbf F=\\left(${conf.campo.map(inTeX).join(';\\;')}\\right)`,
        stato: () => ({
            x0,
            y0,
            r,
            ...giro(F, [x0, y0], r),
            rotore: F.rotore(x0, y0),
            divergenza: F.divergenza(x0, y0)
        })
    };
}
