/** The result of a simulation as a PDF. */
import { contenuto as contenutoReferto } from '../../../quiz/referto/contenuto.js';
import { impagina as impaginaReferto } from '../../../quiz/referto/blocchi.js';
import { misura as misuraReferto } from '../../../quiz/referto/misure.js';
import { nomeFile as nomeReferto, pdf as pdfReferto } from '../../../quiz/referto/pdf.js';
import { say as scriviTerm } from '../../../quiz/terminale/registro.js';
import { state } from '../../core/state.js';

/**
 * Il risultato della prova consegnata, in PDF (2.5.0): un documento vettoriale nei caratteri standard del formato,
 * composto sul posto senza scaricare nulla; il file si scarica con un nome che porta l'ambito e il seme.
 */
export async function stampaReferto() {
    const t = state.terminal,
        c = contenutoReferto(t, { quando: new Date(), indirizzo: location.href });
    if (!c || state.termStampa) return;
    state.termStampa = true;
    try {
        const pagine = impaginaReferto(c, misuraReferto);
        const bytes = await pdfReferto(pagine, {
                titolo: `Risultato della simulazione GAIA · ${c.ambito} · seme ${c.seme}`
            }),
            nome = nomeReferto(c);
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = nome;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 120000);
        state.termReferto = { nome, pagine: pagine.length, byte: bytes.length };
        scriviTerm(
            t,
            `Risultato scaricato: ${nome} · ${pagine.length} ${pagine.length === 1 ? 'pagina' : 'pagine'} · ${Math.max(1, Math.round(bytes.length / 1024))} kB.`,
            'good'
        );
    } catch (e) {
        scriviTerm(t, 'Composizione del risultato fallita (' + (e?.message || 'errore sconosciuto') + ').', 'bad');
    }
    state.termStampa = false;
}
