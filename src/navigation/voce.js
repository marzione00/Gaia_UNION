/** The voice of the ship (1.95.0): short lines of the computer on board, written from what the app knows and never
 * invented, which appear as messages marked BORDO. It speaks on arriving in an area and in the orbit of a planet,
 * after a module read to the end and, while exploring, when a place or a species to register is near and nothing
 * new has been registered for two minutes. It is on by default and can be silenced in the settings. */
const n = (k, one, many) => (k === 1 ? one : many);

/** On entering an area of the map: its planets and how many have modules still to read. */
export function voiceSystem({ area, planets, withModules = 0, left = 0 }) {
    const tail = !withModules
        ? 'Le unità dei suoi pianeti si aprono dalla scheda di ciascuno.'
        : !left
          ? 'I moduli dei suoi pianeti sono tutti letti.'
          : `${left} ${n(left, 'pianeta ha', 'pianeti hanno')} moduli ancora da leggere.`;
    return `Area ${area}, ${planets} ${n(planets, 'pianeta', 'pianeti')}. ${tail}`;
}
/** In the orbit of a planet: the modules waiting on its surface, and the invitation to land the first time. */
export function voiceOrbit({ index, title, total = 0, left = 0, explored = false }) {
    const mods = !total
        ? ''
        : left
          ? ` In superficie ${left} ${n(left, 'modulo', 'moduli')} da leggere, segnati da colonne di luce.`
          : ' I moduli della superficie sono tutti letti.';
    return `Pianeta ${index + 1}, ${title}.${mods}${explored ? '' : ' Zona di atterraggio ancora da esplorare.'}`;
}
/** While exploring: the nearest place or species still to register, with its distance and direction. */
export function voiceHint({ name, metres, where, species = false }) {
    const m = Math.max(10, Math.round(metres / 10) * 10);
    return species
        ? `A ${m} metri, ${where}, vive ${name}, una specie ancora da registrare: lo scanner la scrive nel diario.`
        : `A ${m} metri, ${where}, c’è ${name}, ancora da registrare: lo scanner lo scrive nel diario.`;
}
/** After a module read to the end: the next stage of its thematic path, or the next module of the planet. */
export function voiceModule({ done, path = null, next = null, left = 0 }) {
    if (path && next) return `Modulo «${done}» letto. Il percorso «${path}» prosegue con «${next}».`;
    if (left && next)
        return `Modulo «${done}» letto. Sul pianeta ${left === 1 ? 'resta un modulo' : `restano ${left} moduli`}; il prossimo è «${next}».`;
    return `Modulo «${done}» letto. Hai letto tutti i moduli di questo pianeta.`;
}
