/** The name and the story of each kind of site. */
import { CATALOG } from '../../craft/catalog.js';
import { AREAS } from '../../scene/layout.js';
import { METRE } from '../explorer.js';
import { ARTICLE, feminine, it, km, NATIVE_SYL, ORE, the, TOPIC, word } from './names.js';

/** The ship of the star system of surface s that a wreck reproduces: one of the ships of its fleet up to
 * 100 m long, or else the smallest of the galaxy's fleet. */
function wreckShip(system, r, type = null) {
    const ships = CATALOG.filter(e => e.kind === 'nave' && ARTICLE[e.type] && (!type || e.type === type)),
        size = e => parseFloat(e.size.replace(/[^\d.]/g, '')) || 60;
    const own = ships.filter(e => e.system === system && size(e) <= 100);
    return own.length
        ? own[Math.floor(r() * own.length)]
        : type
          ? ships[Math.floor(r() * ships.length)]
          : ships.reduce((a, b) => (size(b) < size(a) ? b : a));
}

/** A cause of abandonment fitting planet g and its physics p. */
function causeOf(g, p, r) {
    const out = [];
    if (!p.magnetosphere && (g.star.type === 'M' || g.star.type === 'K'))
        out.push(
            `Un brillamento della stella, una nana ${p.star.spt}, ha investito il suolo con particelle che una magnetosfera avrebbe deviato, e il personale è stato richiamato alla colonia.`
        );
    if (p.pressure < 0.3)
        out.push(
            'Uno sciame di meteoroidi ha forato due moduli: l’aria rada li frena poco, e la riparazione costava più di un avamposto nuovo.'
        );
    if (g.family === 'desert' && p.pressure >= 0.05)
        out.push('Le tempeste di polvere hanno coperto per mesi i pannelli solari, fino a spegnere gli impianti.');
    if (g.family === 'volcanic')
        out.push('Una colata ha tagliato la strada verso la colonia e le scosse hanno incrinato le fondamenta.');
    if (g.family === 'arctic') out.push('L’avanzata del ghiaccio ha schiacciato i moduli più esposti.');
    if (g.family === 'oceanic')
        out.push('Una mareggiata ha allagato i piani bassi e la salsedine ha corroso gli impianti.');
    if (g.family === 'barren' || g.family === 'desert')
        out.push(
            'Il ghiaccio sotto il suolo, l’unica riserva d’acqua del sito, si è esaurito, e l’acqua doveva arrivare dalla colonia.'
        );
    if (g.family === 'terrestrial')
        out.push('Una frana ha coperto la strada e i moduli più bassi dopo una stagione di piogge intense.');
    return out[Math.floor(r() * out.length)] || 'Il finanziamento è passato a un sito più vicino alla colonia.';
}

