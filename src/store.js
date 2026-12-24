/** The diary of the student in the browser: what it holds, how it is checked, how it is saved. */
import { cleanAtlas } from './navigation/atlas-model.js';
import { cleanCourseRecords } from './education/course-engine.js';
import { cleanMissionRecords } from './education/mission-engine.js';
import { INSTRUMENTS } from './navigation/instruments.js';
import { UNIT_COUNT } from './scene/systems.js';
import { cleanSolved } from './navigation/expeditions.js';
import { vuota as padronanzaVuota, pulisci as pulisciPadronanza } from './quiz/padronanza.js';
import { BIOME } from './worlds/biomes/catalogue.js';
/** Kinds of weather of the zone (1.79.0), as in src/worlds/weather.js. */
const WEATHER = ['sereno', 'nuvoloso', 'pioggia', 'neve', 'nebbia', 'polvere', 'cenere'];
export const STORE_KEY = 'gaia.beyond-knowledge.v1';
export function fresh() {
    return {
        schema: 1,
        notes: {},
        read: [],
        quiz: {},
        missions: {},
        courses: {},
        atlas: cleanAtlas(),
        bookmarks: [],
        scenarios: [],
        explore: {},
        solved: [],
        moduli: { recenti: [], rivedere: [] },
        simulazione: null,
        simulazioni: [],
        padronanza: padronanzaVuota(),
        ultimo: null,
        attracchi: [],
        porti: [],
        preferences: { quality: 1000000, graphics: 'high', motion: true, explorer: true },
        updatedAt: null
    };
}
/** Exploration diary: per planet index, the registered species (s0, s1…), places (l0, l1…), the
 * instruments whose measurements are in the log (m), the biomes crossed (b), the sites (r) and the rare places (n)
 * registered, those the scanner has detected (k), and the landings of the ship (t). Planet indices run up to
 * UNIT_COUNT - 1. */
