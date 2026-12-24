/** Lancia i collaudi nel browser sul sito costruito (npm run collaudo, dopo npm run build), uno alla volta.
 *
 *     npm run collaudo                      tutti
 *     npm run collaudo -- leggera console   soltanto questi
 *
 * Servono Playwright e il suo Chromium (python3 -m pip install playwright; python3 -m playwright install chromium). Il
 * resoconto completo di ogni collaudo resta in qa-collaudo/<nome>.txt, con le schermate accanto. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { avvia } from '../../scripts/serve.mjs';

const radice = path.resolve(import.meta.dirname, '../..'),
    uscite = path.join(radice, 'qa-collaudo');

/** I collaudi, dai più rapidi al più lungo: apre tutte le lezioni della frontiera nelle due lingue. */
const COLLAUDI = {
    leggera: 'la versione leggera, la prova, la pagina del docente',
    ingresso: 'il caricamento e l’ingresso del sito 3D',
    coerenza: 'ogni unità apre la sua pagina e ogni entrata ha un’uscita',
    inglese: 'l’edizione inglese',
    console: 'la console delle prove',
    atlas: 'la mappa della galassia, i comandi, la tastiera',
    frontiera: 'galassie, laboratori e lezioni della frontiera'
};

/** Esegue un collaudo. Il resoconto si legge anche mentre cresce, in qa-collaudo/<nome>.txt. */
function esegui(nome, indirizzo) {
    const file = fs.createWriteStream(path.join(uscite, nome + '.txt'));
    return new Promise(finito => {
        const processo = spawn('python3', [path.join(import.meta.dirname, nome + '.py')], {
            cwd: radice,
            env: { ...process.env, GAIA_URL: indirizzo }
        });
        let resoconto = '';
        for (const flusso of [processo.stdout, processo.stderr])
            flusso.on('data', d => {
                resoconto += d;
                file.write(d);
            });
        processo.on('close', codice => file.end(() => finito({ codice, resoconto })));
    });
}

const richiesti = process.argv.slice(2),
    sconosciuti = richiesti.filter(n => !(n in COLLAUDI));
if (sconosciuti.length) {
    console.error(`Collaudi sconosciuti: ${sconosciuti.join(', ')}. Ci sono:`);
    for (const [nome, che] of Object.entries(COLLAUDI)) console.error(`  ${nome.padEnd(10)} ${che}`);
    process.exit(2);
}
if (!fs.existsSync(path.join(radice, 'dist/index.html'))) {
    console.error('Manca il sito costruito: prima npm run build.');
    process.exit(2);
}

fs.mkdirSync(uscite, { recursive: true });
const server = await avvia(path.join(radice, 'dist')),
    indirizzo = `http://127.0.0.1:${server.porta}`;
let tuttiBene = true;
for (const nome of richiesti.length ? richiesti : Object.keys(COLLAUDI)) {
    const inizio = Date.now(),
        { codice, resoconto } = await esegui(nome, indirizzo),
        minuti = ((Date.now() - inizio) / 60000).toFixed(1),
        righe = resoconto.split('\n'),
        falliti = righe.filter(r => r.startsWith('FAIL'));
    tuttiBene &&= codice === 0;
    console.log(
        `${codice ? '✖' : '✔'} ${nome}: ${righe.filter(r => r.startsWith('PASS')).length} verifiche, ${minuti} min`
    );
    falliti.forEach(r => console.log('    ' + r));
    if (codice && !falliti.length)
        console.log(
            righe
                .slice(-8)
                .map(r => '    ' + r)
                .join('\n')
        );
}
server.close();
server.closeAllConnections();
process.exitCode = tuttiBene ? 0 : 1;
