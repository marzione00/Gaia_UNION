// Le prove fuori dalla console (2.7.0): l'indirizzo di una prova, l'impronta dei suoi quesiti e la loro forma in HTML. Gli
// stessi ambito, seme e lunghezza danno gli stessi quesiti nella console, nella pagina leggera e nei fogli stampati.
import { escapeHtml } from '../book/markdown.js';
import { parola } from '../lingua.js';
import { svg } from '../quiz/figura.js';
import { seedOf } from '../quiz/modelli.js';
import { html } from '../ui/html.js';

/** Un testo dei quesiti in HTML: le formule fra dollari, come le vuole il compositore del libro. */
export const matematica = s =>
    escapeHtml(s)
        .split(/(\\\([\s\S]*?\\\))/)
        .map((p, i) => {
            const corsivo = t => t.replace(/\\textit\{([^}]*)\}/g, '<em>$1</em>');
            if (i % 2 === 0) return corsivo(p);
            // Un nome latino da solo fra i segni di formula è testo in corsivo; dentro una formula vera lo compone MathJax.
            const f = p.slice(2, -2);
            return /^\s*\\textit\{[^}]*\}\s*$/.test(f)
                ? corsivo(f.trim())
                : '$' + f.replace(/(\d),(?=\d)/g, '$1{,}') + '$';
        })
        .join('');

/** L'impronta di una prova: cambia se anche un solo quesito, una sola alternativa o una sola soluzione cambia. */
export function impronta(sim) {
    return seedOf(
        sim.questions
            .map(q =>
                [
                    q.prompt,
                    q.correctOptionId,
                    ...q.options.map(o => o.text),
                    q.figura ? JSON.stringify(q.figura) : ''
                ].join('\n')
            )
            .join('\n'),
        1
    ).toString(36);
}
/** Quante unità scelte a mano stanno in un indirizzo: lo stesso limite della console. */
export const MASSIMO_UNITA = 60;
/** L'indirizzo che apre la prova, nella pagina leggera oppure nella console. */
export function indirizzo(base, p, dove = 'leggera') {
    const q = new URLSearchParams({ ambito: p.ambito, seme: String(p.seme), quesiti: String(p.quesiti) });
    if (p.avanzati) q.set('avanzati', '1');
    if (p.impronta && dove === 'leggera') q.set('v', p.impronta);
    const testo = q.toString().replace(/%2C/g, ',');
    return dove === 'leggera' ? `${base}leggera.html#/prova?${testo}` : `${base}#/terminale?${testo}`;
}
/** I parametri di una prova letti da un indirizzo, oppure null. */
export function leggi(q) {
    const ambito = q.get('ambito') || '',
        intero = (k, a, b) => {
            const n = Number(q.get(k));
            return q.get(k) !== null && Number.isInteger(n) && n >= a && n <= b ? n : null;
        };
    if (!/^[A-Za-z][A-Za-z0-9-]{1,30}(,[A-Za-z][A-Za-z0-9-]{1,30}){0,59}$/.test(ambito)) return null;
    return {
        ambito,
        seme: intero('seme', 0, 999999),
        quesiti: intero('quesiti', 1, 200),
        avanzati: q.get('avanzati') === '1',
        impronta: /^[a-z0-9]{1,8}$/.test(q.get('v') || '') ? q.get('v') : null
    };
}
/** L'ambito più breve che nomina le unità prese: una disciplina intera si scrive con il suo nome. */
export function ambitoBreve(registro, unita, avanzati = false) {
    // Il nome della disciplina porta soltanto le unità di base finché la prova esclude gli avanzati.
    const prese = new Set(unita),
        aperte = registro.banche.filter(b => avanzati || b.livello !== 'avanzato');
    const sono = l => l.length === prese.size && l.every(b => prese.has(b.unit));
    if (!prese.size) return null;
    for (const d of new Set(aperte.map(b => b.discipline)))
        if (sono(aperte.filter(b => b.discipline === d))) return d.toLowerCase();
    if (sono(aperte)) return 'tutto';
    return registro.banche
        .filter(b => prese.has(b.unit))
        .map(b => b.unit)
        .join(',');
}

/** Un quesito come gruppo di pulsanti di scelta; a prova consegnata porta l'esito, il motivo e la spiegazione. */
export function quesito(q, i, { data = null, corretto = false, studia = null } = {}) {
    const nome = 'q' + i,
        stato = !data ? 'omessa' : data === q.correctOptionId ? 'esatta' : 'errata';
    const voci = q.options
        .map(o => {
            const cl = corretto ? (o.id === q.correctOptionId ? 'giusta' : o.id === data ? 'sbagliata' : '') : '',
                nota =
                    corretto && o.id === q.correctOptionId
                        ? ' <span class="ok">(esatta)</span>'
                        : corretto && o.id === data
                          ? ' <span class="no">(la tua risposta)</span>'
                          : '';
            return `<label class="${cl}"><input type="radio" name="${nome}" value="${o.id}"${data === o.id ? ' checked' : ''}${corretto ? ' disabled' : ''}><span><b>${o.id}.</b> ${matematica(o.text)}${nota}</span></label>`;
        })
        .join('');
    const dopo = corretto
        ? html`
              <p class="esito ${stato === 'esatta' ? 'ok' : 'no'}">Risposta ${parola(stato)}</p>
              ${
                  stato === 'errata'
                      ? html`
                            <p>${matematica(q.distractors[data] || '')}</p>
                        `
                      : ''
              }
              <p>${matematica(q.explanation)}</p>
              ${
                  stato !== 'esatta' && studia
                      ? html`
                            <p><a href="${studia.href}">Studia: ${escapeHtml(studia.titolo)}</a></p>
                        `
                      : ''
              }
          `
        : '';
    return html`
        <fieldset data-quesito="${i}">
            <legend>Quesito ${i + 1}</legend>
            <p>${matematica(q.prompt)}</p>
            ${q.figura ? svg(q.figura) : ''}
            <div class="scelte">${voci}</div>
            ${dopo}
        </fieldset>
    `;
}
