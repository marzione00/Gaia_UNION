/** L'ammasso di GAIA (3.2.0): dalla galassia sola a molte galassie. La prima resta quella del catalogo
 * (content/catalogue.json), con i suoi pianeti; le altre, della frontiera, hanno stazioni con quattro lezioni ciascuna e
 * vivono in content/frontiera/index.json. Una stazione senza lezioni esiste nel registro e resta fuori dalle pagine. */
export const PRIMA = 'gaia';
export const PASSI_LEZIONE = ['Intuizione', 'Formalismo', 'Metodo', 'Applicazioni'];
export function creaAmmasso(registro, moduli = []) {
    if (registro?.version !== 1 || !Array.isArray(registro.galassie)) throw Error('Registro della frontiera non valido');
    const stazioni = [], lezioni = [], per = new Map(), galassie = registro.galassie.map(g => ({ ...g, frontiera: true }));
    for (const g of galassie) for (const s of g.settori) for (const u of s.stazioni) {
        if (per.has(u.id)) throw Error('Stazione ripetuta: ' + u.id);
        const v = { ...u, galassia: g.id, settore: s.nome, posto: stazioni.length }; stazioni.push(v); per.set(u.id, v);
        for (const l of u.lezioni) lezioni.push({ ...l, unit: l.id, stazione: u.id, galassia: g.id });
    }
    const mondi = new Set(moduli.map(m => m.id)), galassia = id => galassie.find(g => g.id === id) || null;
    return {
        galassie, stazioni, lezioni, galassia,
        /** L'elenco intero, con la prima galassia in testa. */
        tutte: [{ id: PRIMA, frontiera: false, unita: moduli.length }, ...galassie],
        stazione: id => per.get(id) || null,
        lezione: id => lezioni.find(l => l.id === id) || null,
        /** La galassia di un'unità del catalogo, di una stazione o di una lezione; `null` quando il nome è ignoto. */
        galassiaDi: id => mondi.has(id) ? PRIMA : per.get(id)?.galassia || lezioni.find(l => l.id === id)?.galassia || null,
        pronte: id => stazioni.filter(s => s.lezioni.length && (!id || s.galassia === id))
    };
}
/** L'indirizzo di un posto della frontiera, uguale nel sito 3D e nella versione leggera, e la sua lettura. */
export function indirizzo({ lab = null, lezione = null, sezione = null } = {}) { return '#/frontiera' + (lab ? '?lab=' + lab : lezione ? '?lezione=' + lezione + (sezione ? '&s=' + sezione : '') : ''); }
export function leggiIndirizzo(q) { const v = k => { const x = q.get(k); return x && /^[\w-]{1,80}$/.test(x) ? x : null; }; return { lab: v('lab'), lezione: v('lezione'), sezione: v('s') }; }
