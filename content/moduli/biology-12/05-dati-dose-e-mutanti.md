---
id: m05
titolo: Mutanti contro dose
sottotitolo: Dieci pozzi, quaranta colture ciascuno, una curva
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: tasso di mutazione; mutazione; rottura del doppio filamento; distribuzione di Poisson
fonti: Serie di esposizione del programma, stagioni 2-6; A. M. Shaw, Astrochemistry, §9.2; Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezione Dose e mutazioni
c-gr: g/9.81
---

La stazione di analisi occupa il secondo braccio della trincea e riceve ogni dieci giorni le colture esposte nei pozzi.

La serie riportata qui è quella della quinta stagione, la prima condotta con tutti e dieci i pozzi attivi.

## Il protocollo {#protocollo}

| Parametro | Valore |
|---|---|
| ceppo usato | batterio di controllo con marcatore inattivabile |
| colture parallele per pozzo | 40 |
| durata dell'esposizione | 30 giorni locali |
| temperatura durante l'esposizione | da −6 a −2 °C, stabilizzata |
| stato delle colture | dormienti, metabolismo ridotto |
| conteggio dopo il recupero | crescita su terreno selettivo |

La quinta riga è la scelta che definisce l'esperimento: colture dormienti riparano poco, quindi il danno si accumula e la relazione fra dose ed effetto resta lineare.

## La serie {#serie}

| Pozzo | Dose in 30 giorni | Colture senza mutanti su 40 | m stimato | Tasso relativo |
|---|---|---|---|---|
| 10 | 0,19 µGy | 31 | 0,255 | 1,00 |
| 9 | 3,1 µGy | 31 | 0,255 | 1,00 |
| 8 | 49 µGy | 30 | 0,288 | 1,13 |
| 7 | 0,20 mGy | 29 | 0,322 | 1,26 |
| 6 | 0,79 mGy | 27 | 0,393 | 1,54 |
| 5 | 1,58 mGy | 25 | 0,470 | 1,84 |
| 4 | 3,15 mGy | 21 | 0,644 | 2,52 |
| 3 | 6,30 mGy | 15 | 0,981 | 3,84 |
| 2 | 9,55 mGy | 9 | 1,492 | 5,84 |
| 1 | 12,6 mGy | 6 | 1,897 | 7,43 |

La terza colonna si converte in numero di eventi per coltura con la relazione $m = -\ln(P_0)$, e la quinta rapporta ogni valore a quello del pozzo di controllo.

Le prime due righe coincidono, come atteso: a dosi mille volte inferiori al fondo di mutazione spontanea l'effetto della radiazione è invisibile.

## L'adattamento {#adattamento}

La relazione attesa fra dose e numero di eventi è lineare con un termine costante:

$$m(D) = m_0 + kD$$

dove $m_0$ è il contributo spontaneo e $k$ la resa per unità di dose.

| Grandezza ricavata | Valore |
|---|---|
| contributo spontaneo m₀ | 0,255 |
| resa k | 0,130 per mGy |
| dose che raddoppia il tasso | 1,96 mGy |
| scarto quadratico dei residui | 0,018 |

La terza riga è la grandezza che il programma usa per confrontare ceppi diversi: la dose di raddoppio misura quanto un organismo risenta della radiazione.

| Ceppo | Dose di raddoppio |
|---|---|
| batterio di controllo | 1,96 mGy |
| ceppo privo di riparazione degli appaiamenti | 0,41 mGy |
| ceppo privo di escissione di base | 0,88 mGy |
| ceppo tipo Deinococcus | 94 mGy |

L'ultima riga differisce dalla prima di un fattore quarantotto, e misura l'efficacia della ricostruzione del genoma.

## Il confronto con il modello {#confronto}

| Pozzo | m osservato | m previsto | Residuo |
|---|---|---|---|
| 7 | 0,322 | 0,281 | +0,041 |
| 6 | 0,393 | 0,358 | +0,035 |
| 5 | 0,470 | 0,460 | +0,010 |
| 4 | 0,644 | 0,664 | −0,020 |
| 3 | 0,981 | 1,074 | −0,093 |
| 2 | 1,492 | 1,497 | −0,005 |
| 1 | 1,897 | 1,893 | +0,004 |

I residui restano entro metà dell'incertezza statistica di ciascun punto, e il più grande, nella quinta riga, vale poco meno della metà di quella su quel valore. Il programma lo attribuisce a una fluttuazione: con quaranta colture, l'incertezza su una frazione di quindici su quaranta vale circa tre colture, cioè un intervallo ampio su $m$.

