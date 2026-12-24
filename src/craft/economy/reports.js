/** What the panels say of a station and of a ship. */
import { THREAT, THREAT_TARGETS } from '../threats.js';
import { RESOURCES } from './recipes.js';

const fmt = v => Math.round(v).toLocaleString('it-IT');

/** Italian list: «a», «a e b», «a, b e c», with «ed» before a word starting with e. */
const list = items =>
    items.length < 2
        ? items.join('')
        : items.slice(0, -1).join(', ') + (/^e/i.test(items.at(-1)) ? ' ed ' : ' e ') + items.at(-1);

const departure = left => (left > 0 ? `partenza fra ${left} s` : 'in partenza');

/** Two short lines on what a station is doing now: its process and main product, or what stops it; then
 * what it asks for. */
export function stationReport(s) {
    const kind = s.entry.works || s.entry.type,
        made = Object.keys(s.make).filter(r => r !== 'equipaggi' || kind === 'porto' || kind === 'habitat'),
        name = r => RESOURCES[r].name,
        unit = r => RESOURCES[r].unit;
    const short = items =>
        items.length > 3 ? list([...items.slice(0, 2), `altre ${items.length - 2} merci`]) : list(items);
    let first;
    if (s.converted)
        first = `Conversione in corso: ${s.converted.drones} ${s.converted.drones > 1 ? 'droni' : 'drone'} a bordo`;
    else if (kind === 'deposito')
        first = `Conserva carburante: ${fmt(s.stock.carburante)} su ${fmt(s.cap.carburante)} t`;
    else if (kind === 'porto') first = `${fmt(s.stock.equipaggi)} persone in attesa di imbarco`;
    else if (kind === 'habitat') first = `${fmt(s.stock.equipaggi)} persone pronte a imbarcarsi`;
    else if (kind === 'magazzino')
        first = `Smista merci: ${fmt(Object.values(s.stock).reduce((a, b) => a + b, 0) - (s.stock.equipaggi || 0))} unità in deposito`;
    else if (kind === 'ripetitore')
        first = (s.stock.energia || 0) > 1 ? 'Ritrasmette i segnali del sistema' : 'Ferma: manca energia';
    else if (kind.startsWith('difesa-') && kind !== 'difesa-sorveglianza')
        first = s.missing.length ? `A metà forza, senza ${short(s.missing.map(name))}` : DEFENCE_READY[kind];
    else if (s.entry.type === 'porta') {
        const out = Object.keys(s.use).length,
            inn = Object.keys(s.imports || {}).length;
        first = `Importa ${inn} merci, ne esporta ${out}`;
    } else if (!made.length) first = 'Nessuna produzione';
    else if (s.inputs && s.missing.length)
        first = `Ferma: ${s.missing.length > 1 ? 'mancano' : 'manca'} ${short(s.missing.map(name))}`;
    else if (!s.producing) first = `Magazzino pieno di ${name(made[0])}`;
    else if (s.missing.length)
        first = `A metà: ${s.missing.length > 1 ? 'mancano' : 'manca'} ${short(s.missing.map(name))}`;
    else first = `${s.process}: ${fmt(s.stock[made[0]])} ${unit(made[0])} di ${name(made[0])}`;
    if (first.length > 60) first = `${s.process}: ${name(made[0])}`;
    const needs = Object.keys(s.want).filter(r => (s.stock[r] || 0) < s.want[r] * 0.6 && r !== 'equipaggi');
    const second = needs.length
        ? `Chiede ${short(needs.map(name))}`
        : Object.keys(s.want).length
          ? 'Scorte sufficienti'
          : 'Carica le navi in arrivo';
    const level = s.level > 1 ? `Livello ${s.level} · ` : '',
        kit = s.kit ? `Per crescere chiede ${list(Object.keys(s.kit).map(name))}` : null;
    const line = s.converted
        ? 'Lo Sciame trasforma la materia in calcolo'
        : s.flare
          ? 'Brillamento: produzione a metà'
          : s.damage
            ? `Danni: lavora al ${Math.round((1 - THREAT.slow * s.damage) * 100)} %, chiede ${s.repair.parti} parti`
            : kit || level + second;
    return [first, line.length > 60 ? level + `Chiede ${needs.length} merci` : line];
}

/** First line of a defensive station that has what it needs (1.47.0). */
const DEFENCE_READY = {
    'difesa-base': 'Rifornisce la flotta di difesa',
    'difesa-piattaforma': 'Torrette pronte',
    'difesa-fortezza': 'Torrette e difese pronte',
    'difesa-scudo': 'Scudo acceso davanti alla porta'
};

/** Two short lines on what a ship is doing now; `placeName(place)` names a station or a planet. */
export function shipReport(ship, time, placeName) {
    const left = Math.max(0, Math.ceil(ship.t1 - time)),
        c = ship.cargo,
        load = c ? `${fmt(c.amount)} ${RESOURCES[c.res].unit} di ${RESOURCES[c.res].name}` : '';
    if (ship.visitor) {
        if (ship.task === 'arrivo') return [`Viene da ${ship.origin}`, `Verso la porta, arrivo fra ${left} s`];
        if (ship.task === 'scarica')
            return [c ? `Scarica ${load}` : 'Scarica le merci importate', `Porta, ${departure(left)}`];
        return [c ? `Esporta ${load}` : 'Riparte senza carico', `Verso ${ship.origin}`];
    }
    if (ship.cls.idle === 'guard' && ship.task === 'intercetta') {
        const what = THREAT_TARGETS[ship.alertKind] || 'la minaccia';
        return ship.phase === 'travel'
            ? [`Intercettazione, arrivo fra ${left} s`, `Contro ${what}`]
            : ['In posizione di tiro', `Contro ${what}`];
    }
    if (ship.cls.idle === 'guard') {
        if (ship.phase === 'travel') return [`In pattuglia, arrivo fra ${left} s`, `Verso ${placeName(ship.to)}`];
        const where = placeName(ship.at);
        return [
            where.startsWith('Statio classis') ? 'Rifornimento alla base' : 'Di guardia',
            `${where}, ${departure(left)}`
        ];
    }
    if (ship.task === 'varo') return ['Appena varata', `${placeName(ship.at)}, ${departure(left)}`];
    if (ship.phase === 'travel') {
        const where = placeName(ship.to);
        if (c) return [`Trasporta ${load}`, `Verso ${where}, arrivo fra ${left} s`];
        if (ship.job) return [`Va a caricare ${RESOURCES[ship.job.res].name}`, `Verso ${where}, arrivo fra ${left} s`];
        if (ship.to.body !== undefined) return ['Missione di osservazione', `Verso ${where}, arrivo fra ${left} s`];
        return ['In trasferimento', `Verso ${where}, arrivo fra ${left} s`];
    }
    const where = placeName(ship.at);
    if (ship.task === 'carica') return [`Carica ${load}`, `${where}, ${departure(left)}`];
    if (ship.task === 'scarica') return [`Scarica ${load}`, `${where}, ${departure(left)}`];
    if (ship.task === 'osserva') return [`Osserva ${where}`, left > 0 ? `Ripartenza fra ${left} s` : 'In partenza'];
    return [`In sosta: ${where}`, left > 0 ? `Partenza fra ${left} s` : 'In partenza'];
}
