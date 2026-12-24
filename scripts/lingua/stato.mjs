/** A che punto è l'edizione inglese (3.0.0): per ogni gruppo di testi, le parole già tradotte e quelle che mancano.
 * Si contano i testi una volta sola, senza formule e senza marcatura. node scripts/lingua/stato.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { radice, sorgenti, testiDi, dizionario } from './estrai.mjs';
import { comune, dizionariDi, INTERNI, testo } from './contenuti.mjs';
const cammina = d =>
    fs
        .readdirSync(path.join(radice, d), { withFileTypes: true })
        .flatMap(e => (e.isDirectory() ? cammina(d + '/' + e.name) : [d + '/' + e.name]))
        .sort();
const pulito = t =>
    t.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, ' ').replace(/<[^>]*>|\{\d+\}/g, ' ');
export const parole = t => (pulito(t).match(/[A-Za-zÀ-ÿ’']{2,}/g) || []).length;
export function stato() {
    const out = {},
        visti = new Set(),
        com = comune(),
        diz = new Map();
    const metti = (g, t, si) => {
        if (visti.has(t)) return;
        visti.add(t);
        const n = parole(t);
        if (!n) return;
        const r = (out[g] ||= { tradotte: 0, mancano: 0 });
        r[si ? 'tradotte' : 'mancano'] += n;
    };
    for (const f of sorgenti()) {
        const d = dizionario(f);
        for (const [t, x] of testiDi(f))
            if (!x.parola && t in d) metti('interfaccia', t, true);
            else if (!x.parola) metti('interfaccia', t, false);
    }
    // Nomi di colonie, villaggi e luoghi restano gli stessi nelle due edizioni; le note parlano a chi lavora sui file. La
    // carta di un pianeta si conta nel suo file, carta.md.
    const NOMI = new Set(['colonia', 'villaggio', 'luogo', 'c', 'nota', 'note']);
    const giro = (o, k, g, d) => {
        if (Array.isArray(o)) o.forEach(v => giro(v, k, g, d));
        else if (o && typeof o === 'object')
            for (const [q, v] of Object.entries(o).filter(([q]) => q !== 'carta'))
                giro(v, k === 'luogo' || k === 'v' ? 'luogo' : q, g, d);
        else if (typeof o === 'string' && !INTERNI.has(k) && !NOMI.has(k) && (testo(o) || o in d)) metti(g, o, o in d);
    };
    const GRUPPO = { curriculum: 'unità', libro: 'libro', moduli: 'moduli', 'quiz-modelli': 'banche dei quesiti' };
    for (const f of cammina('content')) {
        // I sottotitoli e le sezioni degli indici ripetono i testi dei moduli e dei capitoli.
        if (/^content\/(ricerca\/indice|moduli\/ricerca)\.json$/.test(f)) continue;
        // Materiali da cui scripts/indici/percorsi-guidati.mjs compone il bundle: il sito legge soltanto il bundle.
        if (/^content\/curriculum\/(authored|levels|prototypes)\.json$/.test(f)) continue;
        const rel = f.slice(8),
            g = GRUPPO[rel.split('/')[0]] || 'navigazione e lezioni',
            dir = path.dirname(rel);
        if (f.endsWith('.md')) {
            const si = fs.existsSync(path.join(radice, 'lingue/en/contenuti', rel));
            for (const t of fs.readFileSync(path.join(radice, f), 'utf8').split('\n\n')) metti(g, t, si);
        } else if (f.endsWith('.json')) {
            if (!diz.has(dir)) diz.set(dir, { ...com, ...dizionariDi(dir) });
            giro(
                JSON.parse(fs.readFileSync(path.join(radice, f), 'utf8')),
                '',
                /^moduli\/(index|percorsi)/.test(rel) ? 'navigazione e lezioni' : g,
                diz.get(dir)
            );
        }
    }
    return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const s = stato(),
        n = x => x.toLocaleString('it-IT', { useGrouping: 'always' }).padStart(11),
        t = { tradotte: 0, mancano: 0 };
    for (const [g, r] of Object.entries(s)) {
        t.tradotte += r.tradotte;
        t.mancano += r.mancano;
        console.log(g.padEnd(24) + n(r.tradotte) + ' tradotte' + n(r.mancano) + ' da tradurre');
    }
    console.log('totale'.padEnd(24) + n(t.tradotte) + ' tradotte' + n(t.mancano) + ' da tradurre');
}
