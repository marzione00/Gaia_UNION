---
id: m11
titolo: Il banco del sequenziamento
sottotitolo: Dalla carota alla sequenza, in diciotto ore
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: DNA; DNA polimerasi; appaiamento delle basi; contaminazione; codice genetico
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §12.5; Procedura del laboratorio di {{colonia}}, schede 9-14; Libro della galassia, capitolo «DNA, codice genetico ed espressione», sezione Il codice come firma
c-gr: g/9.81
---

L'avamposto a metà strada fra {{colonia}} e il fronte dei seracchi ospita il banco di sequenziamento, posto lì per accorciare il tempo fra il prelievo e l'analisi.

Il modulo descrive il percorso di un campione, con i tempi e i punti in cui può fallire.

## Le fasi {#fasi}

| Fase | Durata | Strumento |
|---|---|---|
| fusione controllata della carota | 2 h | bagno termostatato a 4 °C |
| estrazione del DNA | 1 h 30 | colonne a scambio ionico |
| quantificazione | 20 min | fluorimetro |
| frammentazione | 30 min | sonicatore |
| preparazione della libreria | 3 h | reagenti enzimatici |
| amplificazione | 2 h | termociclatore |
| sequenziamento | 8 h | sequenziatore a nanopori |
| analisi delle letture | 1 h | calcolatore del laboratorio |

Il totale supera le diciotto ore, cioè meno di un giorno locale, che su questo pianeta dura {{dayH|1}} ore.

La coincidenza è sfruttata: una campagna preleva di giorno e analizza di notte, e il turno di notte produce i risultati che decidono i prelievi del giorno successivo.

## Perché un sequenziatore a nanopori {#nanopori}

| Tecnica | Lunghezza delle letture | Errore per base | Dimensione dell'apparecchio |
|---|---|---|---|
| sintesi con terminatori reversibili | 150-300 basi | 10⁻³ | un banco intero |
| nanopori | 10 000-100 000 basi | 5×10⁻² | palmare |
| sequenziamento a lettura singola in tempo reale | 15 000 basi | 10⁻² | un banco intero |

La seconda riga mostra il compromesso: i nanopori sbagliano una base su venti e leggono tratti centinaia di volte più lunghi.

Per il lavoro della colonia la lunghezza conta più della precisione, perché un campione antico è frammentato e la domanda è quali frammenti esistano invece di quale sia la loro sequenza esatta.

L'errore elevato si compensa leggendo lo stesso tratto molte volte.

| Letture sovrapposte | Errore residuo per base |
|---|---|
| 1 | 5×10⁻² |
| 5 | 3×10⁻⁴ |
| 10 | 1×10⁻⁶ |
| 30 | sotto 10⁻⁹ |

La terza riga corrisponde alla copertura che il laboratorio richiede per dichiarare una sequenza, e la quarta a quella usata per i campioni da archiviare.

## Che cosa misura il fluorimetro {#fluorimetro}

La quantificazione usa una molecola che emette luce soltanto quando si inserisce fra le coppie di basi di una doppia elica.

| Campione | DNA recuperato per grammo di ghiaccio |
|---|---|
| superficie, entro 10 cm | 4,2 ng |
| 1 m di profondità | 0,9 ng |
| 10 m | 0,21 ng |
| 20 m | 0,07 ng |

La diminuzione con la profondità segue la degradazione del DNA nel ghiaccio, con un tempo di dimezzamento stimato in milleduecento anni locali a questa temperatura.

| Profondità | Età | Frazione attesa dalla sola degradazione |
|---|---|---|
| 1 m | 125 anni | 93 % |
| 10 m | 1 250 anni | 49 % |
| 20 m | 2 500 anni | 24 % |

Il confronto fra le due tavole mostra uno scarto: a venti metri si recupera l'uno e sette per cento del DNA superficiale, mentre la sola degradazione ne prevedeva il ventiquattro.

La differenza indica che la quantità iniziale era minore, cioè che la superficie è arricchita dalla presenza della colonia, e il registro delle lettere usa questo scarto come stima indipendente del contributo antropico.

## Dove il percorso fallisce {#fallimenti}

