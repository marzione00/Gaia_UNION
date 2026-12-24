/** Dice se una riorganizzazione del codice ha cambiato il comportamento del sito (npm run confronta).
 *
 *   npm run confronta                      il codice di lavoro contro l'ultimo commit
 *   npm run confronta -- main              contro un ramo, un'etichetta o un commit
 *   npm run confronta -- main scena        soltanto una prova: applicazione, scena, modelli, laboratori
 *   npm run confronta -- main applicazione:volo,crociera    soltanto alcune parti di una prova
 *
 * Ogni prova usa lo stesso codice di registrazione sulle due versioni dei sorgenti, con i contenuti di oggi, e scrive un
 * registro per versione in qa-confronto/. Registri uguali, comportamento uguale. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';

const radice = path.resolve(import.meta.dirname, '../..'),
    uscite = path.join(radice, 'qa-confronto'),
    PROVE = {
        modelli: ['node', 'modelli.mjs'],
        scena: ['node', 'scena.mjs'],
        applicazione: ['node', 'applicazione.mjs'],
        laboratori: ['python3', 'laboratori.py']
    },
    DIFFERENZE_MOSTRATE = 12;

const git = (...a) => execFileSync('git', a, { cwd: radice, encoding: 'utf8' }).trim();

/** Una copia dei sorgenti a quel commit, in una cartella temporanea. */
function estrai(commit) {
    const cartella = fs.mkdtempSync(path.join(os.tmpdir(), 'gaia-confronto-')),
        archivio = path.join(cartella, 'sorgenti.tar');
    git('archive', '--output', archivio, commit, 'src', 'vendor', 'package.json');
    execFileSync('tar', ['-xf', archivio, '-C', cartella]);
    fs.rmSync(archivio);
    return cartella;
}

/** Lancia una prova su una versione e restituisce il registro, o l'errore che l'ha fermata. */
function registra([programma, file], sorgenti, registro, parti) {
    fs.rmSync(registro, { force: true });
    const argomenti = [path.join(import.meta.dirname, file), sorgenti, registro, ...(parti ? [parti] : [])];
    return new Promise(finito => {
        const processo = spawn(programma, argomenti, { cwd: radice });
        let detto = '';
        for (const flusso of [processo.stdout, processo.stderr]) flusso.on('data', d => (detto += d));
        processo.on('close', codice =>
            finito(
                codice === 0 && fs.existsSync(registro)
                    ? { righe: fs.readFileSync(registro, 'utf8').split('\n') }
                    : { errore: detto.trim().split('\n').slice(-6).join('\n') }
            )
        );
    });
}

function mostraDifferenze(prima, dopo) {
    const quante = Math.max(prima.length, dopo.length),
        diverse = Array.from({ length: quante }, (_, i) => i).filter(i => prima[i] !== dopo[i]);
    console.log(`  righe: ${prima.length - 1} prima, ${dopo.length - 1} dopo; diverse ${diverse.length}`);
    for (const i of diverse.slice(0, DIFFERENZE_MOSTRATE)) {
        console.log(`  riga ${i + 1}\n    prima  ${(prima[i] ?? '').slice(0, 200)}`);
        console.log(`    dopo   ${(dopo[i] ?? '').slice(0, 200)}`);
    }
}

async function confronta(nome, parti, vecchi) {
    const inizio = Date.now(),
        file = versione => path.join(uscite, `${nome}-${versione}.txt`),
        [prima, dopo] = await Promise.all([
            registra(PROVE[nome], vecchi, file('prima'), parti),
            registra(PROVE[nome], radice, file('dopo'), parti)
        ]),
        secondi = Math.round((Date.now() - inizio) / 1000);
    for (const [versione, { errore }] of Object.entries({ prima, dopo }))
        if (errore) {
            console.log(`FERMA    ${nome}: la versione «${versione}» non arriva in fondo\n${errore}`);
            return false;
        }
    const uguali = prima.righe.length === dopo.righe.length && prima.righe.every((r, i) => r === dopo.righe[i]);
    console.log(`${uguali ? 'UGUALE  ' : 'DIVERSA '} ${nome}: ${dopo.righe.length - 1} righe, ${secondi} s`);
    if (!uguali) mostraDifferenze(prima.righe, dopo.righe);
    return uguali;
}

const [riferimento = 'HEAD', ...scelte] = process.argv.slice(2),
    richieste = scelte.length ? scelte : Object.keys(PROVE),
    sconosciute = richieste.filter(r => !(r.split(':')[0] in PROVE));
if (sconosciute.length) {
    console.error(`Prove sconosciute: ${sconosciute.join(', ')}. Ci sono: ${Object.keys(PROVE).join(', ')}.`);
    process.exit(2);
}

const commit = git('rev-parse', '--short', `${riferimento}^{commit}`),
    vecchi = estrai(commit);
fs.mkdirSync(uscite, { recursive: true });
console.log(`Il codice di lavoro contro ${riferimento} (${commit})`);
let tutteUguali = true;
try {
    for (const richiesta of richieste) {
        const [nome, parti] = richiesta.split(':');
        tutteUguali = (await confronta(nome, parti, vecchi)) && tutteUguali;
    }
} finally {
    fs.rmSync(vecchi, { recursive: true, force: true });
}
process.exit(tutteUguali ? 0 : 1);
