/** Un frammento in assembly x86-64, sintassi Intel, eseguito dal processore vero (3.9.0): serve da metro per il motore
 * `src/frontiera/sistemi/processore.js`. Vuole gcc su una macchina x86-64; altrove `haNativo` è falso. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const REGISTRI = 'rax rbx rcx rdx rsi rdi rbp r8 r9 r10 r11 r12 r13 r14 r15'.split(' '),
    SALVATI = ['rbx', 'rbp', 'r12', 'r13', 'r14', 'r15'];
export const haNativo =
    process.arch === 'x64' && process.platform === 'linux' && spawnSync('gcc', ['-no-pie', '--version']).status === 0;

const AVVIO = `
.intel_syntax noprefix
.bss
gaia_dove: .skip 8
gaia_a: .skip 8
.text
.globl gaia_avvia
gaia_avvia:
${SALVATI.map(r => `push ${r}`).join('\n')}
sub rsp, 8
mov [rip + gaia_dove], rdi
mov rax, rdi
${REGISTRI.slice(1)
    .map((r, k) => `mov ${r}, [rax + ${8 * (k + 1)}]`)
    .join('\n')}
mov rax, [rax]
call gaia_prova
mov [rip + gaia_a], rax
mov rax, [rip + gaia_dove]
pushfq
pop qword ptr [rax + 120]
${REGISTRI.slice(1)
    .map((r, k) => `mov [rax + ${8 * (k + 1)}], ${r}`)
    .join('\n')}
mov rbx, [rip + gaia_a]
mov [rax], rbx
add rsp, 8
${SALVATI.toReversed()
    .map(r => `pop ${r}`)
    .join('\n')}
ret
`;
const PRINCIPALE = `#include <stdio.h>
#include <stdlib.h>
void gaia_avvia(unsigned long *);
int main(int n, char **v) {
    unsigned long r[16] = {0};
    for (int k = 1; k < n && k < 16; k++) r[k - 1] = strtoull(v[k], 0, 10);
    gaia_avvia(r);
    for (int k = 0; k < 16; k++) printf("%lu\\n", r[k]);
}`;

/** Esegue il frammento e restituisce i registri e i segnalatori. I puntatori dipendono dalla macchina: si confronta il
 * resto. */
export function nativo(testo, registri = {}) {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gaia-asm-'));
    try {
        const file = n => path.join(d, n);
        fs.writeFileSync(file('p.s'), `${AVVIO}\ngaia_prova:\n${testo.replaceAll(/;.*$/gm, '')}\nret\n`);
        fs.writeFileSync(file('m.c'), PRINCIPALE);
        const k = spawnSync('gcc', ['-no-pie', '-O0', '-o', file('p'), file('m.c'), file('p.s')], { encoding: 'utf8' });
        if (k.status) throw new Error(k.stderr);
        const x = spawnSync(
            file('p'),
            REGISTRI.map(r => BigInt.asUintN(64, BigInt(registri[r] ?? 0)).toString()),
            { encoding: 'utf8' }
        );
        if (x.status !== 0) throw new Error(`si ferma con ${x.status ?? x.signal}`);
        const v = x.stdout.trim().split('\n').slice(-16).map(BigInt),
            f = v[15],
            bit = k => Boolean((f >> BigInt(k)) & 1n);
        return {
            r: Object.fromEntries(REGISTRI.map((r, k) => [r, v[k]])),
            f: { CF: bit(0), ZF: bit(6), SF: bit(7), OF: bit(11) },
            uscita: x.stdout.split('\n').slice(0, -17).join('\n')
        };
    } finally {
        fs.rmSync(d, { recursive: true, force: true });
    }
}
