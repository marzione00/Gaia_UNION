---
id: m12
titolo: Quanta energia per sciogliere la calotta
sottotitolo: Stima dal calore latente e dal bilancio radiativo
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: albedo; retroazione del ghiaccio e dell'albedo; bilancio radiativo; equilibri multipli; temperatura di equilibrio
fonti: quaderno del clima di {{colonia}}, stime di transizione; J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; Libro della galassia, capitolo «Atmosfere, effetto serra e clima», sezione Retroazioni e sensibilità climatica
c-gr: g/9.81
c-albp: 100*albedo
---

Il frammento di meteorite ferroso incastrato nel ghiaccio a due chilometri dall'insediamento segna il punto di riferimento delle misure di spessore, e la stima che segue parte dai dati raccolti lì.

## I dati di partenza {#dati}

| Grandezza | Valore |
|---|---|
| spessore medio della calotta | 340 metri |
| superficie coperta | 0,93 della superficie del pianeta |
| raggio del pianeta | {{R|0}} chilometri |
| densità del ghiaccio | 917 chilogrammi al metro cubo |
| calore latente di fusione | 334 chilojoule al chilogrammo |

La prima riga proviene dal profilo radar, e il quaderno del clima annota che lo spessore varia da 90 metri all'equatore a oltre 600 ai poli.

| Grandezza derivata | Calcolo | Risultato |
|---|---|---|
| superficie del pianeta | $4\pi R^2$ | 6,92×10¹⁴ metri quadrati |
| superficie coperta | per 0,93 | 6,44×10¹⁴ |
| volume del ghiaccio | per 340 metri | 2,19×10¹⁷ metri cubi |
| massa del ghiaccio | per 917 | 2,01×10²⁰ chilogrammi |

L'ultima riga è la massa da fondere, e il quaderno la confronta con i 2,7×10¹⁹ chilogrammi della calotta antartica terrestre: sette volte e mezzo.

## L'energia necessaria {#energia}

| Termine | Valore |
|---|---|
| riscaldamento del ghiaccio da {{T|2}} a 273,15 kelvin | 1,9×10²⁵ joule |
| fusione completa | 6,7×10²⁵ joule |
| complessivo | 8,6×10²⁵ joule |
| confronto con l'energia assorbita in un anno locale | 1,5×10²⁵ joule |

L'ultima riga è l'energia assorbita dal pianeta in un anno locale allo stato attuale, e il rapporto con la riga precedente vale 5,7.

| Scenario | Energia aggiuntiva disponibile | Tempo per fondere la calotta |
|---|---|---|
| albedo da 0,56 a 0,38 | 41 per cento in più | 14 anni locali |
| albedo da 0,56 a 0,22 | 77 per cento in più | 7 anni locali |
| nessuna variazione | nessuna | mai |

Le prime due righe presuppongono che l'albedo cambi prima della fusione, cioè l'inverso di quanto accade: il quaderno del clima le riporta per mostrare che il problema è circolare.

## Il carattere circolare del problema {#circolare}

| Elemento | Contenuto |
|---|---|
| l'albedo scende quando il ghiaccio si scioglie | sì |
| il ghiaccio si scioglie quando l'albedo scende | sì |
| nessuno dei due può iniziare da solo | corretto |
| serve una causa esterna | aumento dei gas serra o del flusso |

La quarta riga individua l'unica via di uscita, e la stima precedente mostra che una volta iniziata la transizione si completa in tempi brevi.

| Fase della transizione | Durata stimata |
|---|---|
| accumulo dell'anidride carbonica fino alla soglia | oltre 10¹⁰ anni locali |
| fusione della calotta una volta superata la soglia | da 7 a 14 anni locali |
| rapporto | oltre 10⁹ |

L'ultima riga descrive il carattere brusco della transizione, e il quaderno del clima la riporta come il motivo per cui gli stati intermedi non si osservano.

## Le ipotesi {#ipotesi}

| Ipotesi | Incertezza |
|---|---|
| spessore medio della calotta | 20 per cento |
| frazione di superficie coperta | 3 per cento |
| calore latente alla pressione locale | 1 per cento |
| frazione dell'energia che raggiunge il ghiaccio | 30 per cento |

L'ultima riga è l'incertezza dominante, perché parte dell'energia aggiuntiva riscalda l'atmosfera e viene riemessa invece di fondere ghiaccio.

