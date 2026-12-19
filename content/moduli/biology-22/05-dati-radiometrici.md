---
id: m05
titolo: Un anno locale di misure radiometriche
sottotitolo: Flusso, albedo e temperatura lungo l'orbita
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: flusso stellare; albedo; temperatura di equilibrio; bilancio radiativo; legge dell'inverso del quadrato
fonti: quaderno della zona di {{colonia}}, serie radiometrica; bilanci della stazione di {{colonia}}; Libro della galassia, capitolo «La zona abitabile», sezione Il flusso di una stella
c-gr: g/9.81
c-fluxp: 100*flux
---

La stazione radiometrica sull'altopiano registra flusso, albedo e temperatura ogni dieci minuti, e questo modulo mette a confronto un anno locale completo di {{year|1}} giorni terrestri.

## La serie {#serie}

| Grandezza | Valore |
|---|---|
| letture per anno locale | 137 325 |
| intervallo fra le letture | 10 minuti |
| grandezze registrate a ogni lettura | flusso, albedo, temperatura del suolo, radiazione infrarossa |
| interruzioni per manutenzione | 4, per un totale di 11 giorni terrestri |

La quarta riga rappresenta l'uno virgola due per cento della serie, e il quaderno della zona la riporta perché le medie annuali vanno calcolate sui dati presenti invece che su un anno pieno.

| Grandezza | Media annuale | Minimo | Massimo |
|---|---|---|---|
| flusso a mezzogiorno | 3 010 watt al metro quadrato | 2 946 | 3 078 |
| albedo | 0,2396 | 0,2104 | 0,2871 |
| temperatura del suolo | {{Tc|1}} gradi | 13 | 84 |
| radiazione infrarossa discendente | 27 watt al metro quadrato | 14 | 41 |

La seconda riga mostra una variazione del trentasei per cento fra minimo e massimo, molto superiore a quella del flusso, e la sezione seguente ne individua la causa.

## La variazione dell'albedo {#albedo}

| Periodo dell'anno locale | Albedo medio | Causa |
|---|---|---|
| dal giorno 1 al 240 | 0,2131 | nessun ghiaccio stagionale |
| dal 241 al 480 | 0,2642 | calotta meridionale estesa |
| dal 481 al 720 | 0,2558 | calotta in regressione |
| dal 721 al 954 | 0,2224 | nessun ghiaccio stagionale |

Le quattro righe seguono l'inclinazione dell'asse, pari a {{tilt|1}} gradi, che rende le stagioni marcate nonostante l'orbita quasi circolare.

| Grandezza | Valore |
|---|---|
| escursione dell'albedo nell'anno | 0,051 |
| effetto sulla temperatura di equilibrio | 5,3 gradi |
| escursione del flusso nell'anno | 4,5 per cento |
| effetto sulla temperatura di equilibrio | 3,5 gradi |

La seconda riga eccede la quarta, e questo è il risultato che la stazione considera più significativo: su {{pianeta}} l'albedo varia più del flusso e pesa di più sul bilancio.

## Il confronto con il calcolo {#calcolo}

| Periodo | Temperatura di equilibrio calcolata | Media misurata del suolo | Differenza |
|---|---|---|---|
| dal giorno 1 al 240 | 320,8 kelvin | 323,6 | 2,8 |
| dal 241 al 480 | 315,7 | 318,6 | 2,9 |
| dal 481 al 720 | 316,5 | 319,3 | 2,8 |
| dal 721 al 954 | 320,0 | 322,8 | 2,8 |

L'ultima colonna resta costante entro il dieci per cento, e questa costanza conferma che l'effetto serra di {{pianeta}} è indipendente dalla stagione, come ci si attende da un'atmosfera priva di vapore acqueo.

| Confronto con la Terra | {{pianeta}} | Terra |
|---|---|---|
| variazione stagionale dell'effetto serra | sotto il dieci per cento | oltre il trenta |
| causa della variazione terrestre | vapore acqueo e nubi | non applicabile |

La seconda riga individua il meccanismo assente qui, perché su {{pianeta}} il vapore acqueo in atmosfera è trascurabile in ogni stagione.

## Che cosa la serie decide {#decide}

| Decisione | Dato usato |
|---|---|
| dimensionamento delle schermature delle serre | flusso massimo a mezzogiorno |
| programmazione delle uscite | temperatura del suolo |
| verifica del modello radiativo | differenza fra calcolo e misura |
| stima dell'albedo del pianeta per i cataloghi | media annuale |

L'ultima riga è il contributo che la stazione fornisce all'archivio del settore, perché l'albedo misurato dal suolo integra quello ricavato dalle osservazioni orbitali.

| Metodo | Albedo | Incertezza |
|---|---|---|
| misura dal suolo, media annuale | 0,2396 | 0,0096 |
| osservazione dall'orbita | 0,245 | 0,018 |
| differenza | 0,0054 | compatibile |

