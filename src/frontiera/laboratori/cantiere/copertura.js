/** Le prove di una funzione: quali righe percorrono, quali uscite dei bivi, quali errori messi apposta scoprono. */
import { copertura, esegui, funzioneDi, scoperti } from '../../software.js';
import { codice } from '../codice.js';
import { el, pulsante } from '../comune.js';

export const titolo = 'Copertura e mutanti di un insieme di prove';
export const predefiniti = {
    codice: [
        'def prezzo(eta, gruppo):',
        '    if eta < 6:',
        '        return 0',
        '    p = 10',
        '    if eta >= 65 or gruppo > 9:',
        '        p = 7',
        '    return p'
    ],
    prove: ['30, 2', '4, 2', '70, 2'],
    accese: 1
};

export function apri(q) {
    const { conf } = q;
    let prove, mostrato, K, S;
    const C = codice('Funzione'),
        lista = el('ul', { class: 'lab-prove' }),
        avviso = el('p', { class: 'lab-avviso', role: 'alert' }),
        nuova = el('input', {
            type: 'text',
            class: 'lab-termine-scritto',
            spellcheck: 'false',
            autocomplete: 'off',
            'aria-label': 'Argomenti della nuova prova',
            onkeydown: e => e.key === 'Enter' && aggiungi()
        }),
        errori = el('div', { class: 'lab-mutanti' });
    function aggiungi() {
        const testo = nuova.value.trim();
        if (!testo) return;
        try {
            const { esito } = esegui(conf.codice, testo);
            if (!prove.some(p => p.testo === testo)) prove.push({ testo, esito, accesa: true });
            nuova.value = '';
            avviso.textContent = '';
            mostrato = null;
            q.mostra();
        } catch (e) {
            avviso.textContent = `Argomenti da rivedere: ${e.message}.`;
        }
    }
    q.aggiungi(
        el(
            'div',
            { class: 'lab-due-colonne larghe' },
            el('div', {}, C.nodo),
            el(
                'div',
                {},
                lista,
                el('div', { class: 'lab-riga' }, nuova, pulsante('Aggiungi la prova', aggiungi)),
                avviso
            )
        ),
        'sotto'
    );
    q.aggiungi(errori, 'sotto');
    function parti() {
        prove = conf.prove.map((testo, k) => ({
            testo,
            esito: esegui(conf.codice, testo).esito,
            accesa: k < conf.accese
        }));
        mostrato = null;
        nuova.placeholder = conf.prove[0];
        nuova.value = '';
        avviso.textContent = '';
        C.scrivi(conf.codice);
    }
    parti();
    return {
        disegna() {
            const attive = prove.filter(p => p.accesa).map(p => p.testo),
                nome = funzioneDi(conf.codice);
            K = copertura(conf.codice, attive);
            S = scoperti(conf.codice, attive);
            const vivi = S.filter(m => m.prova === null),
                aperto = mostrato !== null ? S[mostrato] : null;
            C.scrivi(conf.codice.map((r, k) => (aperto?.riga === k + 1 ? aperto.testo : r)));
            K.righe.forEach(r => {
                const mancano = K.uscite.filter(u => u.startsWith(`${r} `) && !K.prese.includes(u)),
                    bivio = K.uscite.some(u => u.startsWith(`${r} `));
                C.annota(
                    r - 1,
                    !K.fatte.includes(r)
                        ? 'mai eseguita'
                        : !bivio
                          ? ''
                          : mancano.length
                            ? mancano.length > 1
                                ? 'mancano sì e no'
                                : mancano[0].endsWith('+')
                                  ? 'manca il sì'
                                  : 'manca il no'
                            : 'sì e no'
                );
            });
            C.accendi(
                'presa',
                K.fatte.map(r => r - 1)
            );
            C.accendi(
                'mancata',
                K.righe.filter(r => !K.fatte.includes(r)).map(r => r - 1)
            );
            C.accendi('cambiata', aperto ? [aperto.riga - 1] : []);
            lista.replaceChildren(
                ...prove.map(p =>
                    el(
                        'li',
                        {},
                        el(
                            'label',
                            { class: 'lab-spunta' },
                            el('input', {
                                type: 'checkbox',
                                checked: p.accesa,
                                onchange: e => {
                                    p.accesa = e.target.checked;
                                    q.mostra();
                                }
                            }),
                            el('code', {}, `${nome}(${p.testo}) → ${p.esito}`)
                        )
                    )
                )
            );
            errori.replaceChildren(
                el('p', { class: 'nome-filo' }, 'errori messi apposta: tocca per vederli nel codice'),
                ...S.map((m, k) =>
                    el(
                        'button',
                        {
                            type: 'button',
                            class: `mutante ${m.prova === null ? 'vivo' : 'preso'} ${mostrato === k ? 'qui' : ''}`,
                            'aria-pressed': mostrato === k,
                            onclick: () => {
                                mostrato = mostrato === k ? null : k;
                                q.mostra();
                            }
                        },
                        `riga ${m.riga}`,
                        el('span', {}, m.prova === null ? 'sfuggito' : 'scoperto')
                    )
                )
            );
            q.conti([
                ['righe eseguite', `${K.fatte.length} su ${K.righe.length}`],
                ['uscite dei bivi', `${K.prese.length} su ${K.uscite.length}`],
                ['errori scoperti', `${S.length - vivi.length} su ${S.length}`]
            ]);
            return {
                figura: null,
                bene: attive.length > 0 && !vivi.length,
                frase: aperto
                    ? aperto.prova === null
                        ? 'Con questa riga cambiata tutte le prove accese danno lo stesso esito di prima: quale prova se ne accorgerebbe?'
                        : `Con questa riga cambiata ${nome}(${attive[aperto.prova]}) dà un altro esito: l’errore è scoperto.`
                    : !attive.length
                      ? 'Senza prove niente è controllato. Accendine una.'
                      : !vivi.length
                        ? 'Tutti gli errori messi apposta sono scoperti: queste prove guardano davvero dentro la funzione.'
                        : K.prese.length === K.uscite.length
                          ? `Ogni riga e ogni uscita è percorsa, eppure ${vivi.length === 1 ? 'un errore sfugge' : `${vivi.length} errori sfuggono`}: passare da una riga è meno che controllarla.`
                          : 'Le righe con il bordo verde sono state eseguite da almeno una prova. Accendi altre prove o scrivine di tue.'
            };
        },
        riparti: parti,
        stato: () => ({
            accese: prove.filter(p => p.accesa).length,
            righe: [K.fatte.length, K.righe.length],
            uscite: [K.prese.length, K.uscite.length],
            errori: [S.filter(m => m.prova !== null).length, S.length]
        })
    };
}