export function cleanExplore(value) {
    const out = {};
    if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
    const known = new Set(INSTRUMENTS.map(i => i.id));
    for (const [k, v] of Object.entries(value)) {
        if (!/^\d{1,3}$/.test(k) || Number(k) >= UNIT_COUNT || !v || typeof v !== 'object') continue;
        const ids = (list, test, most = 20) =>
            Array.isArray(list) ? [...new Set(list.filter(x => typeof x === 'string' && test(x)))].slice(0, most) : [];
        // Up to 24 species per planet since 1.63.0, numbered from s0 to s23.
        const rec = { s: ids(v.s, x => /^s\d{1,2}$/.test(x), 32), l: ids(v.l, x => /^l\d$/.test(x)) },
            m = ids(v.m, x => known.has(x));
        if (m.length) rec.m = m;
        if (typeof v.at === 'string' && v.at.length < 40) rec.at = v.at;
        // v: the explorer has landed on the planet, which shows the presence of life on its card.
        if (v.v === 1) rec.v = 1;
        // p (1.68.0): metres walked and driven by the explorer, best jump in centimetres and number of jumps; z
        // (1.76.0): the highest climb with the jetpack, in centimetres.
        const whole = (x, top) => Number.isInteger(x) && x >= 0 && x <= top;
        if (
            v.p &&
            typeof v.p === 'object' &&
            whole(v.p.w, 1e7) &&
            whole(v.p.d, 1e7) &&
            whole(v.p.j, 1e4) &&
            whole(v.p.n, 1e6) &&
            v.p.w + v.p.d + v.p.n > 0
        ) {
            rec.p = { w: v.p.w, d: v.p.d, j: v.p.j, n: v.p.n };
            if (whole(v.p.z, 1e5) && v.p.z > 0) rec.p.z = v.p.z;
        }
        // b (1.71.0): the biomes crossed by the explorer, at most the eight of a planet; r (1.73.0): the sites
        // registered, r0 to r18.
        const b = ids(v.b, x => Object.hasOwn(BIOME, x), 8);
        if (b.length) rec.b = b;
        const r = ids(v.r, x => /^r(1[0-8]|\d)$/.test(x), 19);
        if (r.length) rec.r = r;
        // n (1.74.0): the rare places registered, n0 to n8; f (1.78.0): the minor places registered, f0 to f39; k:
        // the sites, rare places and minor places detected by the impulse of the scanner, which the compass shows.
        const n = ids(v.n, x => /^n[0-8]$/.test(x), 9);
        if (n.length) rec.n = n;
        const f = ids(v.f, x => /^f([1-3]?\d)$/.test(x), 40);
        if (f.length) rec.f = f;
        const found = ids(v.k, x => /^(r(1[0-8]|\d)|n[0-8]|f([1-3]?\d))$/.test(x), 68);
        if (found.length) rec.k = found;
        // e (1.79.0): the kinds of weather met on the planet (src/worlds/weather.js, WEATHER_KINDS).
        const e = ids(v.e, x => WEATHER.includes(x), 7);
        if (e.length) rec.e = e;
        // t (1.75.0): the landings of the ship of the explorer on the planet.
        if (whole(v.t, 1e6) && v.t > 0) rec.t = v.t;
        // z (1.96.0): the sites, rare places and minor places registered and detected in the wild regions of the
        // planet (src/worlds/globe.js), by region, with the same names as those of the zone of the base.
        if (v.z && typeof v.z === 'object' && !Array.isArray(v.z)) {
            const z = {};
            for (const [id, q] of Object.entries(v.z).slice(0, 160)) {
                if (
                    !/^z\d{1,3}$/.test(id) ||
                    Number(id.slice(1)) >= 150 ||
                    !q ||
                    typeof q !== 'object' ||
                    Array.isArray(q)
                )
                    continue;
                const o = {},
                    r = ids(q.r, x => /^r(1[0-8]|\d)$/.test(x), 19),
                    n = ids(q.n, x => /^n[0-8]$/.test(x), 9),
                    f = ids(q.f, x => /^f([1-3]?\d)$/.test(x), 40),
                    kk = ids(q.k, x => /^(r(1[0-8]|\d)|n[0-8]|f([1-3]?\d))$/.test(x), 68);
                if (r.length) o.r = r;
                if (n.length) o.n = n;
                if (f.length) o.f = f;
                if (kk.length) o.k = kk;
                if (Object.keys(o).length) z[id] = o;
            }
            if (Object.keys(z).length) rec.z = z;
        }
        // o and u (1.97.0, src/worlds/regioni.js): the wild regions flown over by the ship and the regions, the base
        // included, where it landed.
        const region = x => x === 'base' || (/^z\d{1,3}$/.test(x) && Number(x.slice(1)) < 150);
        const o = ids(v.o, x => x !== 'base' && region(x), 150);
        if (o.length) rec.o = o;
        const u = ids(v.u, region, 151);
        if (u.length) rec.u = u;
        if (
            rec.s.length ||
            rec.l.length ||
            m.length ||
            rec.v ||
            rec.p ||
            rec.b ||
            rec.r ||
            rec.n ||
            rec.f ||
            rec.k ||
            rec.e ||
            rec.t ||
            rec.z ||
            rec.o ||
            rec.u
        )
            out[k] = rec;
    }
    return out;
}
/** The simulation left open in the console (2.1.0): scope, seed, length and the answers given, from which the same
 * questions are drawn again. The questions themselves are never kept, so the diary stays small. */
/** 2.3.0: an ambito is a name or a list of unit codes joined by commas, so it may be longer than a word. */
export const cleanScope = x =>
    typeof x === 'string' && x.length <= 1600 && /^[A-Za-z0-9àèéìòù][A-Za-z0-9àèéìòù,-]*$/.test(x) ? x : null;