| Colture senza mutanti | m | Incertezza su m |
|---|---|---|
| 31 su 40 | 0,255 | ±0,09 |
| 15 su 40 | 0,981 | ±0,20 |
| 6 su 40 | 1,897 | ±0,38 |

L'incertezza cresce con $m$, quindi i pozzi superficiali richiedono più colture parallele per la stessa precisione, e la relazione di stagione lo segnala come modifica da adottare.

## Che cosa la serie stabilisce {#stabilisce}

**Primo punto.** La relazione fra dose e numero di eventi mutazionali è lineare entro l'intervallo esplorato, senza soglia apparente.

**Secondo punto.** Il contributo spontaneo domina fino a circa un milligray in trenta giorni, cioè fino al pozzo numero sei.

**Terzo punto.** La dose di raddoppio del ceppo di controllo vale due milligray, quindi la superficie del pianeta raddoppia il tasso di mutazione di una popolazione dormiente in circa cinque giorni.

Il terzo punto è il risultato che la relazione di stagione riporta per primo, perché fissa la scala temporale di tutto il programma.

## Il controllo dei ceppi deficitari {#deficitari}

Accanto al ceppo di controllo la serie comprende tre ceppi privi di un sistema di riparazione, esposti negli stessi pozzi.

| Pozzo | Controllo | Privo di appaiamenti | Privo di escissione di base |
|---|---|---|---|
| 10 | 0,255 | 14,8 | 1,89 |
| 6 | 0,393 | 16,7 | 2,46 |
| 4 | 0,644 | 20,1 | 3,52 |
| 2 | 1,492 | 31,8 | 7,04 |
| 1 | 1,897 | 38,2 | 9,01 |

La prima riga mostra i tassi spontanei, molto diversi fra loro, e le righe successive l'effetto della dose.

Il confronto corretto non è fra i valori assoluti, bensì fra gli incrementi rispetto al pozzo di controllo.

| Ceppo | Incremento dal pozzo 10 al pozzo 1 | Incremento relativo |
|---|---|---|
| controllo | +1,64 | +644 % |
| privo di appaiamenti | +23,4 | +158 % |
| privo di escissione di base | +7,12 | +377 % |

La seconda colonna in valore assoluto favorisce il ceppo privo di appaiamenti, la terza in valore relativo il controllo, e le due letture rispondono a domande diverse.

| Domanda | Colonna da usare |
|---|---|
| quante mutazioni in più produce la radiazione | assoluta |
| quanto la radiazione pesa rispetto al fondo | relativa |
| quale ceppo risente di più della radiazione | assoluta, divisa per la dose |

La terza riga definisce la grandezza che la relazione di stagione adotta, cioè la resa per unità di dose, e il programma la riporta in tutte le tabelle proprio per evitare l'ambiguità fra le prime due.

| Ceppo | Resa per milligray |
|---|---|
| controllo | 0,130 |
| privo di appaiamenti | 1,86 |
| privo di escissione di base | 0,565 |

La seconda riga è quattordici volte la prima, e misura quanto la riparazione degli appaiamenti scorretti contribuisca anche alla correzione dei danni da radiazione, nonostante il suo ruolo principale riguardi gli errori di replicazione.

## Domande {#esercizi}

::: esercizio Da P₀ a m [base]
Con 15 colture su 40 senza mutanti, quale numero di eventi per coltura?
>>> soluzione
$P_0 = 15/40 = 0{,}375$, quindi $m = -\ln 0{,}375 = 0{,}98$.
:::

::: esercizio La dose di raddoppio [medio]
Con m₀ = 0,255 e k = 0,130 per mGy, quale dose raddoppia il numero di eventi?
>>> soluzione
Serve $kD = m_0$, cioè $D = 0{,}255/0{,}130 = 1{,}96$ mGy.
:::

::: esercizio L'incertezza crescente [avanzato]
Perché l'incertezza su m cresce quando le colture senza mutanti diminuiscono?
>>> soluzione
Perché $m$ dipende dal logaritmo della frazione di colture senza mutanti, e la derivata del logaritmo cresce al diminuire dell'argomento. Con trentuno colture su quaranta un errore di conteggio di una coltura sposta $m$ di tre centesimi, mentre con sei su quaranta lo sposta di diciassette.
:::
