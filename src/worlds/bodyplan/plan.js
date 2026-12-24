/** From a species to the plan of its body. */
import { round, shade } from './parts.js';

/** The plan of a species of form `form`: `r` is its random source, `card` the identity card of the planet. */
export function bodyPlan(form, r, card) {
    const g = card.gravity,
        tall = Math.pow(1 / g, 0.25),
        u = () => round(r()),
        pick = list => list[Math.floor(r() * list.length)];
    const dark = shade(card.palette.rock, 0.45 + r() * 0.3),
        accent = [...[0, 1, 2].map(() => round(0.35 + r() * 0.6)), 1];
    const base = { form, dark: dark.map(round), accent };
    switch (form) {
        case 'ciuffo':
            return {
                ...base,
                blades: 6 + Math.floor(r() * 9),
                height: round((0.5 + r() * 0.7) * tall),
                curl: u(),
                spread: round(0.12 + r() * 0.25)
            };
        case 'felce':
            return {
                ...base,
                fronds: 5 + Math.floor(r() * 5),
                length: round(0.6 + r() * 0.6),
                width: round(0.12 + r() * 0.14),
                rise: round(0.25 + r() * 0.5),
                heart: u()
            };
        case 'canneto':
            return { ...base, stems: 5 + Math.floor(r() * 7), height: round((1.2 + r() * 1.3) * tall), plume: u() };
        case 'albero':
            return {
                ...base,
                crown: pick(['ombrello', 'cono', 'sfere', 'salice', 'palma']),
                height: round((1.8 + r() * 2.2) * tall),
                trunk: round(0.09 + r() * 0.1),
                bend: round((r() - 0.5) * 0.5),
                layers: 1 + Math.floor(r() * 3),
                width: round(0.9 + r() * 0.8)
            };
        case 'arbusto':
            return {
                ...base,
                clumps: 3 + Math.floor(r() * 4),
                height: round((0.5 + r() * 0.6) * tall),
                width: round(0.4 + r() * 0.4),
                berries: r() < 0.5
            };
        case 'colonna':
            return {
                ...base,
                ribs: 5 + Math.floor(r() * 8),
                height: round((1.2 + r() * 1.4) * tall),
                girth: round(0.22 + r() * 0.16),
                arms: Math.floor(r() * 4),
                flower: r() < 0.6
            };
        case 'cuscino':
            return {
                ...base,
                shoots: 4 + Math.floor(r() * 6),
                width: round(0.45 + r() * 0.35),
                height: round((0.22 + r() * 0.18) * tall)
            };
        case 'calice':
            return {
                ...base,
                tubes: 3 + Math.floor(r() * 4),
                height: round((0.6 + r() * 0.7) * tall),
                plume: round(0.12 + r() * 0.1)
            };
        case 'crosta':
            return { ...base, lobes: 3 + Math.floor(r() * 5), bumps: 3 + Math.floor(r() * 6) };
        case 'fungo':
            return {
                ...base,
                caps: 1 + Math.floor(r() * 4),
                height: round((0.4 + r() * 0.9) * tall),
                cap: round(0.25 + r() * 0.3),
                shape: pick(['piatto', 'cupola', 'cono'])
            };
        case 'pascolatore':
            return {
                ...base,
                length: round(0.55 + r() * 0.25),
                height: round((0.6 + r() * 0.4) * tall),
                neck: round(0.1 + r() * 0.45),
                legs: round((0.3 + r() * 0.3) * tall),
                thick: round(0.04 + 0.03 * g + r() * 0.02),
                horns: Math.floor(r() * 3),
                crest: r() < 0.35,
                tail: round(0.1 + r() * 0.3)
            };
        case 'cacciatore':
            return {
                ...base,
                length: round(0.7 + r() * 0.3),
                height: round((0.45 + r() * 0.2) * tall),
                legs: round((0.25 + r() * 0.2) * tall),
                thick: round(0.04 + 0.025 * g),
                tail: round(0.4 + r() * 0.4),
                jaw: round(0.12 + r() * 0.1)
            };
        case 'bipede':
            return {
                ...base,
                height: round((0.9 + r() * 0.5) * tall),
                head: round(0.14 + r() * 0.1),
                arms: round(0.1 + r() * 0.2),
                tail: round(0.4 + r() * 0.5),
                thick: round(0.06 + 0.03 * g),
                crest: r() < 0.5
            };
        case 'saltatore':
            return {
                ...base,
                height: round((0.6 + r() * 0.4) * tall),
                ears: round(0.1 + r() * 0.25),
                tail: round(0.25 + r() * 0.3),
                legs: round((0.35 + r() * 0.2) * tall)
            };
        case 'esapode':
            return {
                ...base,
                segments: 2 + Math.floor(r() * 2),
                size: round(0.8 + r() * 0.5),
                legs: round((0.35 + r() * 0.25) * tall),
                antennae: round(0.15 + r() * 0.25),
                shell: r() < 0.5
            };
        case 'ottopode':
            return {
                ...base,
                body: round(0.2 + r() * 0.12),
                legs: round((0.45 + r() * 0.3) * tall),
                spread: round(0.5 + r() * 0.3),
                eyes: 2 + 2 * Math.floor(r() * 3)
            };
        case 'serpentino':
            return {
                ...base,
                segments: 7 + Math.floor(r() * 8),
                width: round(0.1 + r() * 0.08),
                wave: round(0.08 + r() * 0.14),
                legs: r() < 0.5
            };
        case 'volatore':
            return {
                ...base,
                span: round((0.55 + r() * 0.45) * Math.pow(g, 0.25)),
                body: round(0.35 + r() * 0.15),
                tail: round(0.1 + r() * 0.25),
                crest: r() < 0.4
            };
        case 'medusa':
            return {
                ...base,
                dome: round(0.45 + r() * 0.25),
                sail: round(0.2 + r() * 0.3),
                tentacles: 4 + Math.floor(r() * 5),
                drop: round(0.6 + r() * 0.7)
            };
    }
    throw new Error('Forma senza piano corporeo: ' + form);
}

/** A short text key of a plan: two species share it only if their shapes are the same. */
export const planKey = p => JSON.stringify(p);
