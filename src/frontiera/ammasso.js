/** L'ammasso di GAIA (3.2.0): dalla galassia sola a molte galassie. La prima resta quella del catalogo
 * (content/catalogue.json), con i suoi pianeti; le altre, della frontiera, hanno stazioni con quattro lezioni ciascuna e
 * vivono in content/frontiera/index.json. Una stazione senza lezioni esiste nel registro e resta fuori dalle pagine. */
export const PRIMA = 'gaia';
export const PASSI_LEZIONE = ['Intuizione', 'Formalismo', 'Metodo', 'Applicazioni'];
export function creaAmmasso(registro, moduli = []) {
    if (registro?.version !== 1 || !Array.isArray(registro.galassie))
        throw Error('Registro della frontiera non valido');
    const stazioni = [],
        lezioni = [],
        per = new Map(),
        galassie = registro.galassie.map(g => ({ ...g, frontiera: true }));
    for (const g of galassie)
        for (const s of g.settori)
            for (const u of s.stazioni) {
                if (per.has(u.id)) throw Error('Stazione ripetuta: ' + u.id);
                const v = { ...u, galassia: g.id, settore: s.nome, posto: stazioni.length };
                stazioni.push(v);
                per.set(u.id, v);
                for (const l of u.lezioni) lezioni.push({ ...l, unit: l.id, stazione: u.id, galassia: g.id });
            }
    const mondi = new Set(moduli.map(m => m.id)),
        galassia = id => galassie.find(g => g.id === id) || null;
    return {
        galassie,
        stazioni,
        lezioni,
        galassia,
        /** L'elenco intero, con la prima galassia in testa. */
        tutte: [{ id: PRIMA, frontiera: false, unita: moduli.length }, ...galassie],
        stazione: id => per.get(id) || null,
        lezione: id => lezioni.find(l => l.id === id) || null,
        /** La galassia di un'unità del catalogo, di una stazione o di una lezione; `null` quando il nome è ignoto. */
        galassiaDi: id =>
            mondi.has(id) ? PRIMA : per.get(id)?.galassia || lezioni.find(l => l.id === id)?.galassia || null,
        pronte: id => stazioni.filter(s => s.lezioni.length && (!id || s.galassia === id))
    };
}
/** L'indirizzo di un posto della frontiera, uguale nel sito 3D e nella versione leggera, e la sua lettura. Un posto è una
 * lezione con la sezione, un laboratorio, l'elenco di tutto (`vista: 'elenco'`), una galassia con l'eventuale stazione
 * scelta; senza nulla è l'ammasso, che nella versione leggera coincide con l'elenco (3.4.0). */
const VOCI = [
    ['lezione', 'lezione'],
    ['sezione', 's'],
    ['lab', 'lab'],
    ['vista', 'vista'],
    ['galassia', 'galassia'],
    ['stazione', 'stazione']
];
/** Le voci che contano, nell'ordine in cui si escludono: una lezione vince su tutto il resto. */
export function luogo({
    lab = null,
    lezione = null,
    sezione = null,
    vista = null,
    galassia = null,
    stazione = null
} = {}) {
    if (lezione) return sezione ? { lezione, sezione } : { lezione };
    if (lab) return { lab };
    if (vista === 'elenco') return { vista };
    return galassia ? (stazione ? { galassia, stazione } : { galassia }) : {};
}
export function indirizzo(dove = {}) {
    const l = luogo(dove),
        q = VOCI.filter(([k]) => l[k])
            .map(([k, n]) => n + '=' + l[k])
            .join('&');
    return '#/frontiera' + (q ? '?' + q : '');
}
export function leggiIndirizzo(q) {
    return Object.fromEntries(
        VOCI.map(([k, n]) => {
            const x = q.get(n);
            return [k, x && /^[\w-]{1,80}$/.test(x) ? x : null];
        })
    );
}