/** The name and the story of each kind of site, from what is known of the place. */
export const STORIES = {
    avamposto: ({ Name, base, near, crew, endemic, b }) => ({
        name: 'Excubitorium ' + Name,
        story: [
            `Avamposto di ricerca della colonia ${base}, a ${km(near)} km dalla base, dove lavorano ${crew} ricercatori.`,
            `Studia ${TOPIC[b] || 'il suolo e il clima del sito'}${endemic ? `, e la specie endemica ${endemic.name}` : ''}.`,
            'I dati arrivano alla colonia per ponte radio, attraverso l’antenna dell’avamposto.'
        ]
    }),
    miniera: ({ Name, base, near, crew, g }) => ({
        name: 'Fodina ' + Name,
        story: [
            `Miniera della colonia ${base}: ${crew} persone estraggono ${ORE[g.family]}.`,
            `Con una gravità di ${it(g.gravity, 2)} g, 10 t di minerale pesano quanto ${it(10 * g.gravity, 1)} t sulla Terra: la massa è la stessa, il peso cambia con la gravità.`,
            `Un rover porta il carico alla colonia, a ${km(near)} km.`
        ]
    }),
    stazione: ({ Name, p }) => ({
        name: 'Statio tempestatum ' + Name,
        story: [
            'Stazione meteorologica automatica, visitata dai tecnici della colonia una volta al mese.',
            `Registra una temperatura media al suolo di ${it(p.ts - 273.15, 0)} °C e una pressione di ${it(p.pressure, p.pressure < 0.1 ? 3 : 2)} bar.`,
            p.greenhouse > 1
                ? `L’effetto serra dell’atmosfera alza la temperatura di ${it(p.greenhouse, 0)} °C rispetto a quella di equilibrio radiativo, ${it(p.teq - 273.15, 0)} °C.`
                : `L’atmosfera è così rada che la temperatura al suolo resta vicina a quella di equilibrio radiativo, ${it(p.teq - 273.15, 0)} °C.`
        ]
    }),
    serre: ({ Name, base, crew, p }) => ({
        name: 'Domus vitreae ' + Name,
        story: [
            `Serre della colonia ${base}, dove ${crew} coltivatori producono cibo.`,
            `La stella, di tipo ${p.star.spt}, dà a questa distanza un flusso di energia pari a ${it(p.flux, 2)} volte quello che la Terra riceve dal Sole${p.flux < 0.6 ? ', e lampade alla luce rossa e blu integrano quella che manca' : ''}.`,
            `Un anno del pianeta dura ${Math.round(p.period)} giorni terrestri: le serre seguono stagioni proprie.`
        ]
    }),
    campo: ({ r, village, plants, o }) => {
        const people = village.people,
            food = plants[Math.floor(r() * Math.max(1, plants.length))];
        return {
            name: `Castrum ${word(r, NATIVE_SYL, 2)}`,
            story: [
                `Campo stagionale del popolo ${people}, a ${km(Math.hypot(o.x - village.position[0], o.z - village.position[2]))} km dal loro villaggio.`,
                food
                    ? `Alcune famiglie vi restano durante la raccolta di ${food.name}, poi tornano al villaggio.`
                    : 'Alcune famiglie vi restano durante la stagione della caccia, poi tornano al villaggio.',
                'Il fuoco resta acceso giorno e notte, e il fumo segnala il campo da lontano.'
            ]
        };
    },
    abbandonato: ({ Name, years, p, g, r, biome }) => ({
        name: 'Excubitorium ' + Name,
        story: [
            `Avamposto di ricerca abbandonato ${years} anni fa.`,
            causeOf(g, p, r),
            `Gli strumenti sono ancora al loro posto, coperti dalla polvere del ${biome ? biome.name.toLowerCase() : 'suolo'}.`
        ]
    }),
    'miniera-abbandonata': ({ Name, years, p, g }) => ({
        name: 'Fodina ' + Name,
        story: [
            `Miniera abbandonata ${years} anni fa, quando il filone di ${ORE[g.family]} si è esaurito.`,
            `Portare il minerale in orbita richiedeva di raggiungere la velocità di fuga del pianeta, ${it(p.escape, 1)} km/s, e il costo superava ormai il valore del carico.`,
            'Restano i serbatoi, i container e le macchine ferme.'
        ]
    }),
    relitto: ({ Name, years, p, r, system }) => {
        const ship = wreckShip(system, r);
        const f = feminine(ship.type);
        return {
            ship: ship.id,
            name: 'Naufragium ' + Name,
            story: [
                `Relitto di ${ARTICLE[ship.type]} della stessa classe ${f ? 'della' : 'del'} ${ship.name}, che serve il sistema «${AREAS[system]?.name || 'della colonia'}».`,
                `È ${f ? 'precipitata' : 'precipitato'} ${years} anni fa durante la discesa verso la colonia, per un guasto ai motori di frenata.`,
                p.pressure < 0.1
                    ? `Con ${it(p.pressure, 3)} bar l’aria frena pochissimo: la discesa dipendeva tutta dai motori, e allo schianto lo scafo si è spezzato in due.`
                    : `Con ${it(p.pressure, 2)} bar l’aria ha frenato la discesa, e lo scafo è arrivato al suolo spezzato in due ma riconoscibile.`,
                `Recuperarlo richiederebbe di riportarlo oltre la velocità di fuga del pianeta, ${it(p.escape, 1)} km/s.`
            ]
        };
    },
    rovine: ({ r, village }) => {
        const people = village.people;
        return {
            name: 'Ruinae ' + word(r, NATIVE_SYL, 3),
            story: [
                `Rovine di un villaggio degli antenati del popolo ${people}, più antico di ${100 + Math.floor(r() * 900)} anni secondo i loro racconti.`,
                'Le pietre del cerchio centrale segnano i punti dell’orizzonte in cui sorge e tramonta la stella nei giorni più lunghi e più brevi dell’anno.',
                `${the(people)} raccontano che il villaggio fu lasciato quando la sorgente vicina si seccò.`
            ]
        };
    },
    'serre-abbandonate': ({ Name, years, p }) => ({
        name: 'Domus vitreae ' + Name,
        story: [
            `Serre abbandonate ${years} anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di fila.`,
            `Il flusso della stella, ${it(p.flux, 2)} volte quello che la Terra riceve dal Sole, ${p.flux < 0.6 ? 'obbligava a illuminare le colture con lampade, e l’energia costava più del raccolto' : 'bastava alle colture, ma l’acqua per irrigarle arrivava dalla colonia'}.`,
            'Fra i telai rotti crescono ancora alcune delle piante coltivate, tornate selvatiche.'
        ]
    }),
    sonda: ({ Name, base, years, p, r, system }) => {
        const ship = wreckShip(system, r, 'sonda');
        const air = p.pressure >= 0.001;
        return {
            ship: ship.id,
            name: 'Bolis ' + Name,
            story: [
                `Sonda automatica della stessa classe della ${ship.name}, lanciata dalla colonia ${base} per studiare ${air ? 'l’atmosfera' : 'il suolo e il vento stellare'}.`,
                `Ha perso il contatto ${years} anni fa ed è scesa ${p.pressure >= 0.1 ? 'con il paracadute' : air ? 'con i soli retrorazzi, perché l’aria era troppo rada per un paracadute' : 'con i soli retrorazzi, perché il pianeta non ha un’atmosfera che la frenasse'}.`,
                air
                    ? `Durante la discesa ha misurato pressione e temperatura fino al suolo, dove ha registrato ${it(p.pressure, p.pressure < 0.1 ? 3 : 2)} bar e ${it(p.ts - 273.15, 0)} °C.`
                    : `Al suolo ha misurato ${it(p.ts - 273.15, 0)} °C di temperatura media e il flusso della stella, ${it(p.flux, 2)} volte quello che la Terra riceve dal Sole.`
            ]
        };
    },
    osservatorio: ({ Name, base, p }) => ({
        name: 'Observatorium ' + Name,
        story: [
            `Osservatorio della prima spedizione, lasciato quando la colonia ${base} ha costruito il proprio.`,
            `Da qui si misurarono l’anno del pianeta, ${Math.round(p.period)} giorni terrestri, e la distanza dalla stella, ${it(p.a, 2)} UA, che la terza legge di Keplero lega fra loro.`,
            'La cupola è crollata; il telescopio è alla colonia.'
        ]
    }),
    faro: ({ Name, base, near, years }) => ({
        name: 'Pharus ' + Name,
        story: [
            `Faro radio che guidava le navi della prima spedizione verso il sito della colonia ${base}.`,
            `È crollato ${years} anni fa, quando la colonia ha acceso il proprio faro e nessuno lo ha più riparato.`,
            `Le onde radio viaggiano alla velocità della luce: dal faro alla base, a ${km(near)} km, impiegano ${it(near / METRE / 299.792458, 1)} µs.`
        ]
    }),
    spedizione: ({ base, crew, years }) => ({
        name: 'Castrum primae expeditionis',
        story: [
            `Campo della prima spedizione, arrivata ${years + 10} anni fa per preparare la fondazione della colonia ${base}.`,
            `${crew} persone vissero qui alcuni mesi per scegliere il sito della colonia: misurarono il suolo, l’acqua e la radiazione.`,
            'Dei moduli restano gli scafi, piegati e coperti di polvere.'
        ]
    })
};
