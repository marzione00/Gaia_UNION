/** What happens on the ground and in the air around the explorer. */
import { dec } from '../esercizi.js';
import { clock, CONCEPT_UNITS, GROUND_UNITS, signed, speed, STATES, times } from './concepts.js';

export function ground(x) {
    const head = (tag, rows, c) => ({ tag, title: x.name, subtitle: x.label, style: null, rows, concept: c }),
        concept = (unit, text) => ({ unit, title: CONCEPT_UNITS[unit] || GROUND_UNITS[unit], text });
    if (x.kind === 'mandria') {
        const p = x.vigilance,
            none = (1 - p) ** x.n,
            rows = [
                ['Individui', String(x.n)],
                ['Che cosa fa', STATES[x.state] || x.state],
                ['Velocità', speed(x.speed)],
                [
                    'Predatore più vicino',
                    x.threat ? `${x.threat.name}, a ${dec(x.threat.distance, 0)} u` : 'nessuno in vista'
                ]
            ];
        return head(
            'MANDRIA',
            rows,
            concept(
                'math-c10',
                `Se ogni animale tiene la testa alta per il ${dec(p * 100, 0)} % del tempo, la probabilità che nessuno dei ${x.n} guardi è ${dec(1 - p, 1)}^${x.n} = ${dec(none, 2)}: almeno uno vigila con probabilità ${dec(1 - none, 2)}. Da solo un animale vigila con probabilità ${dec(p, 1)}, e in un attacco la probabilità che il bersaglio sia proprio lui scende a 1/${x.n}.`
            )
        );
    }
    if (x.kind === 'branco') {
        const rows = [
            ['Individui', String(x.n)],
            ['Che cosa fa', STATES[x.state] || x.state],
            ['Velocità', speed(x.speed)],
            ['Preda', x.prey ? `${x.prey.name}, a ${dec(x.prey.distance, 0)} u` : 'nessuna in vista'],
            ['Cacce', `${times(x.hunts, 'tentata', 'tentate')}, ${times(x.catches, 'riuscita', 'riuscite')}`],
            ['Attività', x.nocturnal ? 'notturna' : 'diurna']
        ];
        const d = x.prey ? x.prey.distance : x.sprintFrom,
            gap = x.sprint - x.flee,
            t = d / gap;
        return head(
            'PREDATORE',
            rows,
            concept(
                'physics-03',
                `Nello scatto il predatore corre a ${speed(x.sprint)} e la preda fugge a ${speed(x.flee)}: la distanza cala di ${dec(gap, 1)} u ogni secondo. Da ${dec(d, 0)} u servono ${dec(d, 0)}/${dec(gap, 1)} = ${dec(t, 1)} s, e lo scatto dura ${dec(x.sprintTime, 0)} s: ${t <= x.sprintTime ? 'la raggiunge' : 'la preda resta fuori portata'}. Per questo il predatore si avvicina di soppiatto fino a ${dec(x.sprintFrom, 0)} u.`
            )
        );
    }
    if (x.kind === 'stormo') {
        const rows = [
            ['Individui', String(x.n)],
            ['Che cosa fa', STATES[x.state] || x.state],
            ['Velocità media', speed(x.speed)],
            ['Allineamento', dec(x.order, 2)],
            ['Quota media', dec(x.height, 1) + ' u sul suolo']
        ];
        return head(
            'STORMO',
            rows,
            concept(
                'math-p07',
                `Ogni uccello segue tre regole sui vicini: si avvicina al centro del gruppo, si allinea alla loro velocità e si scosta da chi è troppo vicino (Reynolds, 1987). L'allineamento è la lunghezza della media dei versori delle velocità: qui vale ${dec(x.order, 2)}. Vicino a 1 lo stormo vola compatto nella stessa direzione, vicino a 0 ogni uccello va per conto suo.`
            )
        );
    }
    if (x.kind === 'deriva') {
        const v = Math.hypot(x.wind[0], x.wind[1]),
            rows = [
                ['Individui', String(x.n)],
                ['Che cosa fa', STATES.deriva],
                ['Vento, componente est', speed(x.wind[0])],
                ['Vento, componente nord', speed(x.wind[1])],
                ['Velocità', speed(v)]
            ];
        return head(
            'COLONIA GALLEGGIANTE',
            rows,
            concept(
                'physics-02',
                `La vela riceve la spinta del vento e la colonia si muove con la sua velocità, un vettore con componenti ${dec(x.wind[0], 2)} e ${dec(x.wind[1], 2)} u/s. Il modulo è la radice della somma dei quadrati: √(${signed(x.wind[0])}² + ${signed(x.wind[1])}²) = ${dec(v, 2)} u/s. Quando la colonia arriva alla riva il vento gira e la riporta al largo.`
            )
        );
    }
    if (x.kind === 'salto') {
        // The jump of the explorer (1.68.0): the same push gives a height inversely proportional to the gravity.
        const a = x.gravity * x.g0,
            h = (x.speed * x.speed) / (2 * a),
            t = (2 * x.speed) / a,
            ratio = x.earth / h;
        const rows = [
            ['Gravità', `${dec(x.gravity, 2)} g, ${dec(a, 2)} m/s²`],
            ['Velocità di stacco', dec(x.speed, 1) + ' m/s'],
            ['Altezza del salto', dec(h * 100, 0) + ' cm'],
            ['Sulla Terra', dec(x.earth * 100, 0) + ' cm'],
            ['Tempo di volo', dec(t, 2) + ' s'],
            ['Ultimo salto misurato', x.last > 0 ? dec(x.last * 100, 0) + ' cm' : 'nessuno, premi SALTA'],
            ['Salti fatti qui', String(x.jumps)]
        ];
        const compare =
            Math.abs(1 / ratio - 1) < 0.02
                ? 'uguale a quella terrestre'
                : `${dec(1 / ratio, 2)} volte quella terrestre`;
        // The jetpack (1.76.0): thrust less weight gives the net acceleration of the burn, then the body coasts up.
        const P = x.pack,
            pack = P
                ? ` Con lo zaino a reazione acceso la spinta dà ${dec(P.thrust, 0)} m/s² verso l'alto e la gravità ne toglie ${dec(a, 2)}: l'accelerazione netta è ${dec(P.net, 2)} m/s². Dopo ${dec(P.burn, 1)} s di spinta la velocità è ${dec(P.speed, 1)} m/s e il corpo sale ancora di v²/(2a) = ${dec((P.speed * P.speed) / (2 * a), 1)} m; in tutto ${dec(P.height, 1)} m sopra il punto di stacco, ${dec(P.earth, 1)} m sulla Terra.`
                : '';
        if (P) {
            rows.splice(
                5,
                0,
                ['Zaino a reazione', `${dec(P.thrust, 0)} m/s² per ${dec(P.burn, 1)} s`],
                ['Salita con lo zaino', `${dec(P.height, 1)} m, sulla Terra ${dec(P.earth, 1)} m`]
            );
            if (P.last > 0) rows[7][1] += ` · zaino ${dec(P.last, 1)} m`;
        }
        return head(
            'SALTO',
            rows,
            concept(
                'physics-04',
                `L'esploratore lascia il suolo a ${dec(x.speed, 1)} m/s e la gravità del pianeta gli toglie ${dec(a, 2)} m/s di velocità ogni secondo. Sale per v/a = ${dec(x.speed / a, 2)} s fino a h = v²/(2a) = ${dec(x.speed, 1)}²/(2 · ${dec(a, 2)}) = ${dec(h, 2)} m, poi ricade nello stesso tempo. Con la stessa spinta l'altezza va come 1/g: qui è ${compare}.` +
                    pack
            )
        );
    }
    if (x.kind === 'meteo') return weather(x, head, concept);
    // The sun of the landing site.
    const h = Math.max(0, x.height),
        share = Math.sin((h * Math.PI) / 180),
        rows = [
            ['Ora locale', clock(x.hour)],
            ['Durata del giorno', dec(x.hours, 1) + ' ore'],
            ['Altezza del sole', dec(x.height, 0) + '°'],
            ['Latitudine del sito', dec(Math.abs(x.lat), 0) + '° ' + (x.lat >= 0 ? 'nord' : 'sud')],
            ['Luce sul suolo', x.height > 0 ? dec(share * 100, 0) + ' % del sole allo zenit' : 'notte']
        ];
    return head(
        'SOLE E GIORNO',
        rows,
        concept(
            'biology-20',
            x.height > 0
                ? `Un raggio di luce che arriva con un'altezza di ${dec(x.height, 0)}° si distribuisce su una superficie di suolo più ampia: ogni metro quadrato riceve sin ${dec(x.height, 0)}° = ${dec(share, 2)} della luce che riceverebbe con il sole allo zenit. Il modello tiene il sole sull'equatore celeste, come agli equinozi: il giorno dura metà della rotazione a ogni latitudine.`
                : `Il sole è ${dec(-x.height, 0)}° sotto l'orizzonte: senza luce la fotosintesi si ferma e le piante consumano con la respirazione una parte degli zuccheri prodotti di giorno. Il modello tiene il sole sull'equatore celeste, come agli equinozi: la notte dura metà della rotazione a ogni latitudine.`
        )
    );
}

