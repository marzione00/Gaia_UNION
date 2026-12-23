---
id: m09
titolo: Da dove viene la curva di risposta
sottotitolo: Dimostrazione della forma iperbolica e del punto di compensazione
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: curva di risposta alla luce; punto di compensazione; saturazione luminosa; rendimento quantico; fotone
fonti: H. Lambers et al., Plant Physiological Ecology, 3ª ed., capitolo 2; J. R. Morris et al., Biology: How Life Works, 2ª ed., §26.2; Libro della galassia, capitolo «Fotosintesi e luce di altre stelle», sezione La curva di risposta alla luce
c-gr: g/9.81
---

L'arco di roccia sul crinale a ovest offre ombra per tutta la mattina locale, e la derivazione che segue è stata scritta lì durante un rilievo.

## Il modello {#modello}

| Ipotesi | Contenuto |
|---|---|
| i centri di reazione sono in numero finito | sì |
| ogni centro elabora un fotone per volta | sì |
| dopo l'elaborazione il centro resta occupato per un tempo fisso | sì |
| la respirazione è indipendente dalla luce | approssimazione |

La terza riga introduce il tempo morto, che è l'origine fisica della saturazione: un centro occupato non raccoglie altri fotoni, e con molta luce quasi tutti i centri risultano occupati.

| Grandezza | Simbolo |
|---|---|
| numero di centri per unità di superficie | $N$ |
| tempo di elaborazione | $\tau$ |
| irradianza | $I$ |
| sezione d'urto di cattura | $\sigma$ |

La quarta riga descrive l'efficacia con cui un centro intercetta i fotoni, e il suo prodotto con l'irradianza dà la frequenza di cattura di un centro libero.

## La frazione occupata {#frazione}

| Passaggio | Risultato |
|---|---|
| frequenza di cattura di un centro libero | $\sigma I$ |
| frazione di centri liberi all'equilibrio | $1/(1+\sigma I\tau)$ |
| velocità di elaborazione per unità di superficie | $N\sigma I/(1+\sigma I\tau)$ |

La terza riga è già la forma cercata, e dividendo numeratore e denominatore per $\sigma\tau$ si ottiene

$$A_\text{lorda}=\frac{(N/\tau)\,I}{1/(\sigma\tau)+I}$$

| Corrispondenza con la formula usata | Grandezza |
|---|---|
| $A_\text{max}=N/\tau$ | assimilazione lorda massima |
| $K=1/(\sigma\tau)$ | irradianza di semisaturazione |

La prima riga ha un significato diretto: il massimo dipende dal numero di centri diviso il tempo di elaborazione, quindi una pianta aumenta il proprio massimo moltiplicando i centri oppure accelerandoli.

## L'assimilazione netta {#netta}

Sottraendo la respirazione si ottiene la formula del capitolo:

$$A=\frac{A_\text{max}\,I}{K+I}-R_d$$

| Comportamento | Regione della curva |
|---|---|
| $I\ll K$ | andamento quasi lineare, pendenza $A_\text{max}/K$ |
| $I\approx K$ | metà del massimo lordo |
| $I\gg K$ | saturazione, $A\to A_\text{max}-R_d$ |

La prima riga definisce il rendimento quantico apparente: la pendenza iniziale è il numero di molecole fissate per fotone, ed è la grandezza che il confronto fra spettri diversi mette in gioco.

| Grandezza | Valore per il legume |
|---|---|
| pendenza iniziale | 0,100 |
| pendenza nel blu | 0,072 |
| rapporto | 0,72 |

L'ultima riga coincide con il rapporto fra le efficienze quantiche misurate, e la dimostrazione mostra perché: la pendenza iniziale è proprio l'efficienza quantica, quindi uno spettro diverso la modifica direttamente.

## Il punto di compensazione {#compensazione}

Annullando l'assimilazione netta si ottiene

$$I_c=\frac{K\,R_d}{A_\text{max}-R_d}$$

| Passaggio | Risultato |
|---|---|
| $A_\text{max}I/(K+I)=R_d$ | condizione di compensazione |
| risoluzione per $I$ | $I_c=KR_d/(A_\text{max}-R_d)$ |
| approssimazione per $R_d\ll A_\text{max}$ | $I_c\approx KR_d/A_\text{max}$ |

La terza riga è la forma che il quaderno della luce usa nei conti rapidi, e il suo errore resta sotto il cinque per cento finché la respirazione è inferiore a un ventesimo dell'assimilazione massima.

| Coltura | Valore esatto | Approssimazione | Errore |
|---|---|---|---|
| cereale | 26,7 | 24,0 | 10 per cento |
| legume | 22,2 | 20,0 | 10 |
| ortaggio | 19,4 | 17,1 | 11 |

