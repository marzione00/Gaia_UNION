// Scans every template for a literal sign in front of a placeholder that can resolve to a negative value,
// which would print as «+-» or «--» in the question a student reads.
import fs from 'node:fs';
import { evaluate } from '../src/moduli/moduli.js';
import { random, seedOf } from '../src/quiz/modelli.js';
let bad = 0;
const pat = /[+\-]\{\{([^}|{]+)(\|-?\d+)?\}\}/g;
for (const f of fs.readdirSync('content/quiz-modelli').filter(x => x.endsWith('.json') && x !== 'index.json')) {
    const d = JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8'));
    for (const t of d.templates) {
        const texts = [
            ['consegna', t.prompt],
            ['spiegazione', t.explanation]
        ];
        for (const o of t.choices || []) texts.push(['alternativa', o.text]);
        const rnd = random(seedOf(t.id, 1));
        const draws = [];
        for (let i = 0; i < 3000; i++) {
            const vars = {};
            for (const v of t.vars) {
                if (Array.isArray(v.values)) vars[v.name] = v.values[Math.floor(rnd() * v.values.length)];
                else {
                    const st = v.step || 1,
                        n = Math.floor((v.to - v.from) / st) + 1;
                    vars[v.name] = v.from + st * Math.floor(rnd() * n);
                }
            }
            let ok = true;
            for (const g of t.guards || []) {
                const x = evaluate(g, vars);
                if (!Number.isFinite(x) || x === 0) {
                    ok = false;
                    break;
                }
            }
            if (!ok) continue;
            const ans = evaluate(t.answer, vars);
            if (!Number.isFinite(ans)) continue;
            draws.push({ ...vars, risposta: ans });
        }
        for (const [kind, v] of texts) {
            for (const m of v.matchAll(pat)) {
                const neg = draws.some(vars => {
                    try {
                        return evaluate(m[1], vars) < 0;
                    } catch {
                        return false;
                    }
                });
                if (neg) {
                    bad++;
                    console.log(`${d.unit}  ${t.id.padEnd(28)} ${kind.padEnd(12)} ${m[0]}`);
                }
            }
        }
    }
}

console.log(bad ? `Segni accostati possibili: ${bad}.` : 'Nessun segno accostato possibile nei modelli.');

// A coefficient drawn as ±1 would be printed in full («1x»), which betrays the generation: the plain
// form of every question is read over many seeds, as the console of the simulations would write it.
import { drawQuestion } from '../src/quiz/modelli.js';
import { plain } from '../src/quiz/testo.js';
const unit = /(?:^|[^0-9A-Za-zα-ω.,])1(?=[a-z][^a-z])/u;
let ones = 0;
for (const f of fs.readdirSync('content/quiz-modelli').filter(x => x.endsWith('.json') && x !== 'index.json')) {
    const d = JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8'));
    for (const t of d.templates) {
        let found = null;
        for (let seed = 1; seed <= 40 && !found; seed++) {
            const q = drawQuestion(t, seed);
            for (const s of [q.prompt, q.explanation, ...q.options.map(o => o.text)]) {
                const p = plain(s),
                    m = p.match(unit);
                if (m) {
                    found = p.slice(Math.max(0, m.index - 8), m.index + 30);
                    break;
                }
            }
        }
        if (found) {
            ones++;
            console.log(`${d.unit}  ${t.id.padEnd(28)} coefficiente unitario «${found.trim()}»`);
        }
    }
}
console.log(ones ? `Coefficienti unitari: ${ones}.` : 'Nessun coefficiente unitario scritto per esteso.');

// A question that carries its own answer, or an explanation written as a question, betrays a prompt and an
// explanation passed in the wrong order: the console would print the solution inside the question.
let swapped = 0;
for (const f of fs.readdirSync('content/quiz-modelli').filter(x => x.endsWith('.json') && x !== 'index.json')) {
    const d = JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8'));
    for (const t of d.templates) {
        if (/\{\{\s*risposta\s*(\|[^}]*)?\}\}/.test(t.prompt)) {
            swapped++;
            console.log(`${d.unit}  ${t.id.padEnd(28)} la risposta compare nel testo del quesito`);
        } else if (t.explanation.trim().endsWith('?') && !t.prompt.trim().endsWith('?')) {
            swapped++;
            console.log(`${d.unit}  ${t.id.padEnd(28)} la spiegazione è scritta come domanda`);
        }
    }
}
console.log(
    swapped
        ? `Quesiti con testo e spiegazione scambiati: ${swapped}.`
        : 'Nessun quesito con testo e spiegazione scambiati.'
);
