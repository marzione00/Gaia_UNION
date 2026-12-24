/** Il banco di un laboratorio (3.7.0). Aperto dalla sua pagina, un laboratorio con più strumenti li offre tutti: ognuno
 * parte dagli esempi di una lezione, che resta l'unico posto in cui sono scritti. */
import { scelta } from './comune.js';
import { apriLaboratorio, LABORATORI } from './indice.js';

/** La configurazione del primo laboratorio con quel nome nel testo di una lezione; vuota se manca. */
export function configurazioneDi(testo, id) {
    const trovata = testo.match(new RegExp(`^::: laboratorio ${id}\\n(\\{.*\\})$`, 'm'));
    return trovata ? JSON.parse(trovata[1]) : {};
}

/** Apre il laboratorio con la scelta degli strumenti in alto. `leggi(lezione)` restituisce il testo di una lezione. */
export async function apriBanco(radice, id, leggi) {
    const banco = LABORATORI[id]?.banco;
    if (!banco) return apriLaboratorio(radice, id);
    let aperto = null,
        richiesta = 0;

    async function mostra(quale) {
        const mia = ++richiesta,
            configurazione = await leggi(banco[quale][1])
                .then(testo => configurazioneDi(testo, id))
                .catch(() => ({}));
        if (mia !== richiesta) return;
        aperto?.chiudi();
        aperto = await apriLaboratorio(radice, id, configurazione);
        const campo = scelta(
            'Strumento',
            banco.map(([nome], k) => [k, nome]),
            quale,
            k => mostra(Number(k)).then(() => radice.querySelector('.lab-strumento select')?.focus())
        );
        campo.classList.add('lab-strumento');
        radice.querySelector('.lab-comandi')?.prepend(campo);
    }

    await mostra(0);
    return {
        chiudi() {
            richiesta++;
            aperto?.chiudi();
        },
        stato: () => aperto?.stato?.()
    };
}
