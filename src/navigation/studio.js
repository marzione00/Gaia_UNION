/** Il quadro dello studio (3.1.0), prima scheda del diario: da dove riprendere, quanto è fatto in ogni disciplina, i
 * concetti da riprendere e le ultime prove. Usa soltanto ciò che il diario registra già; niente punti né livelli. */
import { escapeHtml } from '../book/markdown.js';
import { html } from '../ui/html.js';
import { DISCIPLINE_HEX } from '../ui/toolkit.js';

const virgola = n => String(n).replace('.', ',');
const quota = (a, b) => (b ? Math.round(100 * Math.min(1, a / b)) : 0);
/** I conti di una disciplina. `unita` elenca le sue unità, `prove` tutte le prove consegnate. */
export function conti(unita, { pianeti, stato, sezioniLette, sezioniTotali, padronanza }) {
    const c = {
        unita: unita.length,
        iniziate: 0,
        completate: 0,
        moduli: 0,
        moduliTotali: 0,
        sezioni: 0,
        sezioniTotali: 0,
        debole: 0,
        avviato: 0,
        saldo: 0
    };
    const mie = new Set(unita.map(u => u.id));
    for (const u of unita) {
        const s = stato(u),
            p = pianeti[u.planetIndex];
        if (s === 'complete') c.completate++;
        else if (s === 'started' || s === 'experiment') c.iniziate++;
        c.moduli += p?.read || 0;
        c.moduliTotali += p?.total || 0;
        c.sezioni += sezioniLette(u.id);
        c.sezioniTotali += sezioniTotali(u.id);
    }
    for (const x of padronanza) if (mie.has(x.unita)) c[x.stato]++;
    return c;
}
const riga = (nome, a, b, extra = '') => html`
    <dt>${nome}</dt>
    <dd>${a} di ${b}${extra}</dd>
    <span class="barra" aria-hidden="true"><i style="--q:${quota(a, b)}"></i></span>
`;
export function quadro({ riprendi = null, materie, deboli, prove, nomeProva }) {
    const primo = riprendi
        ? html`
              <div class="prossimo">
                  <p>
                      <small>Da dove riprendere</small>
                      ${escapeHtml(riprendi)}
                  </p>
                  <button type="button" class="primo" data-azione="riprendi">Riprendi</button>
                  <button type="button" data-azione="argomenti">Scegli un argomento</button>
              </div>
          `
        : '<div class="prossimo"><p><small>Per cominciare</small>Apri un’unità: da qui in poi il quadro segue quello che studi.</p><button type="button" class="primo" data-azione="argomenti">Scegli un argomento</button></div>';
    const schede = materie
        .map(
            ({ nome, d, c }) => html`
                <section class="materia" style="--c:${DISCIPLINE_HEX[d]}">
                    <h3>
                        <i
                            class="anello"
                            style="--c:${DISCIPLINE_HEX[d]};--q:${quota(c.completate + c.moduli, c.unita + c.moduliTotali)}"
                            aria-hidden="true"
                        ></i>
                        ${escapeHtml(nome)}
                    </h3>
                    <dl>
                        ${riga('Unità completate', c.completate, c.unita, c.iniziate ? `, ${c.iniziate} in corso` : '')}${riga('Moduli letti', c.moduli, c.moduliTotali)}${c.sezioniTotali ? riga('Sezioni del libro', c.sezioni, c.sezioniTotali) : ''}
                        <dt>Concetti acquisiti</dt>
                        <dd>${c.saldo}</dd>
                        <dt>Concetti da riprendere</dt>
                        <dd>${c.debole}</dd>
                    </dl>
                </section>
            `
        )
        .join('');
    const riprese = deboli.length
        ? html`
              <ul class="righe">
                  ${deboli
                      .map(
                          x => html`
                              <li>
                                  <span>
                                      ${escapeHtml(x.nome)}
                                      <small>${escapeHtml(x.unita)} · ${x.esatti} su ${x.esiti}</small>
                                  </span>
                                  ${
                                      x.modulo
                                          ? html`
                                                <button
                                                    type="button"
                                                    data-azione="studia"
                                                    data-modulo="${escapeHtml(x.modulo)}"
                                                >
                                                    Studia
                                                </button>
                                            `
                                          : ''
                                  }
                              </li>
                          `
                      )
                      .join('')}
              </ul>
          `
        : '<p class="nota">Ogni prova consegnata misura i concetti delle sue unità: quelli deboli compaiono qui, con il modulo che li spiega.</p>';
    const ultime = prove.length
        ? html`
              <ul class="righe">
                  ${prove
                      .map(
                          p => html`
                              <li>
                                  <span>
                                      ${escapeHtml(nomeProva(p.scope))}
                                      <small>
                                          ${p.at ? escapeHtml(p.at) + ' · ' : ''}${p.correct} corrette, ${p.wrong}
                                          errate, ${p.unanswered} omesse
                                      </small>
                                  </span>
                                  <b class="voto${p.centesimi >= 60 ? ' ok' : ''}">${virgola(p.centesimi)}</b>
                              </li>
                          `
                      )
                      .join('')}
              </ul>
          `
        : '<p class="nota">Nessuna prova consegnata.</p>';
    return html`
        ${primo}
        <h2>Le discipline</h2>
        <div class="materie">${schede}</div>
        <h2>Concetti da riprendere</h2>
        ${riprese}
        <h2>Ultime prove</h2>
        ${ultime}
    `;
}
