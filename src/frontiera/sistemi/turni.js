/** Un processore e molti processi (3.9.0): chi lavora in ogni istante, secondo quattro regole. I tempi sono interi. */

/** Chi scegliere fra i pronti. Chi arriva prima, poi chi viene prima nell'elenco, vince a parità. */
const REGOLE = {
    arrivo: pronti => pronti[0],
    breve: pronti => pronti.reduce((m, p) => (p.durata < m.durata ? p : m)),
    resto: pronti => pronti.reduce((m, p) => (p.resta < m.resta ? p : m)),
    giro: pronti => pronti[0]
};
export const POLITICHE = Object.keys(REGOLE);

/** Pianifica i processi `{ nome, arrivo, durata }`. Con `giro` ognuno lavora al più `quanto` e torna in fondo alla fila;
 * con `resto` chi arriva con meno lavoro davanti prende il posto. `cambio` è il tempo perso a ogni avvicendamento. */
export function pianifica(processi, { politica = 'arrivo', quanto = 2, cambio = 0 } = {}) {
    const P = processi.map((p, ordine) => ({ ...p, ordine, resta: p.durata, inizio: null, fine: null })),
        attesi = [...P].sort((a, b) => a.arrivo - b.arrivo || a.ordine - b.ordine),
        tratti = [];
    let t = 0,
        fila = [],
        ultimo = null;
    const arriva = fino => {
        while (attesi.length && attesi[0].arrivo <= fino) fila.push(attesi.shift());
    };
    arriva(0);
    while (fila.length || attesi.length) {
        if (!fila.length) {
            tratti.push({ nome: null, da: t, a: attesi[0].arrivo, fila: [] });
            t = attesi[0].arrivo;
            arriva(t);
            ultimo = null;
        }
        const p = REGOLE[politica](fila);
        fila = fila.filter(x => x !== p);
        if (cambio && ultimo && ultimo !== p) {
            tratti.push({ nome: '', da: t, a: t + cambio, fila: [p, ...fila].map(x => x.nome) });
            t += cambio;
            arriva(t);
        }
        p.inizio ??= t;
        const prossimo = attesi[0]?.arrivo ?? Infinity,
            lavoro =
                politica === 'giro'
                    ? Math.min(quanto, p.resta)
                    : politica === 'resto'
                      ? Math.min(p.resta, prossimo - t)
                      : p.resta,
            precedente = tratti.at(-1);
        // due tratti di fila dello stesso processo sono uno solo, a meno che sia scaduto il suo turno
        if (politica === 'resto' && precedente?.nome === p.nome && precedente.a === t) precedente.a = t + lavoro;
        else tratti.push({ nome: p.nome, da: t, a: t + lavoro, fila: fila.map(x => x.nome) });
        t += lavoro;
        p.resta -= lavoro;
        arriva(t);
        if (p.resta) politica === 'giro' ? fila.push(p) : fila.unshift(p);
        else p.fine = t;
        ultimo = p;
    }
    const esiti = P.map(({ nome, arrivo, durata, inizio, fine }) => ({
            nome,
            arrivo,
            durata,
            inizio,
            fine,
            giro: fine - arrivo,
            attesa: fine - arrivo - durata,
            risposta: inizio - arrivo
        })),
        media = campo => esiti.reduce((s, e) => s + e[campo], 0) / esiti.length;
    return {
        tratti,
        esiti,
        medie: { giro: media('giro'), attesa: media('attesa'), risposta: media('risposta') },
        cambi: tratti.filter((x, k) => k && x.nome && tratti[k - 1].nome !== null && tratti[k - 1].nome !== x.nome)
            .length,
        fine: t
    };
}