/** The weather of the zone (1.79.0, src/worlds/weather.js): what it does now, the air and the wind, and the physics
 * of its kind with the numbers of the planet. Speeds in metres a second. */
const WEATHER_NAMES = {
    sereno: 'Cielo sereno',
    nuvoloso: 'Cielo coperto',
    pioggia: 'Pioggia',
    neve: 'Neve',
    nebbia: 'Nebbia',
    polvere: 'Tempesta di polvere',
    cenere: 'Pioggia di cenere'
};

function weather(x, head, concept) {
    const word = x.strength < 0.4 ? 'debole' : x.strength < 0.75 ? 'moderata' : 'forte',
        now =
            x.weather === 'sereno'
                ? 'Cielo sereno'
                : x.weather === 'nuvoloso'
                  ? 'Cielo coperto'
                  : `${WEATHER_NAMES[x.weather]}, intensità ${word}`;
    const ms = v => dec(v, v < 1 ? 2 : 1) + ' m/s',
        sight =
            x.sight === Infinity
                ? 'oltre 2 km'
                : x.sight >= 1000
                  ? dec(x.sight / 1000, 1) + ' km'
                  : dec(x.sight, 0) + ' m';
    const rows = [
        ['Adesso', now],
        ['Vento', x.air.rho > 0 ? `${ms(x.wind)} da ${x.fromName}` : 'assente'],
        ['Visibilità', sight],
        [
            'Aria al suolo',
            x.air.rho > 0
                ? `${dec(x.air.rho, x.air.rho < 0.1 ? 3 : 2)} kg/m³ a ${dec(x.pressure, x.pressure < 0.1 ? 3 : 2)} bar`
                : 'nessuna, il cielo resta nero'
        ],
        [
            'Qui sono possibili',
            x.kinds
                .map(k =>
                    k === 'sereno'
                        ? 'sereno'
                        : k === 'nuvoloso'
                          ? 'nubi'
                          : k === 'polvere'
                            ? 'polvere'
                            : k === 'cenere'
                              ? 'cenere'
                              : k
                )
                .join(', ')
        ]
    ];
    if (x.air.rho > 0 && x.weather !== 'sereno')
        rows.push(['Prossimo cambiamento', `fra circa ${dec(Math.max(1, x.left / 60), 0)} min`]);
    const a = x.air,
        g = dec(a.g, 2),
        rho = dec(a.rho, a.rho < 0.1 ? 3 : 2);
    if (!(a.rho > 0))
        return head(
            'METEO',
            rows,
            concept(
                'physics-18',
                `Qui la pressione al suolo è zero: senza un gas che sostenga nubi, vento e gocce, il meteo non esiste. Il cielo resta nero anche di giorno, perché nessuna molecola diffonde la luce della stella, e la polvere sollevata dall'esploratore ricade senza attrito, con g = ${g} m/s².`
            )
        );
    if (x.weather === 'pioggia')
        return head(
            'METEO',
            rows,
            concept(
                'physics-07',
                `Una goccia di 2 mm accelera finché l'attrito dell'aria, ½ C ρ v² A con C = 0,5, pareggia il peso. Allora v = √(8 r ρ_acqua g / (3 C ρ)) = ${ms(x.rain.v)}, con ρ = ${rho} kg/m³ e g = ${g} m/s²; sulla Terra la stessa goccia cade a ${dec(x.earth.rain, 1)} m/s. Aria più densa la frena, gravità più forte la spinge.`
            )
        );
    if (x.weather === 'neve')
        return head(
            'METEO',
            rows,
            concept(
                'physics-07',
                `Un fiocco di 5 mm è leggero e largo: l'attrito dell'aria pareggia presto il suo peso, e cade a v = √(8 r ρ_fiocco g / (3 C ρ)) = ${ms(x.snow.v)}, con una densità del fiocco di 50 kg/m³ e C = 1,2. Sulla Terra cade a circa ${dec(x.earth.snow, 1)} m/s; con un'aria di ${rho} kg/m³ ${x.snow.v > x.earth.snow ? 'scende più in fretta' : 'scende più piano'}.`
            )
        );
    if (x.weather === 'nebbia')
        return head(
            'METEO',
            rows,
            concept(
                'physics-19',
                `A ${dec(a.T - 273.15, 0)} °C un metro cubo d'aria satura contiene al più ${dec(x.fog.density, x.fog.density < 1 ? 2 : 1)} g di vapore, dalla relazione di Clausius e Clapeyron; sulla Terra a 15 °C sono ${dec(x.earth.fog.density, 1)} g. Quando l'aria si raffredda, il vapore in eccesso condensa in goccioline sospese: è la nebbia, che si dirada quando il suolo si scalda.`
            )
        );
    if (x.weather === 'polvere')
        return head(
            'METEO',
            rows,
            concept(
                'physics-14',
                `Il vento solleva granelli di 0,1 mm quando la velocità d'attrito supera u* = 0,1 √((ρ_g − ρ) g d / ρ) = ${ms(x.dust.friction)}, cioè con un vento di circa ${dec(x.dust.wind, 0)} m/s a 2 m dal suolo; sulla Terra bastano circa ${dec(x.earth.dust.wind, 0)} m/s. In un'aria di ${rho} kg/m³ serve un vento forte: ora soffia a ${ms(x.wind)}.`
            )
        );
    if (x.weather === 'cenere')
        return head(
            'METEO',
            rows,
            concept(
                'physics-07',
                `Un granello di cenere di 50 μm cade piano: per corpi così piccoli l'attrito segue la legge di Stokes, F = 6π η r v, e la velocità di caduta v = 2(ρ_g − ρ) g r² / (9η) vale ${ms(x.ash.v)}, con la viscosità η = ${dec(a.mu * 1e5, 2)}·10⁻⁵ Pa·s. Dipende dalla viscosità dell'aria e quasi per niente dalla sua densità, e il vento porta la cenere lontano.`
            )
        );
    const push = 0.5 * a.rho * x.wind * x.wind * 0.7,
        share = (push / (100 * a.g)) * 100;
    return head(
        'METEO',
        rows,
        concept(
            'physics-18',
            `L'aria al suolo ha densità ρ = pM/(RT) = ${rho} kg/m³, con una massa molare di ${dec(a.M * 1000, 1)} g/mol e ${dec(a.T, 0)} K; sulla Terra ${dec(x.earth.air.rho, 2)} kg/m³. Il vento di ${ms(x.wind)} spinge l'esploratore con F = ½ ρ v² C A = ${dec(push, push < 10 ? 1 : 0)} N (C = 1, A = 0,7 m²), il ${dec(share, share < 1 ? 2 : 1)}% del suo peso di 100 kg.`
        )
    );
}