| Punto di guasto | Frequenza | Segnale |
|---|---|---|
| estrazione a vuoto | 18 % dei campioni profondi | fluorimetro sotto la soglia |
| libreria non formata | 6 % | nessuna amplificazione |
| poro ostruito | 3 % dei pori per corsa | caduta della corrente |
| contaminazione da tracciante | 4 % | sequenza sintetica fra le letture |

La prima riga è la più frequente e la meno grave, perché indica semplicemente che il campione conteneva troppo poco materiale.

Kazimierz Wisniewski annota nel registro che il banco è stato scelto per la sua riparabilità invece che per le sue prestazioni: quasi ogni componente meccanico si sostituisce con pezzi stampati nella colonia, e in cinque stagioni il banco è rimasto fermo per undici giorni in tutto.

## La manutenzione {#manutenzione}

Il banco richiede controlli periodici, e il registro delle lettere ne conserva il calendario insieme ai tempi di fermo.

| Operazione | Frequenza | Durata |
|---|---|---|
| taratura del fluorimetro con standard noto | ogni serie | 15 min |
| sostituzione della cella a nanopori | ogni 6 corse | 30 min |
| controllo della temperatura del termociclatore | settimanale | 20 min |
| pulizia del sonicatore | mensile | 1 h |
| verifica della resa di estrazione con DNA sintetico | mensile | 3 h |

L'ultima riga è la più lunga e la più importante, perché la resa di estrazione entra come fattore in ogni stima di quantità.

| Mese della quinta stagione | Resa di estrazione misurata |
|---|---|
| primo | 32 % |
| secondo | 30 % |
| terzo | 29 % |
| quarto | 18 % |
| quarto, dopo sostituzione delle colonne | 31 % |

La quarta riga mostra un calo che la verifica mensile ha intercettato, dovuto alla saturazione delle colonne a scambio ionico.

Senza quel controllo, tutte le stime del quarto mese avrebbero sottostimato del quaranta per cento la quantità di DNA presente nei campioni.

| Componente | Durata attesa | Sostituito nella colonia |
|---|---|---|
| cella a nanopori | 6 corse | no, importata |
| colonne a scambio ionico | 200 estrazioni | no, importate |
| punta del sonicatore | 2 000 cicli | sì, tornita |
| pompa peristaltica | 1 anno locale | sì, stampata |
| lampada del fluorimetro | 3 anni locali | no, importata |

Le righe con risposta negativa nella terza colonna definiscono la dipendenza del programma dai rifornimenti, e la relazione di stagione le elenca come vincolo principale sulla pianificazione.

Kazimierz Wisniewski annota che il banco funziona per centosessanta giorni l'anno locale, limitati dalle celle disponibili invece che dai guasti, e che la scorta di celle decide quante carote valga la pena prelevare.

## Domande {#esercizi}

::: esercizio La copertura necessaria [base]
Con un errore per base di 5×10⁻² e dieci letture sovrapposte, quale errore residuo?
>>> soluzione
Circa $10^{-6}$ per base, perché un errore nella sequenza finale richiede che la maggioranza delle letture sbagli nello stesso punto e nello stesso modo.
:::

::: esercizio Perché i nanopori [medio]
Perché la colonia preferisce una tecnica con errore cinquanta volte maggiore?
>>> soluzione
Perché legge tratti di decine di migliaia di basi invece di centinaia, e l'apparecchio è trasportabile. Per campioni antichi e frammentati la lunghezza delle letture conta più della precisione per base, che si recupera con letture sovrapposte.
:::

::: esercizio Lo scarto nelle rese [avanzato]
A 20 m si recupera l'1,7 per cento del DNA superficiale, mentre la degradazione ne prevede il 24. Come si interpreta?
>>> soluzione
Lo scarto indica che la quantità iniziale negli strati profondi era inferiore a quella attuale in superficie, quindi che la superficie è arricchita da una fonte recente. Il calcolo si imposta confrontando la resa osservata con quella attesa: se il ghiaccio profondo fosse partito dalla stessa concentrazione, a venti metri si recupererebbe un quarto del valore superficiale, cioè circa un nanogrammo per grammo, mentre se ne misurano sette centesimi.
:::