La terza colonna sottostima sistematicamente, perché l'approssimazione trascura la respirazione al denominatore, e il quaderno annota che l'errore va nello stesso verso in tutti i casi.

## Che cosa il modello non descrive {#nondescrive}

| Fenomeno assente | Effetto reale |
|---|---|
| fotoinibizione | la curva scenderebbe a irradianza molto alta |
| limitazione da anidride carbonica | abbassa $A_\text{max}$ |
| chiusura degli stomi | abbassa $A_\text{max}$ in condizioni di stress |
| variazione della respirazione con la luce | la respirazione cala alla luce |

La prima riga è il limite che conta su {{pianeta}}: la formula prevede una saturazione piatta, mentre le misure senza schermo mostrano un calo oltre i duemilacinquecento micromoli.

| Irradianza | Previsione della formula | Misura |
|---|---|---|
| 1 800 | 16,0 | 15,8 |
| 2 500 | 16,6 | 15,1 |
| 3 400 | 16,9 | 11,4 |

L'ultima riga mostra uno scarto del trentadue per cento, e il quaderno della luce prescrive per questa ragione di non estrapolare la curva oltre l'intervallo in cui è stata misurata.

Lindblad annota che la formula resta utile proprio perché il suo fallimento è informativo: lo scostamento fra previsione e misura quantifica la fotoinibizione senza richiedere una misura di fluorescenza.

## Come si misura una curva {#misura}

| Passo | Operazione | Durata |
|---|---|---|
| 1 | selezione di una foglia matura ed esposta | 10 minuti |
| 2 | alloggiamento nella camera dello strumento | 10 minuti |
| 3 | attesa della stabilizzazione a luce alta | 30 minuti |
| 4 | misure a irradianza decrescente, otto livelli | 4 ore |
| 5 | misura al buio per la respirazione | 30 minuti |
| 6 | adattamento della curva ai punti | 30 minuti |

Il quarto passo procede da luce alta a luce bassa invece che in senso opposto, perché l'apertura degli stomi risponde lentamente e una sequenza crescente lascerebbe gli stomi chiusi nei primi punti.

| Sequenza | Assimilazione a 400 micromoli |
|---|---|
| decrescente, dopo alta luce | 11,3 |
| crescente, dal buio | 7,9 |

La seconda riga sottostima del trenta per cento, e il quaderno della luce riporta il confronto perché l'errore era presente nelle curve della prima stagione, misurate in sequenza crescente.

## Verifica numerica {#verifica}

| Irradianza | Valore calcolato | Valore misurato | Scarto |
|---|---|---|---|
| 150 micromoli | 6,57 | 6,4 | 0,17 |
| 400 | 11,33 | 11,1 | 0,23 |
| 1 200 | 15,14 | 15,0 | 0,14 |
| 2 800 | 16,67 | 15,6 | 1,07 |

L'ultima riga contiene uno scarto cinque volte maggiore degli altri, e la dimostrazione lo indica come il limite superiore dell'intervallo in cui il modello è utilizzabile.

| Intervallo | Scarto medio | Giudizio |
|---|---|---|
| da 0 a 1 800 micromoli | 0,18 | modello adeguato |
| da 1 800 a 2 600 | 0,41 | ancora utilizzabile |
| oltre 2 600 | 1,07 e crescente | correzione necessaria |

L'ultima riga stabilisce la soglia oltre la quale il programma applica la tabella empirica di fotoinibizione invece della sola curva.

## Domande {#esercizi}

::: esercizio L'origine della saturazione [base]
Che cosa provoca la saturazione nel modello?
>>> soluzione
Il tempo di elaborazione: un centro di reazione occupato non raccoglie altri fotoni, quindi con molta luce quasi tutti i centri risultano occupati e la velocità complessiva si ferma al valore $N/\tau$.
:::

::: esercizio La pendenza iniziale [medio]
Perché la pendenza iniziale della curva è l'efficienza quantica?
>>> soluzione
Perché a bassa irradianza quasi tutti i centri sono liberi e ogni fotone assorbito viene elaborato: il rapporto fra assimilazione e irradianza è allora il numero di molecole fissate per fotone, che è la definizione di efficienza quantica.
:::

::: esercizio Perché la formula fallisce [avanzato]
Perché la formula sovrastima l'assimilazione a irradianza elevata?
>>> soluzione
Perché non contiene la fotoinibizione. Il modello assume che un centro occupato torni libero dopo un tempo fisso, mentre in luce elevata una frazione dei centri viene danneggiata e richiede riparazione, che dura molto più del tempo di elaborazione. La curva reale scende invece di appiattirsi, e lo scarto fra previsione e misura, pari al trentadue per cento a 3 400 micromoli, misura proprio la frazione di centri inattivati.
:::