export function cleanRun(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    const word = x => (typeof x === 'string' && x.length < 80 ? x : null); // il nome di un modello più il seme: fino a 45 caratteri
    const whole = (x, most) => (Number.isFinite(x) && x >= 0 && x <= most ? Math.floor(x) : null);
    const scope = cleanScope(v.scope),
        seed = whole(v.seed, 1e9),
        length = whole(v.length, 400);
    if (!scope || seed === null || !length) return null;
    const answers = {};
    if (v.answers && typeof v.answers === 'object' && !Array.isArray(v.answers))
        for (const [k, a] of Object.entries(v.answers).slice(0, 400))
            if (
                word(k) &&
                ['A', 'B', 'C', 'D', 'E'].includes(a) &&
                !['__proto__', 'constructor', 'prototype'].includes(k)
            )
                answers[k] = a;
    const modelli = Array.isArray(v.modelli)
        ? v.modelli.filter(x => typeof x === 'string' && /^[a-z][\w-]{3,40}$/.test(x)).slice(0, 60)
        : [];
    const unita = Array.isArray(v.unita)
        ? v.unita.filter(x => typeof x === 'string' && /^[a-z]+-[\w-]{1,12}$/.test(x)).slice(0, 60)
        : [];
    return {
        scope,
        seed,
        avanzati: v.avanzati === true,
        ...(modelli.length && unita.length ? { modelli, unita } : {}),
        length,
        index: whole(v.index, 400) ?? 0,
        answers,
        startedAt: whole(v.startedAt, 1e15) ?? 0,
        indicativo: whole(v.indicativo, 1e6) ?? 0
    };
}
/** One result in the short history of the console (2.1.0). */
export function cleanResult(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    const scope = cleanScope(v.scope);
    const num = (x, most) => (Number.isFinite(x) && x >= 0 && x <= most ? Math.round(x * 10) / 10 : null);
    const centesimi = num(v.centesimi, 100),
        total = num(v.total, 400);
    if (!scope || centesimi === null || !total) return null;
    const out = {
        scope,
        centesimi,
        total,
        correct: num(v.correct, 400) ?? 0,
        wrong: num(v.wrong, 400) ?? 0,
        unanswered: num(v.unanswered, 400) ?? 0,
        seed: num(v.seed, 1e9) ?? 0
    };
    if (typeof v.at === 'string' && v.at.length < 40) out.at = v.at;
    return out;
}
export function cleanState(value) {
    if (!value || typeof value !== 'object' || value.schema !== 1)
        throw new TypeError('Formato del diario non riconosciuto');
    const o = fresh();
    if (value.notes && typeof value.notes === 'object' && !Array.isArray(value.notes))
        for (const [k, v] of Object.entries(value.notes).slice(0, 300))
            if (typeof v === 'string' && k.length < 120 && !['__proto__', 'constructor', 'prototype'].includes(k))
                o.notes[k] = v.slice(0, 30000);
    // Since 1.82.0 the sections read of the teaching modules of the planets too, «modulo:unit/mNN#section».
    o.read = Array.isArray(value.read)
        ? [...new Set(value.read.filter(x => typeof x === 'string' && x.length < 120))].slice(0, 20000)
        : [];
    o.bookmarks = Array.isArray(value.bookmarks)
        ? value.bookmarks.filter(x => typeof x === 'string').slice(0, 200)
        : [];
    if (value.quiz && typeof value.quiz === 'object')
        for (const [k, v] of Object.entries(value.quiz))
            if (/^08\.\d{2}$/.test(k) && ['A', 'B', 'C', 'D'].includes(v?.answer))
                o.quiz[k] = { answer: v.answer, checked: Boolean(v.checked) };
    o.simulazione = cleanRun(value.simulazione);
    o.simulazioni = Array.isArray(value.simulazioni)
        ? value.simulazioni.map(cleanResult).filter(Boolean).slice(-60)
        : [];
    o.padronanza = pulisciPadronanza(value.padronanza);
    o.scenarios = Array.isArray(value.scenarios)
        ? value.scenarios.filter(x => x && typeof x === 'object' && typeof x.label === 'string').slice(-30)
        : [];
    // Migrate old point budgets without reducing the galaxy's million stars.
    o.preferences.quality = 1000000;
    o.preferences.graphics = ['high', 'balanced', 'low'].includes(value.preferences?.graphics)
        ? value.preferences.graphics
        : value.preferences?.quality === 60000
          ? 'low'
          : value.preferences?.quality === 250000
            ? 'balanced'
            : 'high';
    // graphicsSet (1.77.0): the reader chose the graphics, which then stop adapting to the device.
    o.preferences.graphicsSet = value.preferences?.graphicsSet === true;
    o.preferences.motion = value.preferences?.motion !== false;
    o.preferences.explorer = value.preferences?.explorer !== false;
    // Gli argomenti avanzati nelle simulazioni (2.1.0): esclusi finché lo studente non li include.
    o.preferences.avanzati = value.preferences?.avanzati === true;
    // The voice of the ship is on unless silenced, the sounds are off unless switched on (1.95.0).
    if (value.preferences?.voice === false) o.preferences.voice = false;
    if (value.preferences?.sound === true) o.preferences.sound = true;
    // The first visit (1.93.0, src/navigation/visita.js): the profile chosen and whether the visit was seen.
    if (['studente', 'docente', 'curioso'].includes(value.preferences?.profile))
        o.preferences.profile = value.preferences.profile;
    // The reading level of the frontier lessons (3.2.0, src/frontiera/lezione.js).
    if (['base', 'applica', 'approfondisci'].includes(value.preferences?.lettura))
        o.preferences.lettura = value.preferences.lettura;
    // The last galaxy of the frontier visited (3.4.0): the frontier opens again there.
    if (['matematica', 'informatica', 'dati', 'quantum', 'cybersecurity'].includes(value.preferences?.galassia))
        o.preferences.galassia = value.preferences.galassia;
    if (value.preferences?.tourDone === true) o.preferences.tourDone = true;
    // The ship chosen in the hangar (1.99.0, src/craft/hangar.js); the Rondine when none.
    if (['rondone', 'albatro'].includes(value.preferences?.ship)) o.preferences.ship = value.preferences.ship;
    // The parts of the guide of the keys that already opened by themselves on a first visit (1.104.0).
    const seen = Array.isArray(value.preferences?.keysSeen)
        ? [...new Set(value.preferences.keysSeen.filter(k => typeof k === 'string' && /^[a-z]{3,14}$/.test(k)))].slice(
              0,
              20
          )
        : [];
    if (seen.length) o.preferences.keysSeen = seen;
    o.missions = cleanMissionRecords(value.missions);
    o.courses = cleanCourseRecords(value.courses);
    o.atlas = cleanAtlas(value.atlas);
    o.explore = cleanExplore(value.explore);
    // Exercises of the book marked as solved, «unit#exercise» (src/navigation/expeditions.js).
    o.solved = cleanSolved(value.solved);
    // The library of the modules (1.91.0): the modules opened last and the exercises marked «da rivedere».
    o.moduli = cleanModuleLog(value.moduli);
    // The last activity (1.92.0), for the button «Riprendi».
    o.ultimo = cleanLast(value.ultimo);
    // The stations where the cruiser has docked (1.101.0), by the id of their model in the catalogue, «s00-0».
    o.attracchi = Array.isArray(value.attracchi)
        ? [...new Set(value.attracchi.filter(x => typeof x === 'string' && /^s\d{2}-\d{1,3}$/.test(x)))].slice(0, 1000)
        : [];
    // The polar ports where it has docked (1.102.0), by the index of their planet.
    o.porti = Array.isArray(value.porti)
        ? [...new Set(value.porti.filter(x => Number.isInteger(x) && x >= 0 && x < UNIT_COUNT))]
        : [];
    return o;
}
/** Records of the library of the modules (1.91.0, src/moduli/biblioteca.js): the keys «unit/mNN» of the modules
 * opened most recently, newest first, and the exercises marked «da rivedere», as { k: «unit/mNN#esercizio-N», t:
 * title of the exercise }. */
