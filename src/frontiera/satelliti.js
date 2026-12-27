/** Le galassie della frontiera viste dall'ingresso (3.13.1): cinque nuvole di stelle ai bordi della galassia centrale, con le
 * stesse forme dell'ammasso. I posti li sceglie src/navigation/attorno.js; qui si seminano, si accendono e si disegnano. Il
 * modulo arriva dopo l'avvio, quando l'ingresso è già aperto. */
import { color, transform } from '../renderer/math.js';
import { RAGGIO, stelle, VISTE } from './forme.js';

const STELLE = 14000,
    /** La distanza finta a cui il disegno mette le stelle: serve al calcolo della loro grandezza. */
    LONTANO = 60,
    /** Raggio, nelle misure della galassia, e forza dei due aloni. */
    ALONI = [
        [12, 0.5],
        [38, 0.2]
    ];

export class Satelliti {
    constructor(R, galassie) {
        this.R = R;
        this.luce = 0;
        this.corpi = galassie.map((g, i) => {
            const [giro, alto] = VISTE[g.forma];
            return {
                ...g,
                giro,
                alto,
                rollio: [-0.13, 0.16, -0.1, 0.06, 0.12][i % 5],
                accesa: 0,
                tinta: color(g.colore)
            };
        });
    }
    /** Le stelle vanno alla scheda grafica una galassia per quadro, dalla prima all'ultima. */
    semina() {
        const k = this.corpi.find(c => !c.seminata);
        if (!k) return;
        this.R.makeCloud('satellite-' + k.id, STELLE);
        this.R.fillCloud('satellite-' + k.id, stelle(k.forma, STELLE, k.colore, 1));
        k.seminata = true;
    }
    /** Porta in pixel un disegno centrato nell'origine: `X` e `Y` sono la destra e l'alto di chi guarda. */
    schermo({ x, y, r }, X, Y) {
        const { w, h } = this.R,
            [u, v] = [w, h].map(lato => ((2 * r) / RAGGIO / lato) * LONTANO),
            colonna = i => [X[i] * u, Y[i] * v, 0, 0];
        return new Float32Array([
            ...colonna(0),
            ...colonna(1),
            ...colonna(2),
            ((2 * x) / w - 1) * LONTANO,
            (1 - (2 * y) / h) * LONTANO,
            -0.9 * LONTANO,
            LONTANO
        ]);
    }
    piana = p => this.schermo(p, [1, 0, 0], [0, 1, 0]);
    /** La galassia gira attorno al proprio asse e si inclina come nella sua mappa. */
    inclinata(k, p, giro) {
        const a = k.giro + giro,
            [ca, sa, cb, sb] = [Math.cos(a), Math.sin(a), Math.cos(k.alto), Math.sin(k.alto)],
            [cr, sr] = [Math.cos(k.rollio), Math.sin(k.rollio)],
            destra = [ca, 0, -sa],
            alto = [-sa * sb, cb, -ca * sb];
        return this.schermo(
            p,
            destra.map((v, i) => v * cr - alto[i] * sr),
            destra.map((v, i) => v * sr + alto[i] * cr)
        );
    }
    /** Un quadro: `quota` da 0 a 1 segue l'ingresso che si apre e si chiude, `sopra` è la galassia sotto il puntatore. */
    disegna(posti, { quota = 1, giro = 0, ms = 16, sopra = null, quieto = false } = {}) {
        this.semina();
        this.luce = quieto ? 1 : Math.min(1, this.luce + ms / 900);
        this.corpi.forEach((k, i) => {
            const p = posti[i],
                meta = sopra === k.id ? 1 : 0;
            if (!p || !k.seminata) return;
            k.accesa += (meta - k.accesa) * (quieto ? 1 : 1 - Math.exp(-ms / 120));
            // un bagliore dolce dà il colore, poi le stelle
            for (const [raggio, forza] of ALONI)
                this.R.drawMesh('sphere', this.piana(p), transform(0, 0, 0, raggio), {
                    eye: [0, 0, 400],
                    tint: k.tinta,
                    material: 17,
                    opacity: forza * this.luce * quota * (1 + 0.8 * k.accesa)
                });
            const lato = Math.min(1.5, Math.max(0.95, p.r / 42)),
                // sul telefono le galassie sono piccole e chiedono più luce
                luce = p.r < 40 ? 3.2 : 2.3;
            this.R.drawCloud(
                'satellite-' + k.id,
                this.inclinata(k, { ...p, r: p.r * (1 + 0.1 * k.accesa) }, giro * 6),
                {
                    gain: this.luce * quota * (luce + 1.2 * k.accesa),
                    pixels: (lato * LONTANO) / (0.061 * this.R.h)
                }
            );
        });
    }
}
