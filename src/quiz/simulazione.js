// The composition of a simulation (2.1.0): a scope, a length and a seed give a sequence of drawn questions,
// balanced over the units and the concepts of their cards, and the grade that follows from the answers.
import { drawQuestion, DIFFICULTIES, random, seedOf } from './modelli.js';
import { parola } from '../lingua.js';

/** The length of a simulation: one unit answers with a short test, a discipline with a long one.
 *  2.2.0: twenty questions on a unit and forty on a discipline, so a prova stays inside a study session. */
export const PER_UNIT = 20;
export const PER_DISCIPLINE = 40;
/** The scoring of the simulations, as the banks declare it: a wrong answer costs, an omitted one does not. */
export const SCORING = { corretta: 1, omessa: 0, errata: -0.25 };

/** The scopes a simulation can take: one unit, one discipline, or the whole programme. */
export function scopesOf(banks) {
    const units = banks.map(b => ({
        kind: 'unita',
        key: b.unit,
        title: b.title,
        templates: b.templates.length,
        discipline: b.discipline
    }));
    const byDiscipline = new Map();
    for (const b of banks) {
        const d = byDiscipline.get(b.discipline) || {
            kind: 'disciplina',
            key: b.discipline,
            title: b.discipline,
            templates: 0,
            unita: 0
        };
        d.templates += b.templates.length;
        d.unita++;
        byDiscipline.set(b.discipline, d);
    }
    const all = {
        kind: 'tutto',
        key: 'tutto',
        title: 'Tutte le discipline',
        templates: banks.reduce((n, b) => n + b.templates.length, 0),
        unita: banks.length
    };
    return { units, discipline: [...byDiscipline.values()], tutto: all };
}

/**
 * 2.3.0: un ambito può essere un elenco di unità scelte una per una, scritte con la virgola: `math-c01,math-c04`.
 * Restituisce l'elenco senza ripetizioni, oppure null se l'ambito è un nome solo.
 */
export function unitsOf(scope) {
    const testo = String(scope || '');
    if (!testo.includes(',')) return null;
    return [
        ...new Set(
            testo
                .split(',')
                .map(x => x.trim())
                .filter(Boolean)
        )
    ];
}

/** I nomi inglesi delle discipline valgono come quelli italiani, che restano negli indirizzi e nel diario (3.0.0). */
const SINONIMI = {
    mathematics: 'matematica',
    maths: 'matematica',
    physics: 'fisica',
    chemistry: 'chimica',
    biology: 'biologia',
    all: 'tutto'
};
export const chiaveAmbito = x => SINONIMI[String(x || '').toLowerCase()] || x;
/** Come si scrive un ambito in una riga: il nome solo, oppure quante unità e quali. */
export function scopeLabel(scope, breve = false) {
    const elenco = unitsOf(scope);
    if (!elenco) return String(parola(scope));
    return breve ? `${elenco.length} unità` : `${elenco.length} unità (${elenco.join(', ')})`;
}

/** The banks a scope selects: an exact unit id, a list of unit ids, a discipline name, or everything. */
export function banksOf(banks, scope, avanzati = false) {
    // Chiedere un'unità per nome vale come sceglierla, quindi un'unità avanzata risponde comunque; una disciplina o
    // l'intero programma portano le unità avanzate soltanto se lo studente le ha incluse (2.1.0).
    const elenco = unitsOf(scope);
    if (elenco) {
        // Un codice sbagliato fa cadere tutta la richiesta, invece di dare una prova diversa da quella chiesta.
        const scelte = elenco.map(u => banks.find(b => b.unit === u));
        return scelte.every(Boolean) ? scelte : [];
    }
    const unit = banks.filter(b => b.unit === scope);
    if (unit.length) return unit;
    const aperte = avanzati ? banks : banks.filter(b => b.livello !== 'avanzato');
    if (!scope || scope === 'tutto') return aperte;
    const lower = String(scope).toLowerCase();
    return aperte.filter(b => String(b.discipline).toLowerCase() === lower);
}

/** I modelli di una banca che la prova può estrarre: i modelli avanzati restano fuori finché non li si include. */
export function templatesOf(bank, avanzati = false) {
    return avanzati ? bank.templates : bank.templates.filter(t => !t.avanzato);
}

/** The default length of a simulation: short on a single unit, long on a discipline or on the whole programme. */
export function defaultLength(banks, scope, avanzati = false) {
    const chosen = banksOf(banks, scope, avanzati);
    if (!chosen.length) return 0;
    // The length of the real tests: 20 questions for a unit, 40 for a discipline, whatever the number of models,
    // since a prova longer than its models opens another round with other seeds (2.1.0).
    return chosen.length === 1 ? PER_UNIT : PER_DISCIPLINE;
}

/** A seeded shuffle, so the same seed rebuilds the same simulation. */
function shuffled(list, rnd) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

/** The templates of a unit grouped by the concepts of its card, so no concept is favoured over the others. */
function conceptGroups(bank, rnd, avanzati = false) {
    const groups = new Map();
    for (const t of templatesOf(bank, avanzati))
        for (const c of t.concepts || []) {
            if (!groups.has(c)) groups.set(c, []);
            groups.get(c).push(t);
        }
    return shuffled(
        [...groups.entries()].map(([concept, list]) => ({ concept, list: shuffled(list, rnd) })),
        rnd
    );
}

