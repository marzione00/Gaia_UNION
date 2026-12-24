/** Tre dimensioni in prospettiva parallela per i laboratori di analisi (3.7.0): una scatola di valori che si può girare
 * attorno alla verticale. Le parti si disegnano dalla più lontana alla più vicina, così quelle davanti coprono le altre. */
import { sv } from './comune.js';
import { LARGO } from './piano.js';

const GRADI = Math.PI / 180;

export class Spazio {
    /** `x`, `y`, `z` sono gli intervalli della scatola; `giro` e `alza` gli angoli della vista in gradi; `alte` quanto
     * è alta la scatola rispetto alla base. Con `uguali` le tre unità sono la stessa; `zoom` ingrandisce
     * una figura che lascia vuoti gli angoli della scatola, come una sfera. */
    constructor(
        { x, y, z },
        { giro = 35, alza = 28, alte = 0.62, uguali = false, zoom = 1, alto = 14, basso = 306 } = {}
    ) {
        const base = Math.max(x[1] - x[0], y[1] - y[0]),
            quota = z[1] - z[0] || 1;
        this.centro = [(x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z[0] + z[1]) / 2];
        this.perZ = uguali ? 1 : (alte * base) / quota;
        [this.cosA, this.senoA] = [Math.cos(giro * GRADI), Math.sin(giro * GRADI)];
        [this.cosE, this.senoE] = [Math.cos(alza * GRADI), Math.sin(alza * GRADI)];
        const diagonale = Math.hypot(x[1] - x[0], y[1] - y[0]);
        // la scala vale per ogni giro: girando, il disegno resta della stessa misura
        this.scala =
            zoom *
            Math.min(
                (LARGO - 28) / diagonale,
                (basso - alto) / (diagonale * this.senoE + quota * this.perZ * this.cosE)
            );
        this.mezzo = [LARGO / 2, (alto + basso) / 2];
    }

    /** Ascissa e ordinata nel disegno; il terzo numero dice quanto il punto è lontano da chi guarda. */
    proietta([x, y, z]) {
        const [a, b] = [x - this.centro[0], y - this.centro[1]],
            destra = a * this.cosA - b * this.senoA,
            lontano = a * this.senoA + b * this.cosA,
            su = (z - this.centro[2]) * this.perZ;
        return [
            this.mezzo[0] + destra * this.scala,
            this.mezzo[1] - (lontano * this.senoE + su * this.cosE) * this.scala,
            lontano * this.cosE - su * this.senoE
        ];
    }
    /** Vero se una parete con questa direzione orizzontale guarda verso di noi. */
    davanti = (nx, ny) => nx * this.senoA + ny * this.cosA < -1e-9;

    via(punti, chiusa = false) {
        const passi = punti.map(p => {
            const [X, Y] = this.proietta(p);
            return `${X.toFixed(1)} ${Y.toFixed(1)}`;
        });
        return `M${passi.join('L')}${chiusa ? 'Z' : ''}`;
    }
    linea = (punti, classe) => sv('path', { d: this.via(punti), class: classe });
    faccia = (punti, classe, attributi = {}) => sv('path', { d: this.via(punti, true), class: classe, ...attributi });
    /** Una scritta accanto a un punto, spostata di dx e dy. */
    scritta(punto, testo, { dx = 0, dy = 0, classe = 'tacca' } = {}) {
        const [X, Y] = this.proietta(punto);
        return sv('text', { x: (X + dx).toFixed(1), y: (Y + dy).toFixed(1), class: classe }, testo);
    }

    /** Il bordo della base e le lettere degli assi. */
    base({ x, y, z }) {
        const q = Math.min(Math.max(0, z[0]), z[1]);
        return [
            this.faccia(
                [
                    [x[0], y[0], q],
                    [x[1], y[0], q],
                    [x[1], y[1], q],
                    [x[0], y[1], q]
                ],
                'pianta'
            ),
            this.scritta([x[1], y[0], q], 'x', { dx: 8, dy: 14, classe: 'nome-asse' }),
            this.scritta([x[0], y[1], q], 'y', { dx: -10, dy: 4, classe: 'nome-asse' })
        ];
    }
}
