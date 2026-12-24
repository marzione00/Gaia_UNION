/** What happens on a planet, on a comet, in a belt, on a star. */
import { dec } from '../esercizi.js';
import { colourName, concept, orbitOf, secs, starOf, twilightOf, WIEN } from './concepts.js';

export function planet(x) {
    // Rows measured by an instrument of the ship stay hidden until it is on board (src/navigation/instruments.js).
    const shown = label => x.hidden?.[label] || null,
        value = (label, v) => shown(label) || v;
    const o = orbitOf(x.a, x.M, x.L),
        period = o.days < 730 ? dec(o.days, o.days < 10 ? 2 : 1) + ' giorni' : dec(o.years, 2) + ' anni';
    const orbit = {
        key: 'orbita',
        label: 'ORBITA',
        rows: [
            ['Distanza dalla stella', dec(x.a, x.a < 0.1 ? 4 : 3) + ' UA'],
            ['Periodo orbitale', period],
            ['Velocità orbitale', dec(o.speed, 1) + ' km/s'],
            ['Luce ricevuta', value('Luce', `${dec(o.flux, o.flux < 10 ? 2 : 0)} volte la Terra`)]
        ],
        concept: concept(
            'physics-13',
            `Sull'orbita la gravità della stella fa da forza centripeta, quindi v = √(GM/a): con M = ${dec(x.M, 2)} masse solari e a = ${dec(x.a, 3)} UA la velocità è ${dec(o.speed, 1)} km/s. Il periodo segue la terza legge di Keplero, T² = a³/M in anni: T = ${dec(o.years, 3)} anni. Sulla mappa le distanze crescono con il logaritmo e il moto è accelerato.`
        )
    };
    const pages = [orbit],
        A = x.atm;
    if (A) {
        // Greenhouse effect of a grey atmosphere (src/worlds/physics.js): Ts = Teq (1 + 0.75 τ)^(1/4).
        const known = !shown('Pressione') && !shown('Effetto serra') && !shown('Temperatura');
        const rows = A.exosphere
            ? [
                  ['Pressione al suolo', value('Pressione', 'esosfera, meno di un centesimo di bar')],
                  ['Temperatura al suolo', value('Temperatura', dec(A.ts, 0) + ' K')]
              ]
            : [
                  ['Pressione al suolo', value('Pressione', dec(A.pressure, A.pressure < 10 ? 2 : 0) + ' bar')],
                  ['Profondità ottica', value('Effetto serra', dec(A.tau, 2))],
                  ['Temperatura di equilibrio', value('Temperatura', dec(A.teq, 0) + ' K')],
                  ['Temperatura al suolo', value('Temperatura', dec(A.ts, 0) + ' K')],
                  ['Effetto serra', value('Effetto serra', `${dec(A.greenhouse, 0)} K`)]
              ];
        const text = A.exosphere
            ? known
                ? `Senza un'atmosfera apprezzabile manca l'effetto serra: la superficie resta alla temperatura di equilibrio, ${dec(A.ts, 0)} K, quella di un corpo che riflette il ${dec(A.albedo * 100, 0)} % della luce e irraggia il resto.`
                : "Senza un'atmosfera apprezzabile manca l'effetto serra, e la superficie resta alla temperatura di equilibrio. Il radiometro infrarosso di bordo la misura."
            : known
              ? `La luce della stella, con un'albedo del ${dec(A.albedo * 100, 0)} %, porta il pianeta alla temperatura di equilibrio Teq = ${dec(A.teq, 0)} K. L'atmosfera trattiene parte della radiazione infrarossa: con uno strato grigio di profondità ottica τ, Ts = Teq · ⁴√(1 + 0,75τ) = ${dec(A.teq, 0)} × ⁴√(1 + 0,75 × ${dec(A.tau, 2)}) = ${dec(A.ts, 0)} K, cioè ${dec(A.greenhouse, 0)} K di effetto serra.`
              : "Con lo spettrografo di bordo si misurano pressione e profondità ottica τ, con il radiometro infrarosso le temperature. Nel modello a strato grigio la temperatura al suolo è Ts = Teq · ⁴√(1 + 0,75τ): più l'atmosfera è opaca all'infrarosso, più la superficie è calda.";
        pages.push({ key: 'atmosfera', label: 'ATMOSFERA', rows, concept: concept('biology-23', text) });
        if (!A.exosphere) {
            const dusk = twilightOf(A.sky),
                peak = WIEN / x.teff,
                ratio = (700 / 450) ** 4,
                sky = colourName(A.sky),
                late = colourName(dusk, true);
            // A blue sky comes from the molecules; a grey one from droplets; a warm one from dust that absorbs blue.
            const why = /^(azzurro|blu)/.test(sky)
                ? `Qui il cielo è ${sky}, come prevede la diffusione dalle molecole; al crepuscolo la luce attraversa molta più aria, perde il blu e arriva ${late}.`
                : /^grigio/.test(sky)
                  ? `Qui il cielo è grigio: con una foschia del ${dec(A.haze * 100, 0)} % le goccioline, più grandi delle molecole, diffondono tutti i colori quasi allo stesso modo; al crepuscolo la luce arriva ${late}.`
                  : `Qui il cielo è ${sky}: diffondono soprattutto le polveri, che assorbono parte del blu; al crepuscolo la luce arriva ${late}${/^(azzurr|blu)/.test(late) ? ', come nei tramonti di Marte' : ''}.`;
            pages.push({
                key: 'cielo',
                label: 'CIELO',
                rows: [
                    ['Colore del cielo', sky],
                    ['Luce al crepuscolo', late],
                    ['Foschia', dec(A.haze * 100, 0) + ' %'],
                    ['Nubi', `coprono il ${dec(A.clouds * 100, 0)} % del cielo`],
                    ['Picco della stella', dec(peak, 0) + ' nm']
                ],
                concept: concept(
                    'physics-26',
                    `Le molecole dell'aria diffondono la luce con un'intensità proporzionale a 1/λ⁴: il blu a 450 nm è diffuso (700/450)⁴ = ${dec(ratio, 1)} volte più del rosso a 700 nm. ${why}`
                )
            });
        }
    }
    if (x.showers?.length) {
        // Meteor showers (1.60.0): the dust of a comet hits the planet at the relative speed of the two orbits.
        const sh = x.showers[0],
            v = sh.speed,
            E = 0.5 * v * v,
            tnt = E / 4.184;
        const rows = [
            ['Sciame', `della ${sh.name.replace(/^Cometa/, 'cometa')}`],
            ['Stato', sh.active ? 'In corso' : `fra ${secs(sh.next)}`],
            ["Velocità d'impatto", dec(v, 1) + ' km/s'],
            ['Energia di 1 g', dec(E, E < 10 ? 1 : 0) + ' kJ']
        ];
        if (x.showers.length > 1)
            rows.push(['Altro sciame', `della ${x.showers[1].name.replace(/^Cometa/, 'cometa')}`]);
        const end = x.air
            ? "Nell'aria il granello si ferma in pochi secondi, la scalda e la fa brillare: è una stella cadente."
            : "Senza un'atmosfera che lo fermi, il granello arriva al suolo e scava un piccolo cratere.";
        pages.push({
            key: 'meteore',
            label: 'METEORE',
            rows,
            concept: concept(
                'physics-08',
                `Una volta per giro il pianeta attraversa la scia di polvere della ${sh.name.replace(/^Cometa/, 'cometa')}, che lo colpisce a ${dec(v, 1)} km/s. Un granello di 1 g porta l'energia cinetica ½mv² = ½ × 0,001 kg × (${dec(v * 1000, 0)} m/s)² = ${dec(E, 0)} kJ, quanto ${tnt < 1000 ? dec(tnt, 0) + ' g' : dec(tnt / 1000, 1) + ' kg'} di tritolo. ${end}`
            )
        });
    }
    if (pages.length > 3)
        pages.forEach(p => {
            if (p.key === 'atmosfera') p.label = 'ARIA';
        });
    return {
        tag: x.unit ? 'PIANETA DI STUDIO' : 'PIANETA DI CONTORNO',
        title: x.name,
        subtitle: x.unit ? x.unit.title : 'Pianeta senza unità di studio',
        style: null,
        open: x.unit ? x.unit.id : null,
        rows: orbit.rows,
        concept: orbit.concept,
        pages: pages.length > 1 ? pages : null
    };
}