L'ultima riga mostra che i due metodi concordano, e Baldracchi annota nel quaderno della zona che la misura dal suolo ha incertezza minore e copertura peggiore, quindi le due si integrano invece di sostituirsi.

## Le interruzioni e il loro effetto {#interruzioni}

| Interruzione | Durata | Giorno locale | Causa |
|---|---|---|---|
| prima | 3 giorni terrestri | 112 | sostituzione del radiometro |
| seconda | 2 | 318 | tempesta di polvere, strumenti ritirati |
| terza | 4 | 507 | taratura dell'albedometro |
| quarta | 2 | 844 | guasto all'alimentazione |

La seconda riga coincide con il periodo di albedo massimo, e il quaderno della zona annota che i tre giorni mancanti cadono proprio dove la grandezza varia più in fretta.

| Metodo di riempimento della lacuna | Albedo stimato per i giorni mancanti |
|---|---|
| media dei giorni adiacenti | 0,2701 |
| interpolazione lineare | 0,2688 |
| media stagionale | 0,2642 |
| differenza sulla media annuale | sotto 0,0004 |

L'ultima riga mostra che la scelta del metodo non influisce sul risultato annuale, e la stazione adotta l'interpolazione lineare per uniformità con le serie precedenti.

## Il ciclo giornaliero {#giornaliero}

| Ora locale | Flusso | Temperatura del suolo | Radiazione infrarossa discendente |
|---|---|---|---|
| alba | 0 | 13 gradi | 15 watt al metro quadrato |
| tre ore dopo l'alba | 1 420 watt al metro quadrato | 41 | 22 |
| mezzogiorno | 3 010 | 84 | 38 |
| tre ore prima del tramonto | 1 380 | 62 | 29 |
| tramonto | 0 | 38 | 21 |

La differenza fra la seconda riga e la quarta, a flussi quasi uguali, misura l'inerzia termica del suolo, che su {{pianeta}} corrisponde a circa due ore di ritardo.

| Grandezza | Valore |
|---|---|
| ritardo del massimo di temperatura rispetto al mezzogiorno | 1,9 ore |
| inerzia termica del basalto | 1 450 unità del sistema internazionale |
| profondità di penetrazione dell'onda termica giornaliera | 23 centimetri |
| profondità dell'onda stagionale | 4,7 metri |

L'ultima riga è la profondità sotto la quale la temperatura resta costante tutto l'anno locale, e il programma vi colloca i sensori di riferimento del gradiente geotermico.

## Le tempeste di polvere {#tempeste}

| Episodio della stagione | Durata | Riduzione del flusso al suolo | Albedo apparente |
|---|---|---|---|
| primo, giorno 118 | 6 giorni terrestri | 31 per cento | 0,38 |
| secondo, giorno 316 | 11 | 54 | 0,46 |
| terzo, giorno 702 | 4 | 22 | 0,34 |

La seconda riga è l'episodio che ha imposto il ritiro degli strumenti, e il quaderno della zona annota che durante una tempesta l'albedo apparente misurato dal suolo descrive la polvere in sospensione invece della superficie.

| Grandezza durante il secondo episodio | Valore |
|---|---|
| flusso al suolo a mezzogiorno | 1 385 watt al metro quadrato |
| temperatura massima del suolo | 51 gradi |
| temperatura minima notturna | 29 |
| escursione giornaliera | 22 gradi, contro i 71 ordinari |

L'ultima riga mostra l'effetto della polvere sul ciclo termico: assorbe di giorno e irraggia di notte, quindi riduce l'escursione di oltre due terzi.

## Domande {#esercizi}

::: esercizio La grandezza che varia di più [base]
Fra flusso e albedo, quale varia di più nell'anno locale?
>>> soluzione
L'albedo: varia del trentasei per cento fra minimo e massimo, contro il quattro e mezzo per cento del flusso, e pesa sulla temperatura di equilibrio per 5,3 gradi contro 3,5.
:::

::: esercizio La differenza costante [medio]
Che cosa indica una differenza fra calcolo e misura costante lungo l'anno?
>>> soluzione
Che l'effetto serra resta indipendente dalla stagione. Su {{pianeta}} l'atmosfera contiene anidride carbonica in quantità fissa e vapore acqueo trascurabile, quindi la sua emissività resta la stessa mentre flusso e albedo cambiano.
:::

::: esercizio Due metodi per l'albedo [avanzato]
Perché le misure dal suolo e dall'orbita si integrano invece di sostituirsi?
>>> soluzione
Perché hanno pregi complementari. La misura dal suolo confronta il flusso incidente e quello riflesso nello stesso punto, con strumenti tarati e incertezza del quattro per cento, e descrive una sola località. L'osservazione dall'orbita copre l'intero pianeta e integra su tutte le superfici, con incertezza maggiore perché deve correggere l'angolo di vista e la distanza. I due valori, 0,2396 e 0,245, concordano entro l'incertezza, e questo accordo convalida l'estensione della misura locale all'intero pianeta.
:::
