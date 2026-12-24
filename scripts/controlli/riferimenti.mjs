/** Controlla che i file nominati nei documenti e nei commenti esistano (npm run lint). Un percorso è un nome che comincia
 * con una cartella del repository, come «src/app.js» o «docs/didattica/»; un collegamento è quello del Markdown. I nomi con
 * un segnaposto («<unità>.md», «*.json») non si controllano, e CHANGELOG.md racconta file che possono non esserci più. */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const radice = path.resolve(import.meta.dirname, '../..'),
    CARTELLE = 'src|docs|tests|scripts|tools|content|assets|lingue|sources|vendor|models|materials|previews',
    PERCORSO = new RegExp(`(?<![\\w./@-])(?:${CARTELLE})/[\\w./-]*[\\w/](?![\\w*<{…$-])`, 'g'),
    COLLEGAMENTO = /\]\((?!\w+:|#)([^)\s#]+)(?:#[^)]*)?\)/g,
    COMMENTO = /\/\*[^]*?\*\/|(?<=^|\s)\/\/[^\n]*|(?<=^|\s)#[^\n]*|"""[^]*?"""/g,
    /** Un documento chiamato soltanto per nome, come «GRAFICA.md». */
    NOME = /`(?!NN-)([\w-]+\.(?:md|csv|log))`/g,
    /** Raccontano la storia del progetto, oppure sono testi generati o di altri. */
    ESCLUSI = /^(CHANGELOG\.md|docs\/generati\/|docs\/licenses\/|sources\/|content\/|lingue\/en\/|vendor\/|models\/)/;

const elenco = () =>
    execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: radice, encoding: 'utf8' })
        .split('\n')
        .filter(f => f && fs.existsSync(path.join(radice, f)));

/** I nomi di file che un testo cita e che non esistono. */
export function mancanti(file, testo, esiste) {
    const citati = [],
        documento = file.endsWith('.md'),
        parti = documento ? [testo] : testo.match(COMMENTO) || [];
    for (const parte of parti) for (const [p] of parte.matchAll(PERCORSO)) citati.push(p.replace(/[./]+$/, ''));
    if (documento) for (const [, p] of testo.matchAll(NOME)) citati.push('*/' + p);
    if (documento)
        for (const [, p] of testo.matchAll(COLLEGAMENTO)) citati.push(path.posix.join(path.posix.dirname(file), p));
    return [...new Set(citati)].filter(p => !esiste(p.replace(/\/$/, '')));
}

export function problemi() {
    const file = elenco(),
        nomi = new Set(file);
    for (const f of file) nomi.add('*/' + path.posix.basename(f));
    for (const f of file) for (let d = path.posix.dirname(f); d !== '.'; d = path.posix.dirname(d)) nomi.add(d);
    return file
        .filter(f => /\.(md|js|mjs|py|yml)$/.test(f) && !ESCLUSI.test(f))
        .flatMap(f =>
            mancanti(f, fs.readFileSync(path.join(radice, f), 'utf8'), p => nomi.has(p)).map(p => `${f} cita ${p}`)
        );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const trovati = problemi();
    trovati.forEach(p => console.error('✖ ' + p));
    console.log(trovati.length ? `${trovati.length} riferimenti sbagliati` : 'Ogni file nominato esiste');
    process.exitCode = trovati.length ? 1 : 0;
}
