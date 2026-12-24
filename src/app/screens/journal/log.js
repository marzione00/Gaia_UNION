/** The text of the diary of the explorations. */
import { expeditionTotals } from '../../../navigation/expeditions.js';
import { INSTRUMENTS, onBoard } from '../../../navigation/instruments.js';
import { exploration, linkOpen } from '../../../navigation/passages.js';
import { areaOf, AREAS } from '../../../scene/systems.js';
import { BIOME } from '../../../worlds/biomes/catalogue.js';
import { biomesOf } from '../../../worlds/biomes.js';
import { diagnosis, OUTCOMES, VERDICTS } from '../../../worlds/biosignatures.js';
import { G0, JUMP } from '../../../worlds/explorer.js';
import { FIND_KINDS } from '../../../worlds/finds/list.js';
import { SHIP_NAME } from '../../../worlds/lander.js';
import { placeList } from '../../../worlds/places.js';
import { planetPhysics } from '../../../worlds/planet-physics.js';
import { SITE_KINDS } from '../../../worlds/sites/names.js';
import { planetEndemics, planetGenomes, planetSpecies } from '../../../worlds/surface.js';
import { SYNTHESIS_WORLDS } from '../../../worlds/synthesis.js';
import { WEATHER_KINDS } from '../../../worlds/weather.js';
import { RARE_KINDS } from '../../../worlds/wonders/kinds.js';
import { catalogue, expeditionLists, instrumentSections, passages } from '../../core/context.js';
import { store } from '../../core/state.js';
import { moduleById } from '../../core/units.js';
import { findsOf, raresOf, sitesOf } from '../../exploration/record.js';
import { expeditionLine, expeditionsOf } from '../orbit/expeditions.js';
import { landed } from '../orbit/physics.js';
import { outpostOf } from '../outpost.js';

/** Text of the exploration diary: totals, then the registered species and places, planet by planet. */
let exploreLogCache = ['', ''];

/** Map part of the exploration diary: systems visited and passages opened, with what opened them. */
function mapLog() {
    const e = exploration(passages, store.data),
        read = new Set(store.data.read),
        title = id => moduleById(id)?.title || id,
        rows = [];
    rows.push(
        `Sistemi visitati: ${e.visited} su ${e.systems}. Passaggi scoperti: ${e.opened} su ${e.passages}, ${e.lanes} corsie nello stesso braccio e ${e.jumps} porte di salto fra bracci diversi. Un passaggio si apre leggendo fino in fondo la sezione di un capitolo che rimanda a un’altra area, oppure arrivando ai collegamenti di un percorso guidato.`
    );
    for (const p of passages.filter(p => e.open.has(p.id))) {
        const via = [
            ...new Set(
                p.links
                    .filter(l => linkOpen(l, store.data, read))
                    .map(
                        l => (l.via === 'capitolo' ? 'dal capitolo «' : 'dal percorso guidato «') + title(l.from) + '»'
                    )
            )
        ].slice(0, 3);
        rows.push(
            `${p.kind === 'salto' ? 'Porta di salto' : 'Corsia'} fra «${AREAS[p.systems[0]].name}» e «${AREAS[p.systems[1]].name}», aperta ${via.length > 1 ? via.slice(0, -1).join(', ') + ' e ' + via.at(-1) : via[0]}.`
        );
    }
    return rows;
}

