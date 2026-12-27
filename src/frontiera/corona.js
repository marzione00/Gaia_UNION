/** Le galassie della frontiera nello spazio della galassia centrale (3.13.1): stesse stelle, stessa camera, stesse misure. Le
 * disegna l'ingresso attorno alla prima galassia, e da lì la scena della frontiera vola dentro quella scelta e ne torna. */
import { ANGOLI, ORBITA, postiInOrbita, SCALA, versoDi } from '../navigation/attorno.js';
import { clamp, color, mul, norm, transform } from '../renderer/math.js';
import { starGain } from '../scene/data.js';
import { sorte } from './forme.js';

/** Il nome della vista da cui si parte e a cui si torna. */
export const INGRESSO = 'ingresso';
const { sin, cos, asin, exp, PI } = Math,
    SCIA = 'corona-scia',
    STELLE_SCIA = 30000;

/** La scia di stelle lungo l'orbita: più fitta vicino a ogni galassia, da cui prende il colore. */
export function scia(colori, n = STELLE_SCIA, seme = 77) {
    const r = sorte(seme),
        g = () => (r() + r() + r() + r() - 2) * 0.866,
        a = new Float32Array(n * 7),
        tinte = colori.map(c => color(c).slice(0, 3)),
        lontano = (f, k) => Math.abs(((f - ANGOLI[k] + 3 * PI) % (2 * PI)) - PI);
    for (let i = 0; i < n; i++) {
        let f, vicina, d;
        do {
            f = r() * 2 * PI;
            vicina = ANGOLI.map((_, k) => [lontano(f, k), k]).sort((p, q) => p[0] - q[0]);
            [[d]] = vicina;
        } while (r() > 0.3 + 0.7 * exp(-((d / 0.34) ** 2)));
        const [[da, ka], [db, kb]] = vicina,
            q = (ORBITA + g() * (1.5 + 2.4 * d)) * (1 + 0.012 * sin(5 * f)),
            peso = db / (da + db),
            luce = (0.4 + 0.6 * r()) * (0.35 + 0.65 * exp(-((d / 0.4) ** 2)));
        a.set([q * sin(f), g() * (0.7 + 1.1 * d), q * cos(f)], i * 7);
        for (let j = 0; j < 3; j++)
            a[i * 7 + 3 + j] = luce * (0.35 + 0.65 * (tinte[ka][j] * peso + tinte[kb][j] * (1 - peso)));
        a[i * 7 + 6] = 0.25 + r() * 0.6 + (r() < 0.002 ? 1.4 : 0);
    }
    return a;
}

/** Mette i corpi della scena in orbita. Ognuno mostra a chi sta in `eye` lo stesso profilo della propria mappa, e `giro` lo fa
 * dondolare piano attorno al suo asse. `volo` dice se a volerle così è un volo della scena o l'ingresso. */
export function mettiInOrbita(S, eye, giro = 0) {
    const verso = versoDi(eye),
        posti = postiInOrbita(verso),
        spinta = 0.45 * sin(3 * giro),
        [c, s] = [cos(spinta), sin(spinta)];
    S.corpi.forEach((k, i) => {
        if (!k.g) {
            Object.assign(k, {
                centro: [0, 0, 0],
                scala: 1,
                M: [
                    [1, 0, 0],
                    [0, 1, 0],
                    [0, 0, 1]
                ]
            });
            return;
        }
        const centro = posti[i - 1],
            d = norm(eye.map((v, j) => v - centro[j])),
            [yaw, alto] = [Math.atan2(d[0], d[2]), asin(d[1])],
            destra = [cos(yaw), 0, -sin(yaw)],
            su = [-sin(yaw) * sin(alto), cos(alto), -cos(yaw) * sin(alto)],
            R = k.M0.map(([x, y, z]) => [x * c - z * s, y, x * s + z * c]);
        k.centro = centro;
        k.scala = SCALA;
        k.M = [0, 1, 2].map(j => [0, 1, 2].map(q => destra[j] * R[0][q] + su[j] * R[1][q] + d[j] * R[2][q]));
    });
    return (S.corona = { verso, distanza: Math.hypot(...eye), volo: false });
}
/** La scia, con la luce chiesta. */
export function disegnaScia(S, vp, luce) {
    const R = S.R;
    if (!S.sciaPronta) {
        R.makeCloud(SCIA, STELLE_SCIA);
        R.fillCloud(SCIA, scia(S.ammasso.galassie.map(g => g.colore)));
        S.sciaPronta = true;
    }
    R.drawCloud(SCIA, mul(vp, transform(0, 0, 0, 1, S.corona.verso)), {
        gain: 2.2 * luce * clamp(210 / S.corona.distanza, 0.5, 1) * clamp(R.sceneHeight / R.h || 1, 0.5, 1.2)
    });
}
/** Il cielo e la galassia centrale come nella mappa, finché si vola: `luce` va da 1, all'ingresso, a 0, dentro un'altra. */
export function cieloDellaMappa(S, luce) {
    const R = S.R,
        { eye, target, fov, lens } = S.posa;
    R.drawEnvironment(1, eye, target, fov, [0.4, 1, 0.7], [0, 0, 0], 0.72 * (0.3 + 0.7 * luce), null, lens);
    if (luce > 0.02)
        R.drawStars(S.vp, R.starCount, 0, false, luce * starGain(Math.hypot(...eye), R.h, R.sceneHeight / R.h));
    disegnaScia(S, S.vp, luce);
}

/** Ciò che l'ingresso chiede: nomi e colori delle galassie, e il loro disegno nella camera della mappa. */
export class Corona {
    constructor(scena) {
        this.scena = scena;
        this.luce = 0;
        this.quadri = 0;
        this.corpi = scena.ammasso.galassie;
        this.accese = new Map(this.corpi.map(g => [g.id, 0]));
    }
    /** Un quadro dell'ingresso: `eye` è l'occhio a ingresso aperto, che decide i posti; `vp` e `occhio` sono la camera di adesso;
     * `quota` va da 0 a 1 mentre l'ingresso si apre; `sopra` è la galassia sotto il puntatore. */
    disegna({ eye, vp, occhio, quota = 1, giro = 0, ms = 16, sopra = null, quieto = false }) {
        const S = this.scena;
        mettiInOrbita(S, eye, giro);
        // Una galassia ogni quattro quadri va alla scheda grafica: l'ingresso resta fluido.
        if (this.quadri++ % 4 === 0) S.semina(null, 1);
        this.pronta = S.pronta;
        this.luce = quieto ? 1 : Math.min(1, this.luce + ms / 1400);
        disegnaScia(S, vp, this.luce * quota);
        for (const k of S.corpi) {
            if (!k.g || !S.semi.has(k.id)) continue;
            const meta = sopra === k.id ? 1 : 0,
                prima = this.accese.get(k.id),
                a = prima + (meta - prima) * (quieto ? 1 : 1 - exp(-ms / 140));
            this.accese.set(k.id, a);
            S.stelleDi(k, vp, occhio, this.luce * quota, 1 + 0.6 * a);
        }
    }
}
