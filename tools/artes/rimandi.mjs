/** Dai rimandi scritti a mano (sources/artes/rimandi.txt) al registro che il sito legge, content/artes/registro.json, e al suo
 * dizionario inglese, lingue/en/contenuti/artes/registro.json. Titoli e indirizzi vengono da sources/artes/indice.json: un rimando a
 * una pagina che non esiste ferma la costruzione. Uso: node tools/artes/rimandi.mjs */
import fs from 'node:fs';
import path from 'node:path';

const radice = path.resolve(import.meta.dirname, '../..'),
    fonte = n => fs.readFileSync(path.join(radice, 'sources/artes', n), 'utf8'),
    CASA = 'https://marzione00.github.io/',
    MASSIMO = 4;
export const USCITE = {
    registro: 'content/artes/registro.json',
    dizionario: 'lingue/en/contenuti/artes/registro.json'
};

/** Le righe «luogo: opera/pagina, opera/pagina»; `#` apre un commento. */
export function leggiRimandi(testo) {
    const out = {};
    for (const riga of testo.split('\n')) {
        if (!riga.trim() || riga.startsWith('#')) continue;
        const [, luogo, voci] = riga.match(/^([\w-]+): (.+)$/) || [];
        if (!luogo) throw Error(`Riga da rivedere: «${riga}»`);
        if (out[luogo]) throw Error(`${luogo} compare due volte`);
        out[luogo] = voci.split(', ').map(v => [v.slice(0, v.indexOf('/')), v.slice(v.indexOf('/') + 1)]);
        if (out[luogo].length > MASSIMO) throw Error(`${luogo}: più di ${MASSIMO} rimandi`);
        if (new Set(voci.split(', ')).size !== out[luogo].length) throw Error(`${luogo}: un rimando è ripetuto`);
    }
    return out;
}

export function costruisci() {
    const indice = JSON.parse(fonte('indice.json')),
        opere = JSON.parse(fonte('opere.json')),
        inglese = {};
    /** Un testo italiano ha una sola versione inglese; `null` lo lascia com'è. */
    const voce = (it, en = it) => {
        const v = it === en ? null : en;
        if (it in inglese && inglese[it] !== v) throw Error(`«${it}» ha due traduzioni: ${inglese[it]}, ${v}`);
        inglese[it] = v;
        return it;
    };
    const registro = {
        opere: Object.entries(opere).map(([id, o]) => {
            const base = `${CASA}${indice[id].repo}/`;
            return {
                id,
                nome: voce(o.nome),
                testo: voce(o.it, o.en),
                indirizzo: voce(base, o.lingua === 'it-en' && id !== 'lectiones' ? base + 'en/' : base),
                lingua: o.lingua,
                galassia: o.galassia
            };
        }),
        rimandi: Object.fromEntries(
            Object.entries(leggiRimandi(fonte('rimandi.txt'))).map(([luogo, voci]) => [
                luogo,
                voci.map(([opera, pagina]) => {
                    const p = indice[opera]?.pagine[pagina];
                    if (!p) throw Error(`${luogo}: ${opera}/${pagina} non è nell'indice delle Artes`);
                    const base = `${CASA}${indice[opera].repo}/`,
                        [titolo, indirizzo, title = titolo, address = indirizzo] = p;
                    return { opera, titolo: voce(titolo, title), indirizzo: voce(base + indirizzo, base + address) };
                })
            ])
        )
    };
    return { registro, inglese };
}
const scritto = o => JSON.stringify(o, null, 1) + '\n';
export const testi = () => {
    const { registro, inglese } = costruisci();
    return { [USCITE.registro]: scritto(registro), [USCITE.dizionario]: scritto(inglese) };
};

if (import.meta.filename === path.resolve(process.argv[1] || '')) {
    for (const [file, t] of Object.entries(testi())) fs.writeFileSync(path.join(radice, file), t);
    const { registro } = costruisci();
    console.log(
        `${registro.opere.length} opere, ${Object.keys(registro.rimandi).length} luoghi, ${Object.values(registro.rimandi).flat().length} rimandi`
    );
}