export function comet(x) {
    // Kepler's laws and the vis-viva equation on the ellipse; sublimation of the ices near the star.
    const T = x.years,
        period = T < 2 ? dec(T * 365.25, 0) + ' giorni' : dec(T, T < 100 ? 1 : 0) + ' anni';
    const orbit = {
        key: 'orbita',
        label: 'ORBITA',
        rows: [
            ['Distanza dalla stella', dec(x.r, x.r < 10 ? 2 : 1) + ' UA'],
            ['Perielio e afelio', `${dec(x.q, x.q < 1 ? 3 : 2)} e ${dec(x.Q, x.Q < 10 ? 2 : 1)} UA`],
            ['Eccentricità', dec(x.e, 3)],
            ['Periodo', period],
            ['Velocità', dec(x.v, 1) + ' km/s']
        ],
        concept: concept(
            'physics-12',
            `La cometa percorre un'ellisse con la stella in un fuoco, e il raggio che la unisce alla stella spazza aree uguali in tempi uguali: corre al perielio e si attarda all'afelio. La velocità segue v = √(GM(2/r − 1/a)): ${dec(x.vq, 1)} km/s al perielio, ${dec(x.vQ, 2)} km/s all'afelio, ora ${dec(x.v, 1)} km/s a ${dec(x.r, 2)} UA.${x.retro ? ' Gira in senso opposto ai pianeti, come la cometa di Halley.' : ''}`
        )
    };
    const active = x.activity > 0;
    const tail = {
        key: 'coda',
        label: 'CODA',
        rows: [
            ['Luce ricevuta', `${dec(x.flux, x.flux < 10 ? 3 : 0)} volte la Terra`],
            ['Sublimazione', `entro ${dec(x.ract, 2)} UA`],
            ['Attività', dec(x.activity * 100, 0) + ' %'],
            ['Coda di ioni', active ? dec(x.ion, 1) + ' u' : 'Assente'],
            ['Coda di polveri', active ? dec(x.dust, 1) + ' u' : 'Assente']
        ],
        concept: concept(
            'chemistry-11',
            `Il nucleo è ghiaccio e polvere. Vicino alla stella il ghiaccio sublima, cioè passa da solido a gas senza fondere: nel vuoto manca la pressione che serve al liquido. Per il Sole accade entro circa 3 UA, qui entro ${dec(x.ract, 2)} UA. ${active ? 'Il gas ionizzato, spinto dal vento stellare, forma la coda azzurra diritta; la polvere, spinta dalla pressione della luce, la coda curva.' : 'Ora la cometa è troppo lontana, e il nucleo resta spento.'}`
        )
    };
    return {
        tag: 'COMETA',
        title: x.name,
        subtitle: x.retro ? 'Orbita retrograda' : 'Orbita diretta',
        style: null,
        rows: orbit.rows,
        concept: orbit.concept,
        pages: [orbit, tail]
    };
}

