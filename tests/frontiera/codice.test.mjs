// Il codice delle lezioni di frontiera (3.3.0) si esegue davvero, nelle due lingue: Python e C++ con i loro strumenti, SQL con
// SQLite, assembly con il motore del laboratorio e con il processore della macchina, Qiskit e Q# con i loro simulatori. Ciò
// che stampa è ciò che la lezione scrive sotto «Uscita».
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { registriDi, stampa } from '../../tools/lezioni/esegui_asm.mjs';
import { haNativo, nativo } from './aiuti-asm.mjs';
const cartelle = ['content/frontiera/lezioni', 'lingue/en/contenuti/frontiera/lezioni'].map(
    c => new URL('../../' + c + '/', import.meta.url)
);
const programmi = cartelle.flatMap(c =>
    fs
        .readdirSync(c)
        .filter(f => f.endsWith('.md'))
        .flatMap(f =>
            [
                ...fs
                    .readFileSync(new URL(f, c), 'utf8')
                    .matchAll(/^```(python|qiskit|qsharp|cpp|asm|sql)[^\n]*\n([\s\S]*?)^```$/gm)
            ].map((m, i) => {
                const [codice, uscita] = m[2].split(/^>>> uscita\s*\n/m);
                return {
                    nome: `${c.pathname.includes('/en/') ? 'en' : 'it'} ${f} ${i + 1}`,
                    file: f,
                    i,
                    it: !c.pathname.includes('/en/'),
                    lingua: m[1],
                    codice,
                    uscita
                };
            })
        )
);
const c = (nome, ...args) => spawnSync(nome, args, { encoding: 'utf8', timeout: 60000 }),
    haPython = c('python3', '--version').status === 0,
    haCpp = c('g++', '--version').status === 0,
    // si guarda se il pacchetto c'è, senza caricarlo
    ha = nome =>
        c('python3', '-c', `import sys, importlib.util as u; sys.exit(u.find_spec("${nome}") is None)`).status === 0,
    haNumpy = ha('numpy'),
    haQiskit = ha('qiskit'),
    haQsharp = ha('qdk');
const righe = s => s.replace(/[ \t]+$/gm, '').trimEnd();
const conNumpy = p => /^(import|from) numpy\b/m.test(p.codice);
/** I programmi in Python girano isolati, con la sola libreria di base. Quelli con numpy e con Qiskit vedono anche i pacchetti
 * installati per un utente solo, dove pip li mette quando la cartella di sistema è protetta. */
function provaPython(scelti, pacchetti = false) {
    const come = pacchetti ? ['-E', '-P', '-'] : ['-I', '-'];
    for (const p of programmi.filter(scelti)) {
        assert.ok(p.uscita, p.nome + ': manca l’uscita');
        const r = spawnSync('python3', come, { input: p.codice, encoding: 'utf8', timeout: 60000 });
        assert.equal(r.status, 0, p.nome + '\n' + r.stderr);
        assert.equal(righe(r.stdout), righe(p.uscita), p.nome);
    }
}
test('ogni programma in Python stampa ciò che la lezione dichiara', { skip: !haPython }, () =>
    provaPython(p => p.lingua === 'python' && !conNumpy(p))
);
test('ogni programma con numpy stampa ciò che la lezione dichiara', { skip: !haNumpy }, () =>
    provaPython(p => p.lingua === 'python' && conNumpy(p), true)
);
test('ogni programma con Qiskit stampa ciò che la lezione dichiara', { skip: !haQiskit }, () =>
    provaPython(p => p.lingua === 'qiskit', true)
);
test('chi carica Qiskit lo dice nel nome del linguaggio', () => {
    const muti = programmi.filter(p => p.lingua === 'python' && /^(import|from) qiskit\b/m.test(p.codice));
    assert.deepEqual(
        muti.map(p => p.nome),
        []
    );
});
test('ogni programma in Q# scrive ciò che la lezione dichiara', { skip: !haQsharp }, () => {
    const miei = programmi.filter(p => p.lingua === 'qsharp'),
        r = spawnSync('python3', ['tools/lezioni/esegui_qsharp.py'], {
            input: JSON.stringify(miei.map(p => p.codice)),
            encoding: 'utf8',
            timeout: 120000,
            cwd: new URL('../../', import.meta.url)
        });
    assert.equal(r.status, 0, r.stderr);
    JSON.parse(r.stdout).forEach((uscita, k) => assert.equal(righe(uscita), righe(miei[k].uscita ?? ''), miei[k].nome));
});
test('ogni programma in C++ si compila senza avvisi e stampa ciò che la lezione dichiara', { skip: !haCpp }, () => {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gaia-cpp-'));
    try {
        for (const p of programmi.filter(p => p.lingua === 'cpp')) {
            assert.ok(p.uscita, p.nome + ': manca l’uscita');
            const s = path.join(d, 'p.cpp'),
                x = path.join(d, 'p');
            fs.writeFileSync(s, p.codice);
            const k = c('g++', '-std=c++17', '-Wall', '-Wextra', '-o', x, s);
            assert.equal(k.status, 0, p.nome + '\n' + k.stderr);
            assert.equal(k.stderr, '', p.nome);
            const r = c(x);
            assert.equal(r.status, 0, p.nome);
            assert.equal(righe(r.stdout), righe(p.uscita), p.nome);
        }
    } finally {
        fs.rmSync(d, { recursive: true, force: true });
    }
});
test('ogni programma in assembly dà ciò che la lezione dichiara, nel laboratorio e sul processore vero', () => {
    for (const p of programmi.filter(p => p.lingua === 'asm')) {
        assert.ok(p.uscita, p.nome + ': manca l’uscita');
        assert.equal(righe(stampa(p.codice)), righe(p.uscita), p.nome);
        if (!haNativo) continue;
        const vero = nativo(p.codice, registriDi(p.codice)),
            rax = `rax = ${BigInt.asIntN(64, vero.r.rax)}`;
        assert.equal(righe(vero.uscita ? `${vero.uscita}\n${rax}` : rax), righe(p.uscita), `${p.nome}, sul processore`);
    }
});
test('ogni blocco in SQL dà le righe che la lezione dichiara', { skip: !haPython }, () => {
    const sql = programmi.filter(p => p.lingua === 'sql');
    for (const chiave of new Set(sql.map(p => p.file + p.it))) {
        const miei = sql.filter(p => p.file + p.it === chiave),
            r = spawnSync('python3', ['tools/lezioni/esegui_sql.py'], {
                input: JSON.stringify(miei.map(p => p.codice)),
                encoding: 'utf8',
                timeout: 60000,
                cwd: new URL('../../', import.meta.url)
            });
        assert.equal(r.status, 0, r.stderr);
        JSON.parse(r.stdout).forEach((stampe, k) => assert.equal(righe(stampe), righe(miei[k].uscita), miei[k].nome));
    }
});
test('le due lingue hanno gli stessi programmi', () => {
    const conta = it =>
        programmi
            .filter(p => p.it === it)
            .map(p => p.file + p.i + p.lingua)
            .sort();
    assert.deepEqual(conta(false), conta(true));
});
