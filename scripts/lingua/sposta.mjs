/** Porta le traduzioni di un modulo diviso o rinominato nei dizionari dei file nuovi:
 *
 *     node scripts/lingua/sposta.mjs <modulo vecchio> <modulo nuovo> <altro modulo nuovo>
 *
 * Ogni file nuovo riceve dal dizionario del vecchio le voci dei testi che contiene. Se il file vecchio esiste ancora, il
 * suo dizionario conserva le voci dei testi rimasti; altrimenti viene tolto. Le voci senza più un testo sono elencate.
 * Con un file solo il comando ripulisce il suo dizionario; con `--tutti` li ripulisce tutti. */
import fs from 'node:fs';
import path from 'node:path';
import { dizionario, radice, sorgenti, testiDi } from './estrai.mjs';
import { pezzi, visita } from './lettore.mjs';

const percorso = file => path.join(radice, 'lingue/en/codice', file.replace(/^src\//, '').replace(/\.js$/, '.json'));

/** Le voci di `voci` che servono al file: i testi da mostrare e le parole segnate con «!», uguali a un suo testo. */
function vociPer(file, voci) {
    const testi = testiDi(file),
        letterali = new Set();
    visita(pezzi(fs.readFileSync(path.join(radice, file), 'utf8')).pezzi, t => letterali.add(t));
    return Object.entries(voci).filter(([k]) => (k.startsWith('!') ? letterali.has(k.slice(1)) : testi.has(k)));
}

function scrivi(file, voci) {
    const p = percorso(file);
    if (!Object.keys(voci).length) return fs.rmSync(p, { force: true });
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, JSON.stringify(voci, null, 1) + '\n');
}

/** Divide le voci del dizionario di `vecchio` fra i file nuovi e quello vecchio; restituisce quelle rimaste senza testo. */
function sposta(vecchio, nuovi) {
    const origine = dizionario(vecchio),
        usate = new Set();
    for (const file of nuovi) {
        const voci = vociPer(file, origine);
        voci.forEach(([k]) => usate.add(k));
        scrivi(file, { ...dizionario(file), ...Object.fromEntries(voci) });
    }
    if (fs.existsSync(path.join(radice, vecchio))) {
        const restano = vociPer(vecchio, origine);
        restano.forEach(([k]) => usate.add(k));
        scrivi(vecchio, Object.fromEntries(restano));
    } else fs.rmSync(percorso(vecchio), { force: true });
    return { usate: usate.size, perse: Object.keys(origine).filter(k => !usate.has(k)) };
}

const [vecchio, ...nuovi] = process.argv.slice(2);
if (!vecchio) console.log('Uso: node scripts/lingua/sposta.mjs src/vecchio.js [src/nuovo.js …] | --tutti');
else if (vecchio === '--tutti') {
    for (const file of sorgenti().filter(f => Object.keys(dizionario(f)).length)) {
        const { perse } = sposta(file, []);
        perse.forEach(k => console.log(`${file}: tolta «${k.slice(0, 100)}»`));
    }
} else {
    const { usate, perse } = sposta(vecchio, nuovi);
    console.log(`${usate} voci portate in ${nuovi.length} file; ${perse.length} senza più un testo`);
    perse.forEach(k => console.log('  ' + k.slice(0, 120)));
}
