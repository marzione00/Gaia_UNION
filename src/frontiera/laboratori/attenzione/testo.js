/** Il testo su cui si contano le parole: ventotto lezioni di statistica, una per capoverso. Le prime ventiquattro servono a
 * imparare, le ultime quattro restano da parte come testo nuovo. */
const DOVE = 'content/frontiera/testi/statistica.md';
let pronto = null,
    guasto = false,
    attesa = null;

/** Il testo già diviso, oppure null mentre arriva: in quel caso `poi` viene chiamata quando c'è, o quando manca. */
export function testo(poi) {
    if (pronto) return pronto;
    attesa ??= fetch(DOVE)
        .then(r => (r.ok ? r.text() : Promise.reject(Error(DOVE))))
        .then(t => (pronto = dividi(t)))
        .catch(() => {
            guasto = true;
        });
    attesa.then(poi);
    return null;
}
export const dividi = t => {
    const lezioni = t.trim().split('\n\n');
    return { visto: lezioni.slice(0, 24).join(' '), nuovo: lezioni.slice(24).join(' ') };
};
/** Che cosa dire finché il testo manca. */
export const aspetta = () => ({
    figura: null,
    frase: guasto ? 'Il testo non è arrivato: ricarica la pagina per riprovare.' : 'Il testo sta arrivando.'
});