/**
 * The questions of a simulation: the units take turns, and inside each unit the concepts of its card take turns,
 * so a short test still touches the breadth of the programme. A template never appears twice in the same
 * simulation, and the difficulty least represented so far breaks the ties.
 */
export function compose(banks, { scope = 'tutto', length = null, seed = 1, avanzati = false, modelli = null } = {}) {
    // 2.7.0: una prova di ripasso nomina i suoi modelli, uno per uno, e il seme ne sorteggia l'ordine e i numeri.
    if (modelli) {
        const casa = new Map();
        for (const b of banks) for (const t of b.templates) casa.set(t.id, { bank: b, template: t });
        const presi = modelli.map(id => casa.get(id)).filter(Boolean);
        if (!presi.length) throw Error('Nessun modello da ripassare');
        return pronta(shuffled(presi, random(seedOf(String(scope), seed))), scope, seed, avanzati);
    }
    const chosen = banksOf(banks, scope, avanzati);
    if (!chosen.length) throw Error(`Ambito sconosciuto: ${scope}`);
    const rnd = random(seedOf(String(scope) + (avanzati ? '+avanzati' : ''), seed));
    const want = Math.max(1, Math.min(length || defaultLength(banks, scope, avanzati), 400));
    const queues = shuffled(chosen, rnd).map(bank => ({ bank, groups: conceptGroups(bank, rnd, avanzati), turn: 0 }));
    const used = new Set(),
        picked = [],
        count = Object.fromEntries(DIFFICULTIES.map(d => [d, 0]));
    // A prova longer than the templates of its scope opens a new round: a model returns with another seed, so the
    // question is another one, and no model comes back before all the others have been through (2.1.0).
    let giro = 0;
    while (picked.length < want) {
        let took = false;
        for (const q of queues) {
            if (picked.length >= want) break;
            // The concepts of the unit rotate, so the first questions spread over the card instead of crowding one topic.
            for (let step = 0; step < q.groups.length; step++) {
                const g = q.groups[(q.turn + step) % q.groups.length];
                const free = g.list.filter(t => !used.has(t.id));
                if (!free.length) continue;
                free.sort((a, b) => count[a.difficulty] - count[b.difficulty]);
                const t = free[0];
                used.add(t.id);
                count[t.difficulty]++;
                picked.push({ bank: q.bank, template: t });
                q.turn = (q.turn + step + 1) % q.groups.length;
                took = true;
                break;
            }
        }
        if (!took) {
            if (!picked.length) break;
            used.clear();
            giro++;
            if (giro > want) break;
        }
    }
    return pronta(picked, scope, seed, avanzati);
}
/** I quesiti concreti dei modelli scelti, con l'unità, la disciplina e i concetti di ciascuno. */
function pronta(picked, scope, seed, avanzati) {
    const questions = picked.map(({ bank, template }, i) => ({
        ...drawQuestion(template, seed * 997 + i + 1),
        unita: bank.unit,
        disciplina: bank.discipline,
        concetti: template.concepts || []
    }));
    return {
        scope,
        seed,
        avanzati: !!avanzati,
        questions,
        unita: [...new Set(questions.map(q => q.unita))],
        secondi: questions.reduce((n, q) => n + (q.seconds || 90), 0)
    };
}

/** The grade of a simulation: the points of the scoring, the hundredths, and where the answers stand. */
export function score(questions, answers = {}) {
    const byConcept = new Map(),
        byDifficulty = Object.fromEntries(DIFFICULTIES.map(d => [d, { correct: 0, total: 0 }]));
    let correct = 0,
        wrong = 0,
        unanswered = 0;
    for (const q of questions) {
        const given = answers[q.id] || null;
        const right = given === q.correctOptionId;
        if (!given) unanswered++;
        else if (right) correct++;
        else wrong++;
        for (const c of q.concetti || []) {
            // Due unità possono dichiarare un concetto con lo stesso nome: il conto resta separato (2.7.0).
            const k = `${q.unita || ''}|${c}`,
                e = byConcept.get(k) || { concetto: c, unita: q.unita || null, correct: 0, total: 0 };
            e.total++;
            if (right) e.correct++;
            byConcept.set(k, e);
        }
        const d = byDifficulty[q.difficulty];
        if (d) {
            d.total++;
            if (right) d.correct++;
        }
    }
    const raw = correct * SCORING.corretta + wrong * SCORING.errata;
    const total = questions.length;
    return {
        correct,
        wrong,
        unanswered,
        total,
        raw,
        centesimi: total ? Math.round((1000 * Math.max(0, raw)) / total) / 10 : 0,
        concetti: [...byConcept.values()].sort(
            (a, b) => a.correct / a.total - b.correct / b.total || a.concetto.localeCompare(b.concetto)
        ),
        difficolta: DIFFICULTIES.map(d => ({ livello: d, ...byDifficulty[d] })).filter(d => d.total)
    };
}

/** The questions answered wrongly, for the review that follows a simulation. */
export function mistakes(questions, answers = {}) {
    return questions.filter(q => answers[q.id] && answers[q.id] !== q.correctOptionId);
}
