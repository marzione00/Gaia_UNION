/** La pagina della frontiera (3.2.0): laboratori e lezioni delle galassie nuove, sopra la scena 3D o dentro la versione
 * leggera. Chi la usa possiede l'indirizzo: chiama `mostra({ lab, lezione, sezione })` e `nascondi()`, e riceve
 * `vai({ lab, lezione, sezione })` a ogni scelta e `esci()` quando si torna al sito. */
import { escapeHtml } from '../book/markdown.js';
import { LABORATORI, apriLaboratorio } from './laboratori/indice.js';
import { LettoreLezioni } from './lezione.js';
import { PASSI_LEZIONE } from './ammasso.js';

export class Frontiera {
    constructor({ ammasso, fetchText, vai, esci, uscita = 'Torna a GAIA', top = () => 82, isRead = () => false, onRead = null, isSolved = () => false, onSolved = null, livello = () => null, onLivello = null }) {
        Object.assign(this, { ammasso, vai, esci, uscita, top }); this.aperta = false; this.lab = null; this.stato = '';
        const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'src/frontiera/frontiera.css'; (document.head || document.body)?.append?.(css);
        this.lettore = new LettoreLezioni({ index: ammasso.lezioni, fetchText, top, isRead, onRead, isSolved, onSolved, livello, onLivello,
            onClose: () => this.vai({}), onUnit: (l, sezione) => this.vai(this.ammasso.lezione(l) ? { lezione: l, sezione } : {}),
            unitInfo: id => { const l = ammasso.lezione(id); return l ? { title: l.titolo, area: ammasso.stazione(l.stazione).titolo } : null; },
            after: () => '<p class="fr-segnala"><a href="https://github.com/marzione00/Gaia_UNION/issues" target="_blank" rel="noopener" data-azione="segnala">Segnala un errore in questo punto</a></p>' });
        this.root = Object.assign(document.createElement('div'), { className: 'libro fr-strato', hidden: true }); document.body?.append?.(this.root);
        this.root.addEventListener?.('click', e => this.click(e));
        this.root.addEventListener?.('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (this.lab) this.vai({}); else this.esci(); } });
    }
    /** Mostra la pagina, un laboratorio o una lezione. Si può chiamare a ogni quadro: ridisegna quando cambia qualcosa. */
    mostra({ lab = null, lezione = null, sezione = null } = {}) {
        const l = lezione && this.ammasso.lezione(lezione), quale = l ? null : lab in LABORATORI ? lab : null, stato = l ? 'l:' + lezione : 'p:' + (quale || '');
        this.aperta = true; this.root.style?.setProperty?.('--libro-top', this.top() + 'px');
        if (l) { if (this.stato !== stato) { this.spegni(); this.root.hidden = true; this.stato = stato; } this.lettore.show(l.id, sezione); return; }
        if (this.stato === stato) return; this.stato = stato; this.lettore.hide(); this.spegni(); this.root.hidden = false;
        this.root.innerHTML = quale ? this.paginaLab(quale) : this.indice(); const p = this.root.querySelector('.libro-pagina'); p?.focus({ preventScroll: true });
        if (quale) { const posto = this.root.querySelector('.fr-lab'); this.lab = { chiudi() { } }; apriLaboratorio(posto, quale).then(L => { if (this.stato === stato && posto.isConnected) this.lab = L; else L.chiudi(); }); }
    }
    spegni() { this.lab?.chiudi(); this.lab = null; }
    nascondi() { if (!this.aperta) return; this.aperta = false; this.stato = ''; this.spegni(); this.lettore.hide(); this.root.hidden = true; this.root.innerHTML = ''; }
    /** Nasconde lo strato mentre è aperto un menu della scena, e lo riporta com'era. */
    velo(si) { this.root.style.visibility = this.lettore.root.style.visibility = si ? 'hidden' : ''; }
    paginaLab(id) {
        const L = LABORATORI[id], altri = Object.entries(LABORATORI).filter(([k]) => k !== id);
        return `<div class="libro-pagina fr-piena" tabindex="-1" aria-label="${escapeHtml(L.nome)}"><nav class="fr-barra" aria-label="Frontiera"><button type="button" data-va="">◂ Frontiera</button>${altri.map(([k, x]) => `<button type="button" class="fr-altro" data-va="lab:${k}">${escapeHtml(x.nome)}</button>`).join('')}</nav><div class="fr-laboratorio"><h1>${escapeHtml(L.nome)}</h1><p class="fr-dove">${escapeHtml(L.testo)}</p><div class="fr-lab" id="fr-lab"></div></div></div>`;
    }
    indice() {
        const A = this.ammasso, lezioni = A.lezioni.map(l => { const s = A.stazione(l.stazione), g = A.galassia(l.galassia); return `<li><button type="button" data-va="lezione:${l.id}" style="--c:${g.colore}"><small>${escapeHtml(s.titolo)} · ${PASSI_LEZIONE[l.passo - 1]}</small><strong>${escapeHtml(l.titolo)}</strong><span>${escapeHtml(g.nome)} · ${escapeHtml(g.materia)}</span></button></li>`; });
        const laboratori = Object.entries(LABORATORI).map(([k, L]) => { const g = A.galassia(L.galassia); return `<li><button type="button" data-va="lab:${k}" style="--c:${g.colore}"><small>${escapeHtml(g.nome)} · ${escapeHtml(g.materia)}</small><strong>${escapeHtml(L.nome)}</strong><span>${escapeHtml(L.testo)}</span></button></li>`; });
        return `<div class="libro-pagina fr-piena" tabindex="-1" aria-label="La frontiera"><div class="fr-pagina"><p><button type="button" data-va="esci">◂ ${escapeHtml(this.uscita)}</button></p><p class="libro-occhiello">Oltre la galassia di GAIA</p><h1>La frontiera</h1><p class="fr-dove">Cinque galassie ignote, senza mondi cartografati. Le stazioni avanzate sono gli unici luoghi abitati, e da lì si studia ciò che sta intorno: matematica universitaria, informatica, dati e IA, calcolo quantistico, cybersecurity.</p>
<h2>Laboratori</h2><p class="fr-dove">Si usano da soli oppure accompagnano le lezioni, sempre senza voto. Si cambia qualcosa, si guarda che cosa succede e si cerca il perché.</p><ul class="fr-griglia">${laboratori.join('')}</ul>
<h2>Lezioni</h2><ul class="fr-griglia">${lezioni.join('')}</ul>
<h2>Le cinque galassie</h2><ul class="fr-galassie">${A.galassie.map(g => `<li style="--c:${g.colore}"><strong>${escapeHtml(g.nome)}</strong> · ${escapeHtml(g.materia)}, ${escapeHtml(g.figura)}<small>${escapeHtml(g.testo)}</small><small><em>${escapeHtml(g.origine)}</em></small></li>`).join('')}</ul></div></div>`;
    }
    click(e) {
        const b = e.target.closest?.('[data-va]'); if (!b) return; e.preventDefault(); const [tipo, id] = b.dataset.va.split(':');
        if (tipo === 'esci') this.esci(); else if (tipo === 'lab') this.vai({ lab: id }); else if (tipo === 'lezione') this.vai({ lezione: id }); else this.vai({});
    }
}
