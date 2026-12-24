// Il codice delle lezioni di frontiera (3.3.0) si esegue davvero, in Python e in C++, nelle due lingue: ciò che stampa è
// ciò che la lezione scrive sotto «Uscita».
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const cartelle = ['content/frontiera/lezioni', 'lingue/en/contenuti/frontiera/lezioni'].map(
    c => new URL('../../' + c + '/', import.meta.url)
);
const programmi = cartelle.flatMap(c =>
    fs
        .readdirSync(c)
        .filter(f => f.endsWith('.md'))
        .flatMap(f =>
            [...fs.readFileSync(new URL(f, c), 'utf8').matchAll(/^```(python|cpp)[^\n]*\n([\s\S]*?)^```$/gm)].map(
                (m, i) => {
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
                }
            )
        )
);
const c = (nome, ...args) => spawnSync(nome, args, { encoding: 'utf8', timeout: 60000 }),
    haPython = c('python3', '--version').status === 0,
    haCpp = c('g++', '--version').status === 0;
const righe = s => s.replace(/[ \t]+$/gm, '').trimEnd();
test('ogni programma in Python stampa ciò che la lezione dichiara', { skip: !haPython }, () => {
    for (const p of programmi.filter(p => p.lingua === 'python')) {
        assert.ok(p.uscita, p.nome + ': manca l’uscita');
        const r = spawnSync('python3', ['-I', '-'], { input: p.codice, encoding: 'utf8', timeout: 60000 });
        assert.equal(r.status, 0, p.nome + '\n' + r.stderr);
        assert.equal(righe(r.stdout), righe(p.uscita), p.nome);
    }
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
test('le due lingue hanno gli stessi programmi', () => {
    const conta = it =>
        programmi
            .filter(p => p.it === it)
            .map(p => p.file + p.i + p.lingua)
            .sort();
    assert.deepEqual(conta(false), conta(true));
});