export function cleanModuleLog(value) {
    const ok = k => typeof k === 'string' && /^[a-z]+-[\w-]{1,12}\/m\d{2}$/.test(k);
    const recenti = Array.isArray(value?.recenti) ? [...new Set(value.recenti.filter(ok))].slice(0, 12) : [],
        seen = new Set();
    const rivedere = (Array.isArray(value?.rivedere) ? value.rivedere : [])
        .filter(
            x =>
                x &&
                typeof x.k === 'string' &&
                /^[a-z]+-[\w-]{1,12}\/m\d{2}#[\w-]{1,40}$/.test(x.k) &&
                !seen.has(x.k) &&
                seen.add(x.k)
        )
        .map(x => ({ k: x.k, t: typeof x.t === 'string' ? x.t.slice(0, 160) : '' }))
        .slice(0, 300);
    return { recenti, rivedere };
}
/** The last activity of the reader (1.92.0), for the button «Riprendi»: a module «unit/mNN», a chapter of the
 * book or a unit (by unit), a laboratory (by name) or the exploration of a planet (by index), with its title, the
 * section on screen when there is one and the time. */
export const LAST_KINDS = Object.freeze({
    modulo: /^[a-z]+-[\w-]{1,12}\/m\d{2}$/,
    capitolo: /^[a-z]+-[\w-]{1,12}$/,
    unita: /^[a-z]+-[\w-]{1,12}$/,
    laboratorio: /^[a-z]{3,16}$/,
    pianeta: /^\d{1,3}$/,
    frontiera: /^[a-z][a-z0-9-]{1,80}-[1-4]$/
});
export function cleanLast(v) {
    if (
        !v ||
        typeof v !== 'object' ||
        !Object.hasOwn(LAST_KINDS, v.k) ||
        typeof v.id !== 'string' ||
        !LAST_KINDS[v.k].test(v.id) ||
        typeof v.t !== 'string' ||
        !v.t.trim()
    )
        return null;
    if (v.k === 'pianeta' && Number(v.id) >= UNIT_COUNT) return null;
    const o = { k: v.k, id: v.id, t: v.t.slice(0, 160) };
    if (typeof v.s === 'string' && /^[\w-]{1,60}$/.test(v.s)) o.s = v.s;
    if (typeof v.at === 'string' && v.at.length < 40) o.at = v.at;
    return o;
}
export function openStore(storage) {
    let data = fresh(),
        persistent = true,
        message = '';
    try {
        storage = storage || globalThis.localStorage;
        const old = storage.getItem(STORE_KEY);
        if (old) data = cleanState(JSON.parse(old));
        storage.setItem(STORE_KEY, JSON.stringify(data));
    } catch (e) {
        persistent = false;
        message = 'Salvataggio persistente non disponibile: esporta il diario.';
    }
    // 2.7.0: il sito 3D e la versione leggera scrivono lo stesso diario. Una pagina lasciata aperta rilegge quello che
    // l'altra ha salvato, da un'altra scheda oppure tornando indietro, invece di riscriverci sopra la copia vecchia.
    const rileggi = testo => {
        try {
            if (testo) data = cleanState(JSON.parse(testo));
        } catch {
            /* resta la copia in memoria */
        }
    };
    globalThis.addEventListener?.('storage', e => {
        if (e.key === STORE_KEY) rileggi(e.newValue);
    });
    globalThis.addEventListener?.('pageshow', e => {
        if (e.persisted)
            try {
                rileggi(storage.getItem(STORE_KEY));
            } catch {
                /* memoria negata */
            }
    });
    return {
        get data() {
            return data;
        },
        get persistent() {
            return persistent;
        },
        get message() {
            return message;
        },
        save() {
            data.updatedAt = new Date().toISOString();
            try {
                storage.setItem(STORE_KEY, JSON.stringify(data));
                persistent = true;
                return true;
            } catch {
                persistent = false;
                message = 'Memoria non disponibile: esporta il diario.';
                return false;
            }
        },
        import(value) {
            data = cleanState(value);
            this.save();
            return data;
        },
        export() {
            return JSON.stringify(data, null, 2);
        }
    };
}
export function grade(questions, answers) {
    let correct = 0,
        wrong = 0,
        unanswered = 0;
    for (const q of questions) {
        const v = answers[q.id]?.answer;
        if (!v) unanswered++;
        else if (v === q.correctOptionId) correct++;
        else wrong++;
    }
    return { correct, wrong, unanswered, total: questions.length };
}
