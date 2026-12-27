// Dove una formula troppo larga può andare a capo: prima di una relazione, mai dentro parentesi, graffe o ambienti.
import test from 'node:test';
import assert from 'node:assert/strict';
import { pezzi } from '../../src/book/a-capo.js';

const [AFFIANCATE, RELAZIONI, VOCI, SOMME] = [0, 1, 2, 3];

test('una catena di uguaglianze si divide prima di ogni relazione', () => {
    assert.deepEqual(pezzi(String.raw`A=\int_0^1f\,dx\approx7\le b`, RELAZIONI), [
        'A',
        String.raw`=\int_0^1f\,dx`,
        String.raw`\approx7`,
        String.raw`\le b`
    ]);
    assert.deepEqual(pezzi(String.raw`x\leftarrow x-g\Longrightarrow y`, RELAZIONI), [
        'x',
        String.raw`\leftarrow x-g`,
        String.raw`\Longrightarrow y`
    ]);
    assert.deepEqual(pezzi('=I-2a+M', RELAZIONI), ['=I-2a+M'], 'un segno in testa è già l’inizio');
});

test('parentesi, graffe, ambienti e delimitatori che crescono restano interi', () => {
    for (const t of [
        String.raw`\iint_{x=1}f(x=2)`,
        String.raw`\left(a=b\right)`,
        String.raw`\left\{a=b\right\}`,
        String.raw`\begin{pmatrix}a=1&2\end{pmatrix}`,
        String.raw`[a=b)`
    ])
        assert.deepEqual(pezzi(t, RELAZIONI), [t]);
    assert.deepEqual(pezzi(String.raw`a=\left[f\right]_0^1=c`, RELAZIONI), [
        'a',
        String.raw`=\left[f\right]_0^1`,
        '=c'
    ]);
});

test('le formule affiancate si separano, e una somma lunga continua con il suo segno', () => {
    assert.deepEqual(pezzi(String.raw`a=1\qquad b_{x\qquad y}`, AFFIANCATE), ['a=1', String.raw`b_{x\qquad y}`]);
    assert.deepEqual(pezzi(String.raw`u=1,\quad v=2`, AFFIANCATE), ['u=1,', 'v=2']);
    assert.deepEqual(pezzi('=I_G-2a+M(a-b)', SOMME), ['=I_G', '{}-2a', '{}+M(a-b)']);
    assert.deepEqual(pezzi('-1+x', SOMME), ['-1', '{}+x'], 'un segno meno iniziale appartiene al numero');
});

test('un elenco si divide fra le voci, e nessun pezzo finisce con una barra che nasconderebbe il dollaro', () => {
    assert.deepEqual(pezzi(String.raw`3{,}5;\ -1{,}5;\ 0`, VOCI), ['3{,}5;', '-1{,}5;', '0']);
    assert.deepEqual(pezzi(String.raw`x>0\ \Rightarrow\ y`, RELAZIONI), ['x', '>0', String.raw`\Rightarrow\ y`]);
    assert.deepEqual(pezzi(String.raw`3;\ -1;\ -2`, SOMME), ['3;', String.raw`{}-1;`, '{}-2']);
    assert.deepEqual(pezzi(String.raw`a\, b`, VOCI), [String.raw`a\, b`]);
});
