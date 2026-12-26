/** Che cosa è successo in un passo, in una frase: quale nome è cambiato, che cosa restituisce una funzione, dove ci si è
 * fermati. */
const valore = (v, oggetti) => {
    if (!('id' in v)) return v.s;
    const o = oggetti[v.id];
    if (o.tipo === 'dizionario') return `{${o.v.map(([k, x]) => `${k}: ${valore(x, oggetti)}`).join(', ')}}`;
    const [apri, chiudi] = o.tipo === 'lista' ? '[]' : '()';
    return apri + o.v.map(x => valore(x, oggetti)).join(', ') + chiudi;
};
const breve = s => (s.length > 60 ? s.slice(0, 59) + '…' : s);

/** I nomi della funzione attiva il cui valore è diverso da prima. */
function cambiati(p, prima) {
    const qui = p.cornici.at(-1),
        era = prima.cornici.length === p.cornici.length ? new Map(prima.cornici.at(-1).variabili) : null;
    if (!era) return null;
    return qui.variabili.flatMap(([n, v]) => {
        const nuovo = breve(valore(v, p.oggetti));
        return era.has(n) && breve(valore(era.get(n), prima.oggetti)) === nuovo ? [] : [`${n} = ${nuovo}`];
    });
}
export function racconta(corsa, i, invariante) {
    const p = corsa.passi[i],
        prima = corsa.passi[i - 1];
    if (p.guasto) return `Il programma si ferma alla riga ${corsa.guasto.riga}: ${corsa.guasto.motivo}.`;
    if ('ritorno' in p) return `${p.cornici.at(-1).nome} finisce e restituisce ${breve(valore(p.ritorno, p.oggetti))}.`;
    if (p.vale === true) return `La proprietà promessa è vera: ${invariante.testo}`;
    if (p.vale === false) return `La proprietà promessa è falsa: ${invariante.testo}`;
    if (p.riga === null) return 'Il programma è finito: nessuna riga resta da eseguire.';
    if (!prima) return 'La riga in evidenza è la prossima ad agire. Prevedi che cosa cambierà, poi vai avanti.';
    if (p.cornici.length > prima.cornici.length)
        return `Comincia una chiamata di ${p.cornici.at(-1).nome}: i suoi nomi vivono in uno spazio nuovo.`;
    const C = cambiati(p, prima);
    if (C?.length) return `Adesso ${C.join(', ')}.`;
    if (p.uscita !== prima.uscita) return 'La riga ha scritto a video, e nessun nome è cambiato.';
    if ('ritorno' in prima) return 'Si torna a chi aveva chiamato, con il valore appena ottenuto.';
    return 'Nessun nome è cambiato: si è scelta la strada da seguire.';
}
