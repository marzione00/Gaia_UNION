# Collaudo

Che cosa si prova prima di pubblicare, con quale comando, e i risultati dell'ultima versione. I risultati delle versioni precedenti restano nella storia di git.

## I controlli

| Controllo | Comando | Durata |
|---|---|---|
| Formato, regole del codice, collegamenti fra i moduli, file nominati nei documenti | `npm run lint` | 1 min |
| Test in Node, senza browser: modelli, contenuti, stato, disegno dell'interfaccia, traduzioni | `npm test` | 15-20 min |
| Contenuti e risorse: ogni file citato esiste, i corsi tornano con i loro modelli | `npm run check` | pochi secondi |
| L'applicazione intera con una pagina finta: ogni unità e ogni vista | `npm run test:applicazione` | 1 min |
| Il sito costruito, servito via HTTP | `npm run build && npm run test:http` | 1 min |
| Il sito costruito, in Chromium | `npm run collaudo` | 45-60 min |
| Confronto con un'altra versione | `npm run confronta -- main` | 15 min |

Le durate sono quelle di un computer con due processori e senza scheda grafica.

## I collaudi nel browser

Chiedono Python 3 e Playwright (`python3 -m pip install playwright`, poi `python3 -m playwright install chromium`). Si lanciano anche uno per volta, `npm run collaudo -- leggera console`; il resoconto completo e le schermate finiscono in `qa-collaudo/`.

| Nome | Che cosa percorre |
|---|---|
| `leggera` | La versione leggera: unità, moduli, capitoli, prova, ripasso, pagina del docente, tastiera |
| `ingresso` | Il caricamento, l'ingresso, il messaggio quando qualcosa si guasta, la politica di sicurezza provata con codice ostile |
| `coerenza` | Ogni unità apre la sua pagina della dispensa, ogni entrata ha un'uscita |
| `inglese` | L'edizione inglese: viste, avvisi, cambio di lingua |
| `console` | Una prova scritta, svolta, consegnata e corretta; il risultato in PDF |
| `atlas` | La mappa della galassia, la ricerca, le schede, il tocco, ciò che resta dopo una ricarica |
| `frontiera` | Galassie, laboratori e tutte le lezioni, nelle due lingue |

Le attese si scrivono con `attendi()` di `tools/collaudo/comune.py`: `wait_for_function` di Playwright valuta testo dentro la pagina, e la politica di sicurezza lo ferma.

A parte, `tools/collaudo/webkit.py` prova il motore di Safari con WebKitGTK e `tools/collaudo/libro.py` apre tutti i capitoli.

## Il confronto fra due versioni

Quando si riordina il codice, il sito deve restare com'era. `npm run confronta -- <ramo o commit>` fa compiere gli stessi gesti alle due versioni e confronta ciò che ne esce, riga per riga: i comandi mandati alla scheda grafica, i pulsanti, lo stato, le maglie dei modelli, il testo dei laboratori. Il caso e l'orologio sono fermi, quindi una sola differenza ha un significato. `PIENO=1` scrive i valori interi al posto delle impronte.

## Che cosa resta fuori

- Le prove usano la grafica disegnata dal processore. Fluidità e resa su schede grafiche vere, telefoni e tavolette si giudicano sui dispositivi.
- Safari è provato attraverso WebKitGTK, che ne condivide il motore delle pagine e differisce nella grafica.
- L'accessibilità è controllata punto per punto (nomi dei comandi, contrasto, tastiera); una certificazione formale manca.
- Testi e quesiti aspettano una rilettura umana completa.

## Risultati della 3.19.0

Eseguiti il 28 dicembre 2026 con Node.js 22, prima della richiesta di unione.

| Controllo | Risultato |
|---|---:|
| `npm run lint` | 936 moduli collegati bene, ogni file nominato esiste |
| `npm test` | 1408 test |
| `npm run check` | 6130 controlli, nessun errore |
| `npm run test:applicazione` | 283 controlli |
| `npm run test:http` | 6996 indirizzi su 10338 file |
| `npm run collaudo`, leggera | 87 verifiche |
| … ingresso | 94 verifiche |
| … coerenza | 44 verifiche |
| … inglese | 48 verifiche |
| … console | 122 verifiche |
| … atlas | 24 verifiche |
| … frontiera, parte `giri`, tutti i laboratori | 3752 verifiche |
| … frontiera, parti `sito` e `ammasso` | 48 verifiche |
| … frontiera, parte `lezioni`, le tre stazioni su rumore e hardware | 41 verifiche |
| `python3 tools/collaudo/webkit.py` | 13 verifiche |

Il libro è quello della 3.18.0, già provato per intero. Nelle lezioni degli altri settori sono cambiati nove collegamenti, tre legende e due numeri dell'edizione inglese.