export function belt(x) {
    const tIn = Math.sqrt(x.aIn ** 3 / x.M),
        tOut = Math.sqrt(x.aOut ** 3 / x.M),
        y = t => dec(t, t < 10 ? 2 : 1) + ' anni';
    return {
        tag: 'CINTURA',
        title: x.name,
        subtitle: x.icy ? 'Ghiaccio e roccia oltre i pianeti' : 'Roccia e metalli fra i pianeti',
        style: null,
        rows: [
            ['Distanza dalla stella', `da ${dec(x.aIn, x.aIn < 10 ? 2 : 1)} a ${dec(x.aOut, x.aOut < 10 ? 2 : 1)} UA`],
            ['Periodo al bordo interno', y(tIn)],
            ['Periodo al bordo esterno', y(tOut)],
            ['Giro sulla mappa', `da ${dec(Math.min(...x.laps), 0)} a ${dec(Math.max(...x.laps), 0)} s`],
            ['Rocce disegnate', String(x.count)]
        ],
        concept: concept(
            'physics-13',
            `Una cintura è fatta di corpi che orbitano ciascuno per conto proprio, senza girare come un disco rigido. Per la terza legge di Keplero, T² = a³/M, al bordo interno un giro dura ${y(tIn)}, al bordo esterno ${y(tOut)}: ${dec(tOut / tIn, 2)} volte di più. Sulla mappa la cintura gira in anelli, ciascuno più lento di quello che lo precede.`
        )
    };
}

export function star(x) {
    const s = starOf(x.teff, x.R);
    return {
        tag: 'STELLA',
        title: x.name,
        subtitle: 'Nana di tipo ' + x.spt,
        style: null,
        rows: [
            ['Temperatura', dec(x.teff, 0) + ' K'],
            ['Raggio', dec(x.R, 3) + ' volte il Sole'],
            ['Massa', dec(x.M, 2) + ' volte il Sole'],
            ['Luminosità', dec(x.L, x.L < 0.1 ? 4 : 3) + ' volte il Sole'],
            ['Picco di emissione', dec(s.peak, 0) + ' nm']
        ],
        concept: concept(
            'physics-30',
            `La stella emette come un corpo nero: il picco cade a λ = b/T = 2,898·10⁶ nm·K / ${dec(x.teff, 0)} K = ${dec(s.peak, 0)} nm. La potenza cresce con la superficie e con la quarta potenza della temperatura: in unità solari L = R²(T/5772)⁴ = ${dec(x.R, 3)}² × (${dec(x.teff, 0)}/5772)⁴ = ${dec(s.L, 4)}, vicino al valore della tabella delle nane, ${dec(x.L, 4)}.`
        )
    };
}