export function exploreLog() {
    const key =
        store.data.updatedAt +
        '|' +
        JSON.stringify(store.data.explore) +
        '|' +
        store.data.read.length +
        '|' +
        JSON.stringify(Object.values(store.data.courses || {}).map(r => r.stage + (r.completedAt ? 'c' : ''))) +
        '|' +
        (store.data.atlas?.visited || []).length;
    if (exploreLogCache[0] === key) return exploreLogCache[1];
    const genomes = planetGenomes(),
        species = planetSpecies(),
        endemics = planetEndemics(),
        places = genomes.map(placeList),
        rows = [],
        physics = planetPhysics();
    let s = 0,
        l = 0,
        planets = 0,
        measuredPlanets = 0,
        landings = 0,
        walked = 0,
        driven = 0;
    for (const rec of Object.values(store.data.explore)) {
        if (rec.v === 1 || rec.s.length) landings++;
        walked += rec.p?.w || 0;
        driven += rec.p?.d || 0;
    }
    for (const [key, rec] of Object.entries(store.data.explore)) {
        const i = Number(key),
            m = catalogue.modules[i],
            measured = (rec.m || []).map(id => INSTRUMENTS.find(x => x.id === id)?.name).filter(Boolean);
        if (
            !m ||
            !(
                rec.s.length +
                rec.l.length +
                measured.length +
                (rec.p ? 1 : 0) +
                (rec.b?.length || 0) +
                (rec.r?.length || 0) +
                (rec.n?.length || 0) +
                (rec.f?.length || 0) +
                (rec.e?.length || 0)
            )
        )
            continue;
        planets++;
        s += rec.s.length;
        l += rec.l.length;
        if (measured.length) measuredPlanets++;
        const sp = [...species[i], ...endemics[i]]
                .filter(x => rec.s.includes(x.id))
                .map(x => x.name + ' (' + x.label + ')'),
            pl = places[i].filter(x => rec.l.includes(x.id)).map(x => x.name);
        const d = rec.m?.includes('biofirme') ? diagnosis(physics[i], species[i].length, landed(i)) : null,
            lovelock = d
                ? 'Diagnosi di Lovelock: ' +
                  VERDICTS[d.verdict] +
                  (d.outcome === 'da-verificare' ? '' : ', ' + OUTCOMES[d.outcome]) +
                  '.'
                : '';
        // The explorer on the ground (1.68.0): distances in metres and the best jump against the Earth's 49 cm.
        const p = rec.p,
            trip = p
                ? `Esploratore: ${p.w} m a piedi, ${p.d} m in rover, ${p.n === 1 ? '1 salto' : p.n + ' salti'}${p.n ? ', il più alto di ' + p.j + ' cm (sulla Terra la stessa spinta dà ' + Math.round(((JUMP * JUMP) / (2 * G0)) * 100) + ' cm)' : ''}${p.z ? `; con lo zaino a reazione è salito fino a ${(p.z / 100).toFixed(1).replace('.', ',')} m` : ''}.`
                : '';
        // The biomes crossed (1.71.0), in the order of the planet's list, out of the five to eight it has.
        const own = biomesOf(genomes[i]),
            crossed = own.filter(id => rec.b?.includes(id)).map(id => BIOME[id].name),
            biomes = crossed.length
                ? `Biomi attraversati: ${crossed.join(', ')} (${crossed.length} su ${own.length}).`
                : '';
        // The sites registered (1.73.0), with their kind; the list of a planet other than the open one is made once.
        const sites = rec.r?.length
                ? sitesOf(i)
                      .filter(x => rec.r.includes(x.id))
                      .map(x => `${x.name} (${SITE_KINDS[x.kind].label})`)
                : [],
            seen = sites.length ? 'Siti: ' + sites.join(', ') + '.' : '';
        // The rare places registered (1.74.0), with their kind.
        const rares = rec.n?.length
                ? raresOf(i)
                      .filter(x => rec.n.includes(x.id))
                      .map(x => `${x.name} (${RARE_KINDS[x.kind].label})`)
                : [],
            wonders = rares.length ? 'Luoghi rari: ' + rares.join(', ') + '.' : '';
        // The minor places registered (1.78.0), with their kind.
        const finds = rec.f?.length
                ? findsOf(i)
                      .filter(x => rec.f.includes(x.id))
                      .map(x => `${x.name} (${FIND_KINDS[x.kind].label})`)
                : [],
            minor = finds.length ? 'Luoghi minori: ' + finds.join(', ') + '.' : '';
        // The weather met (1.79.0), in the order of the kinds.
        const seenSky = Object.keys(WEATHER_KINDS)
                .filter(k => rec.e?.includes(k))
                .map(k => WEATHER_KINDS[k].label),
            sky = seenSky.length ? 'Meteo osservato: ' + seenSky.join(', ') + '.' : '';
        // The landings of the ship (1.75.0).
        const flights = rec.t ? `Atterraggi della ${SHIP_NAME}: ${rec.t}.` : '';
        rows.push(
            [
                m.title.toUpperCase() + ' (' + areaOf(i).name + ').',
                sp.length ? 'Specie: ' + sp.join(', ') + '.' : '',
                pl.length ? 'Luoghi: ' + pl.join(', ') + '.' : '',
                seen,
                wonders,
                minor,
                sky,
                measured.length ? 'Misure: ' + measured.join(', ') + '.' : '',
                trip,
                flights,
                biomes,
                lovelock
            ]
                .filter(Boolean)
                .join(' ')
        );
    }
    const total = species.reduce((n, x) => n + x.length, 0) + endemics.reduce((n, x) => n + x.length, 0),
        totalPlaces = places.reduce((n, x) => n + x.length, 0);
    const head = `Pianeti visitati in superficie: ${landings} su ${genomes.length}. Pianeti con registrazioni: ${planets} su ${genomes.length}. Specie registrate: ${s} su ${total}. Luoghi registrati: ${l} su ${totalPlaces}. Pianeti misurati con gli strumenti della nave: ${measuredPlanets}; strumenti a bordo: ${onBoard(store.data, instrumentSections).size} su ${INSTRUMENTS.length}.${walked + driven ? ` Percorsi a terra: ${walked} m a piedi e ${driven} m in rover.` : ''}`;
    const t = expeditionTotals(store.data, expeditionLists),
        expeditionRows = catalogue.modules
            .filter(m => expeditionsOf(m.planetIndex).some(x => x.solved))
            .map(m => m.title.toUpperCase() + ': spedizioni ' + expeditionLine(m.id, false));
    const outposts = AREAS.filter((x, k) => outpostOf(k).built).length;
    const expeditionHead = `Mondi di sintesi visitati nel Nucleo di Gaia: ${(store.data.atlas.core || []).length} su ${SYNTHESIS_WORLDS.length}. Avamposti di ricerca costruiti: ${outposts} su ${AREAS.length}. Spedizioni completate: ${t.done} su ${t.available}, su ${t.planets} pianeti. Esercizi del libro e domande dei percorsi di matematica risolti: ${t.solved} su ${t.total}. Gli esercizi contano quando lo studente li segna come risolti nel libro, dopo il confronto con la soluzione.`;
    exploreLogCache = [
        key,
        [
            ...mapLog(),
            head,
            expeditionHead,
            ...expeditionRows,
            ...(rows.length
                ? rows
                : [
                      'Nessuna registrazione. Scendi su un pianeta, scegli «Esplora il pianeta» e registra specie e luoghi; in orbita, «Dati fisici» registra le misure degli strumenti a bordo.'
                  ])
        ].join('\n')
    ];
    return exploreLogCache[1];
}
