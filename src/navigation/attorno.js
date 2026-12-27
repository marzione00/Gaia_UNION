/** Attorno alla galassia dell'ingresso (3.13.1): le cinque galassie della frontiera percorrono una sola orbita, nel piano del
 * disco centrale e nelle sue stesse misure. Qui ci sono i posti nello spazio, la camera che le tiene tutte in vista e i nomi;
 * le stelle le disegna src/frontiera/corona.js, che arriva dopo l'avvio. */
import { color } from '../renderer/math.js';
import { palette, theme } from '../ui/toolkit.js';
import { scaledText } from './text.js';

/** Il raggio dell'orbita, dove quello della galassia centrale è 39, e la scala delle galassie, che da sole misurano 40. */
export const ORBITA = 60,
    SCALA = 0.38;
/** L'apertura della camera sulla mappa della galassia. */
export const APERTURA = 0.84;
/** Gli angoli sull'orbita, da chi guarda e nell'ordine del registro: a sinistra, in fondo, a destra, e due davanti. */
export const ANGOLI = [-106, 180, 106, -36, 36].map(g => (g * Math.PI) / 180);
export const postiInOrbita = verso => ANGOLI.map(a => [ORBITA * Math.sin(verso + a), 0, ORBITA * Math.cos(verso + a)]);
/** Da che parte dell'orbita sta chi guarda. */
export const versoDi = eye => Math.atan2(eye[0], eye[2]);

/** Quanto della sua altezza occupa una galassia inclinata: il nome sta subito sotto le stelle. */
const PIATTA = 0.84;
/** Le altezze dell'occhio sul piano dell'orbita, in radianti. */
const ALTEZZE = [0.5, 0.56, 0.62, 0.68, 0.74, 0.8, 0.86, 0.92];

/** Prova a guardare l'orbita da un'altezza: la distanza a cui sta tutta nella finestra F, e dove cadono le galassie. */
function daAltezza(pitch, F, k, { riga, largo }) {
    const [cp, sp] = [Math.cos(pitch), Math.sin(pitch)];
    let distanza = 200,
        centro = { x: F.x + F.w / 2, y: F.y + F.h / 2 },
        viste = [];
    for (let giro = 0; giro < 24; giro++) {
        viste = postiInOrbita(0).map(([x, y, z]) => {
            const lontano = distanza - (y * sp + z * cp);
            return {
                x: centro.x + (k * x) / lontano,
                y: centro.y - (k * (y * cp - z * sp)) / lontano,
                r: (k * 40 * SCALA) / lontano,
                // in fondo all'orbita il nome sta sopra le stelle, fuori dalla galassia centrale
                sopra: z < -0.8 * ORBITA
            };
        });
        const x0 = Math.min(...viste.map(v => v.x - Math.max(v.r, largo / 2))),
            x1 = Math.max(...viste.map(v => v.x + Math.max(v.r, largo / 2))),
            y0 = Math.min(...viste.map(v => v.y - PIATTA * v.r - (v.sopra ? riga : 0))),
            y1 = Math.max(...viste.map(v => v.y + PIATTA * v.r + (v.sopra ? 0 : riga)));
        centro = { x: centro.x + F.x + F.w / 2 - (x0 + x1) / 2, y: centro.y + F.y + F.h / 2 - (y0 + y1) / 2 };
        distanza *= Math.min(1.6, Math.max(0.6, (x1 - x0) / F.w, (y1 - y0) / F.h));
    }
    return { pitch, distanza, centro, viste };
}
/**
 * La camera che mostra l'orbita intera nella finestra F di uno schermo alto h, e dove cade ogni galassia: centro, raggio,
 * altezza del nome e riquadro da premere. `centro` è il punto dello schermo dove sta il nucleo della galassia centrale.
 * Dove lo spazio manca torna null, e la galassia centrale prende tutta la finestra.
 */
export function inquadraOrbita(F, h, { scala = 1 } = {}) {
    if (F.h < 165 || F.w < 290) return null;
    const grande = F.w >= 540 && F.h >= 300,
        riga = Math.round((grande ? 37 : 17) * scala),
        largo = (grande ? 118 : 84) * scala,
        k = h / (2 * Math.tan(APERTURA / 2)),
        // Più la finestra è alta, più si guarda dall'alto: vince l'altezza che porta più vicino, e a parità la più alta.
        prove = [...ALTEZZE].reverse().map(p => daAltezza(p, F, k, { riga, largo })),
        vicina = Math.min(...prove.map(p => p.distanza)),
        { viste, ...camera } = prove.find(p => p.distanza < 1.02 * vicina);
    const posti = viste.map(({ x, y, r, sopra }) => {
        const alto = Math.max(44, 2 * PIATTA * r + riga),
            lato = Math.max(48, 2 * r, largo),
            su = sopra ? y - PIATTA * r - riga : y + PIATTA * r + riga - alto;
        return {
            x,
            y,
            r,
            nome: sopra ? su : y + PIATTA * r,
            riga,
            grande,
            b: { x: x - lato / 2, y: su, w: lato, h: alto }
        };
    });
    // Dove due riquadri si toccano, quello più in basso comincia sotto il nome dell'altro; se così resta troppo poco da
    // premere, come con le scritte ingrandite su uno schermo piccolo, l'orbita manca.
    for (const { b: p } of posti)
        for (const { b: q } of posti)
            if (q.y > p.y && q.y < p.y + p.h && p.x < q.x + q.w && q.x < p.x + p.w) {
                const giu = p.y + p.h - q.y;
                q.y += giu;
                q.h -= giu;
            }
    if (posti.some(({ b, nome }) => b.h < 44 || b.y > nome)) return null;
    // il nucleo della galassia centrale resta libero dai nomi delle discipline
    const { x, y } = camera.centro,
        q = (k * 6) / camera.distanza;
    return { posti, nucleo: { x: x - q, y: y - 0.7 * q, w: 2 * q, h: 1.4 * q }, ...camera };
}

/** I nomi delle galassie della frontiera, sotto le loro stelle. */
export function nomiFrontiera(v, posti, galassie, azioni) {
    const { stato, sc, R, cornice, premibile } = v;
    posti.forEach((p, i) => {
        const g = galassie[i];
        if (!g) return;
        const id = 'galassia-' + g.id,
            s = stato(id),
            { x, y, w, h } = p.b;
        if (s.fuoco) cornice(x, y, w, h, 12);
        const centro = { align: 'center' },
            stile = p.grande ? 'mini' : 'micro',
            largo = Math.max(R.textWidth(g.nome, stile) * sc, p.grande ? R.textWidth(g.materia, 'micro') * sc : 0);
        // un fondo scuro tiene leggibile il nome anche davanti alle stelle
        R.roundRect(p.x - largo / 2 - 7, p.nome - 2, largo + 14, p.riga, 8, color(theme.bg, 0.62));
        scaledText(R, g.nome, p.x, p.nome, stile, s.sopra ? palette.pale : color(g.colore), sc, centro);
        if (p.grande) scaledText(R, g.materia, p.x, p.nome + 18 * sc, 'micro', color('#b9c6db'), sc, centro);
        premibile(id, `${g.nome}, galassia della frontiera: ${g.materia}`, x, y, w, h, () => azioni.galassia(g.id));
    });
}
