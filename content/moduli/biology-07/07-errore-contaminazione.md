---
id: m07
titolo: L'amminoacido che veniva dal guanto
sottotitolo: Contaminazione, controlli e un esperimento invalidato
tipo: errore
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: esperimento di Miller; sintesi di Strecker; acido cianidrico; aldeidi
fonti: J. L. Bada et al., Science 322, 404 (2008); D. P. Glavin et al., Meteoritics and Planetary Science 41, 889 (2006); Libro della galassia, capitolo «Miller-Urey e la sintesi prebiotica», sezione L'esperimento del 1953
c-gr: g/9.81
---

L'avamposto abbandonato a dodici chilometri da {{colonia}} ha ospitato il primo laboratorio di chimica prebiotica della colonia, e i suoi dati sono stati ritirati per intero.

Il registro delle pozze conserva la vicenda come promemoria, e questo modulo la ricostruisce.

## Il risultato che sembrava buono {#sembrava}

La prima campagna aveva misurato, in un apparecchio alimentato con l'atmosfera locale e senza tampone, concentrazioni di amminoacidi sorprendentemente alte.

| Prodotto | Misura della prima campagna (µmol/L) | Valore atteso dalla letteratura |
|---|---|---|
| glicina | 94 | pochi µmol/L |
| alanina | 41 | sotto 1 µmol/L |
| serina | 28 | assente negli esperimenti |
| acido glutammico | 19 | assente negli esperimenti |
| leucina | 12 | assente negli esperimenti |

Le ultime tre righe erano il problema. La serina, l'acido glutammico e la leucina non si formano nelle sintesi di tipo Miller con atmosfere neutre, e la loro presenza avrebbe richiesto una chimica nuova.

Il gruppo di allora interpretò il risultato come una scoperta.

## Il controllo che mancava {#mancava}

Il difetto era l'assenza di un bianco di procedura, cioè di un apparecchio identico fatto funzionare senza energia.

Quando il bianco venne finalmente eseguito, diede quasi gli stessi valori.

| Prodotto | Esperimento (µmol/L) | Bianco (µmol/L) | Differenza |
|---|---|---|---|
| glicina | 94 | 86 | 8 |
| alanina | 41 | 39 | 2 |
| serina | 28 | 29 | −1 |
| acido glutammico | 19 | 18 | 1 |
| leucina | 12 | 13 | −1 |

Tutte le differenze sono dentro l'incertezza, quindi l'intero segnale veniva dalla contaminazione.

## Da dove veniva {#dove}

L'indagine durò sette settimane e individuò tre sorgenti.

**Prima sorgente: i guanti.** I guanti in lattice usati allora rilasciano amminoacidi in acqua calda, perché il lattice naturale contiene proteine. Il contributo misurato, su un guanto immerso un'ora in acqua a novanta gradi, è di circa centotrenta micromoli per litro di amminoacidi totali.

**Seconda sorgente: la polvere.** L'aria della colonia contiene particelle organiche dalle serre, e un apparecchio aperto per il montaggio ne raccoglie.

**Terza sorgente: l'acqua.** L'acqua di alimentazione era distillata una volta sola, e conteneva amminoacidi residui.

| Sorgente | Contributo stimato (µmol/L) | Firma |
|---|---|---|
| guanti in lattice | 130 | profilo delle proteine vegetali |
| polvere dell'aria | 32 | variabile, con zuccheri |
| acqua di alimentazione | 23 | glicina prevalente |

La colonna delle firme è ciò che ha permesso di attribuire le quote: il profilo delle proteine vegetali, con serina, acido glutammico e leucina abbondanti, corrisponde esattamente alle tre righe anomale della prima tabella.

## Perché il profilo tradisce {#profilo}

La contaminazione biologica ha un profilo riconoscibile, e confrontarlo con quello delle sintesi abiotiche è il controllo più rapido.

| Caratteristica | Sintesi abiotica | Contaminazione biologica |
|---|---|---|
| amminoacidi presenti | molti, anche non proteici | i venti delle proteine |
| abbondanza relativa | decresce con il numero di atomi di carbonio | nessuna regolarità |
| isomeri di struttura | tutti i possibili | soltanto quelli alfa |
| chiralità | racemo | forma L |
| amminoacidi con zolfo | rari, presenti con solfuro | cisteina e metionina sempre |

La riga della chiralità è il controllo definitivo, e la prima campagna non lo aveva eseguito.

La rianalisi dei campioni conservati ha mostrato eccessi della forma L fra il settanta e il novantacinque per cento su tutti gli amminoacidi misurati, cioè un profilo biologico puro.

## Il protocollo che ne è uscito {#protocollo}

La colonia ha adottato otto regole, che il registro elenca in ordine di importanza.

1. Un bianco di procedura, senza energia, in ogni serie.
2. Vetreria ricotta a cinquecento gradi prima di ogni uso.
3. Guanti in nitrile invece che in lattice.
4. Acqua distillata due volte e verificata.
5. Montaggio dell'apparecchio sotto cappa a flusso laminare.
6. Misura della chiralità su ogni serie.
7. Ricerca di almeno un amminoacido non proteico come indicatore di sintesi vera.
8. Conservazione di un terzo di ogni campione, mai analizzato.

La settima regola è quella che il laboratorio considera più utile: la presenza di acido alfa-amminobutirrico, che la vita terrestre non usa nelle proteine, è la prova positiva che la sintesi sta avvenendo.

| Serie | Acido alfa-amminobutirrico (µmol/L) | Eccesso L medio |
|---|---|---|
| prima campagna | sotto la rivelabilità | 70-95 % |
| campagne successive | 3-18 | 0-4 % |

Le due righe sono la differenza fra un esperimento che misura se stesso e uno che misura il laboratorio.

## Domande {#esercizi}

::: esercizio Il bianco [base]
Che cos'è un bianco di procedura in un esperimento di tipo Miller, e che cosa misura?
>>> soluzione
È un apparecchio identico fatto funzionare senza la sorgente di energia, con gli stessi gas, la stessa vetreria e la stessa acqua. Misura tutto ciò che compare senza che la sintesi avvenga, cioè la contaminazione introdotta dalla procedura.
:::

::: esercizio La firma della contaminazione [medio]
Perché la presenza di serina e leucina in quantità confrontabili con la glicina indicava una contaminazione?
>>> soluzione
Perché le sintesi abiotiche producono abbondanze decrescenti con il numero di atomi di carbonio, quindi la glicina dovrebbe dominare di molto, e perché serina e leucina richiedono aldeidi che in atmosfera neutra sono rarissime. Un profilo piatto fra molecole di dimensioni diverse corrisponde invece alla composizione delle proteine.
:::

::: esercizio Il controllo positivo [avanzato]
La settima regola richiede di cercare un amminoacido non proteico. Spiegare perché sia un controllo più forte dei bianchi, e quali limiti abbia.
>>> soluzione
È più forte perché fornisce una prova positiva invece che un'esclusione: un bianco pulito dice che la contaminazione è piccola in quella serie, mentre la presenza di un amminoacido che nessun organismo mette nelle proteine dimostra che la sintesi abiotica sta producendo qualcosa.
:::
