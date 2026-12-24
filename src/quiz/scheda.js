// Il quesito composto (3.1.0): lo stesso contenuto che il registro della console scrive su una riga sola, qui in HTML
// con le formule fra dollari, pronte per il compositore. La pagina lo mostra in un foglio sopra il registro
// (src/ui/fogli.js); la logica della prova resta in terminale.js, che dice con `t.scheda` che cosa c'è da mostrare.
import { escapeHtml } from '../book/markdown.js';
import { matematica } from '../leggera/prova.js';
import { parola } from '../lingua.js';
import { html } from '../ui/html.js';
import { esito } from './terminale/prova.js';
import { plain } from './testo.js';

/** Ogni formula sta nel suo elemento, che resta vuoto finché il compositore non l'ha scritta. */
export const formule = html =>
    html.replace(
        /\$[^$]+\$/g,
        f => html`
            <span class="f">${f}</span>
        `
    );
const composto = s => formule(matematica(s)),
    semplice = s => escapeHtml(plain(s));

/** Le righe scritte dall'ultimo comando prima del quesito: l'avvio della prova, l'avviso sull'ultimo quesito. */
export function premessa(t) {
    const da = t.lines.findLastIndex(l => l.tone === 'cmd') + 1;
    return t.lines.slice(da).filter(l => l.text && !l.question);
}
/** Che cosa mostra la scheda: i quesiti con il loro posto nella prova, oppure null quando parla il registro. */
export function contenuto(t) {
    const s = t.scheda,
        Q = t.run?.questions;
    if (!s || !Q) return null;
    if (s.tipo === 'correzioni') return { ...s, quesiti: Q.map((q, i) => ({ q, n: i + 1 })) };
    const i = Q.findIndex(q => q.id === s.id);
    return i < 0 ? null : { ...s, quesiti: [{ q: Q[i], n: i + 1 }] };
}
/** Cambia quando la scheda va riscritta. */
export function chiave(t) {
    const s = t.scheda;
    if (!s || !t.run) return '';
    return [
        s.tipo,
        s.id || '',
        t.run.seed,
        t.run.scope,
        t.run.ended ? 1 : 0,
        t.run.answers[s.id] || '',
        t.lines.length
    ].join('|');
}
/** Le alternative: pulsanti durante la prova, righe ferme con l'esito a prova chiusa. */
function scelte(q, data, chiusa, T) {
    return (
        '<ol>' +
        q.options
            .map(o => {
                const giusta = chiusa && o.id === q.correctOptionId,
                    sbagliata = chiusa && !giusta && o.id === data;
                const cl = [
                    'scelta',
                    !chiusa && o.id === data ? 'data' : '',
                    chiusa ? 'ferma' : '',
                    giusta ? 'giusta' : '',
                    sbagliata ? 'sbagliata' : ''
                ]
                    .filter(Boolean)
                    .join(' ');
                const nota = giusta
                    ? data === o.id
                        ? 'la tua risposta, esatta'
                        : 'esatta'
                    : sbagliata
                      ? 'la tua risposta'
                      : '';
                const dentro = html`
                    <b>${o.id}</b>
                    <span>${T(o.text)}</span>
                    ${
                        nota
                            ? html`
                                  <em>${nota}</em>
                              `
                            : ''
                    }
                `;
                return html`
                    <li>
                        ${
                            chiusa
                                ? html`
                                      <div class="${cl}" data-scelta="${o.id}">${dentro}</div>
                                  `
                                : html`
                                      <button
                                          type="button"
                                          class="${cl}"
                                          data-azione="scelta"
                                          data-scelta="${o.id}"
                                          aria-pressed="${o.id === data}"
                                      >
                                          ${dentro}
                                      </button>
                                  `
                        }
                    </li>
                `;
            })
            .join('') +
        '</ol>'
    );
}
/** L'HTML della scheda. Con `formuleComposte` falso le formule restano nella forma semplice del registro. */
export function scheda(t, { formuleComposte = true, studia = () => null } = {}) {
    const c = contenuto(t);
    if (!c) return '';
    const T = formuleComposte ? composto : semplice,
        tot = t.run.questions.length,
        chiusa = c.tipo !== 'quesito';
    const righe = premessa(t).filter(l => c.tipo === 'quesito' || l.tone === 'bad');
    const testa = righe.length
        ? html`
              <div class="premessa${righe.every(l => l.tone === 'bad') ? ' bad' : ''}">
                  ${righe.map((l, i) => html`<span${i ? ' class="altro"' : ''}>${escapeHtml(l.text)} </span>`).join('')}
              </div>
          `
        : '';
    const corpo = c.quesiti
        .map(({ q, n }) => {
            const data = t.run.answers[q.id] || null,
                stato = chiusa ? esito(q, t.run.answers) : null;
            const capo = html`
                <div class="testata">
                    <span>
                        [${n}/${tot}] ${escapeHtml(q.unita)} · ${escapeHtml(q.topic)} ·
                        ${parola(q.difficulty)}${stato ? ' · ' + parola(stato) : ''}
                    </span>
                    ${n === c.quesiti[0].n ? '<button type="button" data-azione="registro">Registro</button>' : ''}
                </div>
            `;
            const m = chiusa && stato !== 'esatta' ? studia(q) : null;
            const dopo = !chiusa
                ? data
                    ? html`
                          <p class="motivo">
                              <small>Risposta registrata: ${data}</small>
                              Un’altra lettera la cambia.
                          </p>
                      `
                    : ''
                : html`
                      ${
                          stato === 'errata'
                              ? html`
                                    <div class="motivo no">
                                        <small>Perché ${data} è sbagliata</small>
                                        ${T(q.distractors[data] || 'Risposta errata.')}
                                    </div>
                                `
                              : ''
                      }
                      <div class="motivo">
                          <small>Soluzione</small>
                          ${T(q.explanation)}
                      </div>
                      ${
                          m
                              ? html`
                                    <button
                                        type="button"
                                        class="studia"
                                        data-azione="studia"
                                        data-modulo="${escapeHtml(m.key)}"
                                    >
                                        Studia: ${escapeHtml(m.titolo)}
                                    </button>
                                `
                              : ''
                      }
                  `;
            return html`
                <article>
                    ${capo}
                    <p class="consegna">${T(q.prompt)}</p>
                    ${scelte(q, data, chiusa, T)}${dopo}
                </article>
            `;
        })
        .join('');
    const coda =
        c.tipo === 'ripasso'
            ? html`
                  <p class="motivo">
                      <small>Ripasso</small>
                      ${c.restano ? (c.restano === 1 ? 'Resta un quesito: RIPASSA prosegue.' : `Restano ${c.restano} quesiti: RIPASSA prosegue.`) : 'Era l’ultimo quesito da ripassare.'}
                  </p>
              `
            : '';
    return testa + corpo + coda;
}
