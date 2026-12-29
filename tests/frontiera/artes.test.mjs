// I rimandi alle Artes (3.23.0): il registro nasce dai suoi sorgenti, ogni rimando porta a una pagina dell'indice, i
// riquadri si scrivono con titolo, opera e lingua.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Artes, posto } from '../../src/artes.js';
import { creaAmmasso } from '../../src/frontiera/ammasso.js';
import { leggiRimandi, testi } from '../../tools/artes/rimandi.mjs';
const leggi = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8'),
    json = p => JSON.parse(leggi(p));
const registro = json('content/artes/registro.json'),
    inglese = json('lingue/en/contenuti/artes/registro.json'),
    indice = json('sources/artes/indice.json'),
    unita = json('content/catalogue.json').modules,
    A = creaAmmasso(json('content/frontiera/index.json'), unita),
    CASA = 'https://marzione00.github.io/';

test('il registro e il suo dizionario sono quelli dei sorgenti: node tools/artes/rimandi.mjs', () => {
    for (const [file, t] of Object.entries(testi())) assert.equal(leggi(file), t, file);
});
test('i rimandi partono da stazioni e unità che esistono, da uno a quattro per luogo', () => {
    const luoghi = new Set([...A.stazioni.map(s => s.id), ...unita.map(m => m.id)]);
    for (const [luogo, voci] of Object.entries(registro.rimandi)) {
        assert.ok(luoghi.has(luogo), luogo);
        assert.ok(voci.length >= 1 && voci.length <= 4, luogo);
        assert.equal(new Set(voci.map(v => v.indirizzo)).size, voci.length, luogo);
    }
    assert.throws(() => leggiRimandi('qubit: a/1, a/2, a/3, a/4, a/5'), /più di 4/);
    assert.throws(() => leggiRimandi('qubit: a/1, a/1'), /ripetuto/);
    assert.throws(() => leggiRimandi('qubit: a/1\nqubit: a/2'), /due volte/);
});
test('le galassie che le Artes trattano per intero hanno un rimando in ogni stazione', () => {
    for (const s of A.stazioni.filter(x => ['quantum', 'cybersecurity', 'informatica', 'dati'].includes(x.galassia)))
        assert.ok(registro.rimandi[s.id], s.id);
    for (const g of A.galassie)
        assert.ok(
            registro.opere.some(o => o.galassia === g.id),
            g.id
        );
});
test('ogni opera è nell’indice e ogni indirizzo ha la sua versione inglese', () => {
    assert.deepEqual(registro.opere.map(o => o.id).sort(), Object.keys(indice).sort());
    const per = new Map(registro.opere.map(o => [o.id, o]));
    for (const { opera, titolo, indirizzo } of Object.values(registro.rimandi).flat()) {
        assert.ok(indirizzo.startsWith(`${CASA}${indice[opera].repo}/`), indirizzo);
        assert.ok(titolo in inglese && indirizzo in inglese, titolo);
        // Un'opera in due lingue si apre nella lingua di chi legge; le altre dichiarano la loro.
        if (per.get(opera).lingua === 'it-en') assert.match(inglese[indirizzo], /\/en\/|_en\.pdf$/);
        else assert.equal(inglese[indirizzo], null);
    }
});
test('nelle lezioni i collegamenti alle Artes aprono il laboratorio giusto, ciascuno nella sua lingua', () => {
    let n = 0;
    for (const [cartella, forma] of [
        ['content/frontiera/lezioni', /^Ars_\w+\/lab\.html\?(linguaggio|modulo)=\w+$/],
        ['lingue/en/contenuti/frontiera/lezioni', /^Ars_\w+\/en\/lab\.html\?(language|module)=\w+$/]
    ])
        for (const f of fs.readdirSync(new URL('../../' + cartella, import.meta.url)))
            for (const [, resto] of leggi(cartella + '/' + f).matchAll(
                /https:\/\/marzione00\.github\.io\/([^)\s]*)/g
            )) {
                n++;
                assert.match(resto, forma, f);
                assert.ok(
                    Object.values(indice).some(o => resto.startsWith(o.repo + '/')),
                    resto
                );
            }
    assert.ok(n >= 20, String(n));
});
test('un riquadro porta titolo, opera, lingua e formato; un luogo senza rimandi resta vuoto', () => {
    const artes = new Artes(registro),
        cache = artes.scrivi('luogo', 'memoria-e-cache');
    assert.match(cache, /<h3>Continua nelle Artes<\/h3>/);
    assert.match(cache, /<strong>La cache<\/strong><small>Ars Cyberspatii Custodiendi<\/small>/);
    assert.equal(cache.match(/target="_blank" rel="noopener"/g).length, registro.rimandi['memoria-e-cache'].length);
    assert.match(artes.scrivi('luogo', 'formula-di-taylor'), /<strong lang="en">.+Lectiones · in inglese<\/small>/);
    assert.match(artes.scrivi('attesa', 'curve-ellittiche'), /Nel frattempo, nelle Artes/);
    assert.match(artes.scrivi('galassia', 'cybersecurity'), /Ars Cyberspatii Custodiendi/);
    assert.equal(artes.scrivi('opere', '').match(/<li>/g).length, registro.opere.length);
    assert.equal(artes.scrivi('luogo', 'successioni-e-serie-numeriche'), '');
    const pdf = { opera: 'lectiones', titolo: 'Shor', indirizzo: CASA + 'x_en.pdf' };
    assert.match(artes.pagina(pdf), /Lectiones · PDF<\/small>/);
    // Prima che il registro arrivi, la pagina tiene il posto vuoto.
    assert.equal(posto('luogo', 'qubit'), '<div data-artes="luogo:qubit"></div>');
});
