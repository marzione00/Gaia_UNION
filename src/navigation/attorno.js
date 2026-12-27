/** Attorno alla galassia dell'ingresso (3.13.1): i posti delle cinque galassie della frontiera e i loro nomi. Le stelle le
 * disegna src/frontiera/satelliti.js, che arriva dopo l'avvio. */
import { color } from '../renderer/math.js';
import { palette, theme } from '../ui/toolkit.js';
import { scaledText } from './text.js';

/** Quanto della sua altezza occupa una galassia inclinata: il nome sta subito sotto le stelle. */
const PIATTA = 0.8;

/**
 * Dove stanno le cinque galassie nella finestra F: tre in alto e due in basso, così la galassia centrale, che è una ellisse
 * coricata, riempie il mezzo. Ogni posto ha il centro (x, y), il raggio r e il riquadro da premere, che comprende il nome.
 * `centro` è il rettangolo per la galassia centrale. Dove la finestra è bassa i posti mancano e la galassia la prende tutta.
 */
export function postiSatelliti(F, { scala = 1, ampio = false } = {}) {
    if (F.h < 170 || F.w < 290) return { posti: [], centro: F };
    const grande = ampio || (F.w >= 560 && F.h >= 320),
        riga = Math.round((grande ? 37 : 17) * scala),
        r = Math.min(grande ? 62 : 36, Math.max(20, Math.min(F.w * 0.09, F.h * (grande ? 0.14 : 0.145)))),
        largo = Math.max(48, Math.min(F.w / 3 - 6, Math.max(2 * r, (grande ? 118 : 84) * scala))),
        alto = Math.max(44, 2 * r * PIATTA + riga),
        colonna = k => F.x + largo / 2 + ((F.w - largo) * k) / 2,
        posto = (k, fila) => {
            const y = fila ? F.y + F.h - alto : F.y;
            return {
                x: colonna(k),
                y: y + r * PIATTA,
                r,
                nome: y + 2 * r * PIATTA,
                materia: grande,
                b: { x: colonna(k) - largo / 2, y, w: largo, h: alto }
            };
        },
        // sotto la fila di tre, larga quanto lasciano le due in basso; dove la finestra è alta sta fra le due file
        sopra = F.y + alto * 0.92,
        stretta = Math.min(F.w * 0.56, (F.w - largo) * 0.75),
        fra = F.h - 2 * alto,
        w = Math.max(stretta, Math.min(F.w * 0.84, fra / 0.7)),
        sotto = w > stretta ? alto * 0.92 : 0;
    return {
        posti: [posto(0, 0), posto(1, 0), posto(2, 0), posto(0, 1), posto(2, 1)],
        centro: { x: F.x + (F.w - w) / 2, y: sopra, w, h: F.y + F.h - sopra - sotto }
    };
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
            stile = p.materia ? 'mini' : 'micro',
            largo = Math.max(R.textWidth(g.nome, stile) * sc, p.materia ? R.textWidth(g.materia, 'micro') * sc : 0);
        // un fondo scuro tiene leggibile il nome anche quando un braccio della galassia centrale gli passa dietro
        R.roundRect(p.x - largo / 2 - 7, p.nome - 2, largo + 14, y + h - p.nome + 1, 8, color(theme.bg, 0.62));
        scaledText(R, g.nome, p.x, p.nome, stile, s.sopra ? palette.pale : color(g.colore), sc, centro);
        if (p.materia) scaledText(R, g.materia, p.x, p.nome + 18 * sc, 'micro', color('#b9c6db'), sc, centro);
        premibile(id, `${g.nome}, galassia della frontiera: ${g.materia}`, x, y, w, h, () => azioni.galassia(g.id));
    });
}