| Esito con le ipotesi sfavorevoli | Valore |
|---|---|
| massa del ghiaccio | 2,5×10²⁰ chilogrammi |
| energia necessaria | 1,1×10²⁶ joule |
| tempo con albedo 0,22 | 9 anni locali |

L'ultima riga resta dello stesso ordine di grandezza, e il quaderno del clima annota che la conclusione sulla brevità della transizione non dipende dalle ipotesi.

Diagne annota che la stessa stima, applicata alla serra della colonia, dà il consumo del fondiglaccio: fondere un metro cubo di ghiaccio locale richiede 3,9×10⁸ joule, cioè 109 chilowattora, e questo fissa il costo dell'acqua in {{colonia}}.

## La calotta misurata {#calotta}

| Grandezza | Valore | Metodo |
|---|---|---|
| spessore all'equatore | 90 metri | radar da terra |
| spessore a quarantacinque gradi | 310 | radar da terra |
| spessore ai poli | oltre 600 | radar orbitale |
| spessore medio pesato sull'area | 340 | combinazione |

La prima riga è il valore minimo, e il quaderno del clima annota che corrisponde alla fascia in cui l'insolazione è massima e la sublimazione più intensa.

| Grandezza | Valore |
|---|---|
| perdita per sublimazione all'equatore | 0,8 millimetri per anno locale |
| accumulo per deposizione ai poli | 0,5 millimetri per anno locale |
| trasporto implicato | 2,4×10¹¹ chilogrammi per anno locale |
| tempo per riequilibrare lo spessore | oltre 10⁵ anni locali |

L'ultima riga descrive un ciclo lentissimo che trasporta ghiaccio dall'equatore ai poli, e il programma lo considera il solo processo attivo sulla superficie del pianeta.

## Il fondiglaccio della colonia {#fondiglaccio}

| Grandezza | Valore |
|---|---|
| consumo di acqua della colonia | 1,9 metri cubi al giorno locale |
| energia per fondere un metro cubo | 109 chilowattora |
| energia giornaliera per l'acqua | 207 chilowattora |
| frazione del consumo energetico della colonia | 0,21 |

L'ultima riga colloca il fondiglaccio fra le voci principali del bilancio energetico, e il quaderno del clima annota che su un pianeta ghiacciato l'acqua costa energia invece di essere gratuita.

| Soluzione adottata | Risparmio |
|---|---|
| recupero del calore dall'acqua di scarico | 34 per cento |
| preriscaldamento con il calore di scarto degli impianti | 22 per cento |
| fusione a pressione ridotta | nessuno, il calore latente non dipende dalla pressione |
| riuso dell'acqua, con recupero del 94 per cento | riduce il consumo invece dell'energia unitaria |

L'ultima riga è l'intervento di gran lunga più efficace, e Diagne annota che il consumo di 1,9 metri cubi al giorno locale è già il residuo dopo il recupero.

## Domande {#esercizi}

::: esercizio La massa del ghiaccio [base]
Calcola la massa della calotta di {{pianeta}}.
>>> soluzione
Superficie $4\pi R^2=6{,}92\times10^{14}$ metri quadrati, per 0,93 di copertura e 340 metri di spessore dà 2,19×10¹⁷ metri cubi, che per 917 chilogrammi al metro cubo danno 2,01×10²⁰ chilogrammi.
:::

::: esercizio Il costo dell'acqua [medio]
Quanta energia serve per fondere un metro cubo di ghiaccio locale?
>>> soluzione
Riscaldare 917 chilogrammi da {{T|2}} a 273,15 kelvin richiede circa 8,8×10⁷ joule con un calore specifico di 2 000 joule per chilogrammo e kelvin, e la fusione altri 3,06×10⁸: in tutto 3,9×10⁸ joule, cioè 109 chilowattora.
:::

::: esercizio Il problema circolare [avanzato]
Perché la stima dell'energia non dice quando il pianeta uscirà dallo stato ghiacciato?
>>> soluzione
Perché l'energia aggiuntiva necessaria dipende dall'albedo, e l'albedo dipende dalla fusione già avvenuta: le due grandezze si determinano a vicenda. La stima mostra soltanto che una volta superata la soglia la transizione si completa in una decina di anni locali, mentre l'accumulo di anidride carbonica che la innescherebbe richiede oltre dieci miliardi di anni locali. Il rapporto fra i due tempi supera il miliardo, e questo spiega perché un pianeta si trovi quasi sempre in uno dei due stati stabili invece che in transizione.
:::
