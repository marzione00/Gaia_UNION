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
        const texts = [['consegna', t.prompt], ['spiegazione', t.explanation]];
        for (const o of t.choices || []) texts.push(['alternativa', o.text]);
        const rnd = random(seedOf(t.id, 1));
        const draws = [];
        for (let i = 0; i < 3000; i++) {
            const vars = {};
            for (const v of t.vars) {
                if (Array.isArray(v.values)) vars[v.name] = v.values[Math.floor(rnd() * v.values.length)];
                else { const st = v.step || 1, n = Math.floor((v.to - v.from) / st) + 1; vars[v.name] = v.from + st * Math.floor(rnd() * n); }
            }
            let ok = true;
            for (const g of t.guards || []) { const x = evaluate(g, vars); if (!Number.isFinite(x) || x === 0) { ok = false; break; } }
            if (!ok) continue;
            const ans = evaluate(t.answer, vars);
            if (!Number.isFinite(ans)) continue;
            draws.push({ ...vars, risposta: ans });
        }
        for (const [kind, v] of texts) {
            for (const m of v.matchAll(pat)) {
                const neg = draws.some(vars => { try { return evaluate(m[1], vars) < 0; } catch { return false; } });
                if (neg) { bad++; console.log(`${d.unit}  ${t.id.padEnd(28)} ${kind.padEnd(12)} ${m[0]}`); }
            }
        }
    }
}

console.log(bad ? `Segni accostati possibili: ${bad}.` : 'Nessun segno accostato possibile nei modelli.');
