/** What the panel says of a colony and of a village. */
import { TYPOLOGIES } from '../architecture/spec.js';
import { comma, ZONE_NAMES } from './rules.js';

/** Diary text of a colony, in parts: what it has and why it is built that way. */
export function colonyText(g, c) {
    const P = c.params,
        n = c.buildings.length,
        people = c.walkers.length,
        zones = Object.entries(c.zones)
            .filter(([z]) => z !== 'nucleo')
            .sort((a, b) => b[1] - a[1])
            .map(([z]) => ZONE_NAMES[z]);
    const list =
        zones.length > 1 ? zones.slice(0, -1).join(', ') + ' e ' + zones.at(-1) : zones[0] || ZONE_NAMES.abitativo;
    const parts = [
        `${c.name}, ${TYPOLOGIES[c.typology]}: ${n} edifici e ${people} abitanti. Dal nodo centrale partono ${c.spokes} strade a raggiera, unite da anelli; intorno al nodo sta il nucleo abitato e i settori ospitano ${list}.`
    ];
    if (c.typology === 'sigillato')
        parts.push(
            `L’atmosfera ha densità ${comma(g.atmosphere.density)}, troppo sottile per respirare: si vive in moduli pressurizzati e cupole geodetiche e si esce con la tuta. I moduli sono cilindri chiusi da calotte, perché a parità di spessore la parete di una sfera sotto pressione sopporta metà della tensione di quella di un cilindro dello stesso raggio.${c.counts.schermato ? ' Alcuni sono coperti di regolite, che scherma la radiazione.' : ''}`
        );
    else if (c.typology === 'simbiotico')
        parts.push(
            `Aria di densità ${comma(g.atmosphere.density)} e una biosfera ricca: gli edifici sono cresciuti da biomassa locale e i regolatori di albedo alternano superfici chiare e scure, come le margherite del modello Daisyworld di Watson e Lovelock, in cui la vegetazione stessa regola la temperatura del pianeta.`
        );
    else
        parts.push(
            `Aria di densità ${comma(g.atmosphere.density)}: si respira con un respiratore e i processori atmosferici filtrano e arricchiscono l’aria degli edifici, che poggiano su piloni o su gradoni.`
        );
    if (P.low)
        parts.push(
            `Gravità di ${comma(g.gravity)} g: torri e strutture alte restano più basse, perché il peso che la base deve reggere cresce con l’altezza e con la gravità${c.typology === 'adattato' ? '; i blocchi su piloni hanno al più due piani' : ''}.`
        );
    else if (P.tall)
        parts.push(
            `Gravità di ${comma(g.gravity)} g: torri e strutture alte salgono di più, perché a parità di altezza il peso da reggere è minore.`
        );
    if (P.cold)
        parts.push(
            'Freddo intenso: forme compatte e arrotondate. Il calore si disperde attraverso la superficie, e a parità di volume una forma compatta ne ha meno.'
        );
    else if (P.volcanic && c.typology === 'adattato')
        parts.push(
            'Blocchi su piloni più alti: i gas vulcanici più densi dell’aria, come l’anidride carbonica, ristagnano nelle zone basse.'
        );
    else if (P.hot && c.typology === 'sigillato')
        parts.push('Scafi chiari: riflettono la luce della stella e scaldano meno l’interno.');
    parts.push(
        P.power === 'vento'
            ? 'Turbine eoliche: la potenza del vento cresce con la densità dell’aria e con il cubo della sua velocità.'
            : P.power === 'geotermia'
              ? 'Centrale geotermica: il calore del sottosuolo, vicino alla superficie su un pianeta vulcanico, scalda un fluido che muove le turbine.'
              : `Pannelli solari: la luce della stella di tipo ${g.star.type} alimenta la colonia.`
    );
    return parts;
}

/** Diary text of a village, in parts: its people, the materials of the huts, food and water. */
export function villageText(g, v, species) {
    const plants = species.filter(s => s.kind === 'plant'),
        trees = plants.filter(s => s.form === 'albero' || s.form === 'canneto'),
        grazers = species.filter(s => s.role === 'erbivoro' && s.form !== 'volatore');
    const huts = (v.counts.capanna || 0) + (v.counts.casalunga || 0),
        B = v.body,
        thatch = plants.find(s => s.form === 'ciuffo' || s.form === 'felce') || plants[0],
        wood = trees[0] || plants[1] || plants[0];
    const parts = [
        `${v.name}: ${huts} abitazioni e ${v.walkers.length} abitanti del popolo ${v.people}, intorno al fuoco.`
    ];
    parts.push(
        `Camminano su due gambe appoggiando a terra solo le dita, come i cani e i gatti, con ${B.arms === 4 ? 'quattro braccia' : 'due braccia'}${B.tail ? ' e una coda che bilancia il corpo' : ''}. Con una gravità di ${comma(g.gravity)} g sono alti circa ${comma((B.height / 1.1) * 1.75, 1)} m, se un colono misura 1,75 m.`
    );
    parts.push(
        `I tetti sono di foglie di ${thatch.name}${wood && wood !== thatch ? `, i pali di ${wood.name}` : ''}: materiali del luogo, come nelle capanne della Terra.`
    );
    if (grazers.length)
        parts.push(`Allevano ${grazers[0].name} e conservano le scorte nei granai, sollevati da terra.`);
    if (v.water !== null)
        parts.push(`L’acqua è a circa ${Math.round(v.water / 5) * 5} unità: un sentiero la raggiunge dal fuoco.`);
    return parts;
}
