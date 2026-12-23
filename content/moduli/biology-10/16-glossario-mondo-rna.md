---
id: m16
titolo: Glossario del mondo a RNA
sottotitolo: Ventitré termini, con le distinzioni che contano
tipo: glossario
livello: base
minuti: 30
luogo: minore:attrezzatura
concetti: ribozima; aptamero; spazio delle sequenze; soglia d'errore; nucleotidi attivati
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., glossario; G. F. Joyce, Nature 418, 214 (2002); Libro della galassia, capitolo «Il mondo a RNA», sezione Glossario
c-gr: g/9.81
---

L'armadio dell'attrezzatura nel corridoio del laboratorio porta sullo sportello l'elenco dei termini che il programma usa, scritto perché ogni nuovo arrivato lo legga prima di entrare in sala.

Il modulo lo riproduce con le definizioni per esteso.

## Molecole {#molecole}

**Nucleotide.** Unità composta da uno zucchero a cinque atomi di carbonio, una base azotata e almeno un gruppo fosfato. Nell'RNA lo zucchero è il ribosio.

**Nucleotide attivato.** Nucleotide il cui fosfato porta un gruppo uscente che rende la formazione del legame spontanea. Nei laboratori si usano gli imidazolidi, nella chimica prebiotica si ipotizzano fosfati ciclici.

**Oligonucleotide.** Catena corta, convenzionalmente fino a una cinquantina di unità.

**Stampo.** Filamento la cui sequenza determina quella del filamento in formazione.

**Filamento complementare.** Filamento con la sequenza appaiata allo stampo, quindi diverso da esso e sufficiente a ricostruirlo.

**Ribozima.** Molecola di RNA con attività catalitica. Il termine richiede ricambio del substrato, quindi un RNA che reagisce una volta su se stesso è autocatalitico invece che ribozima in senso stretto.

**Aptamero.** Molecola di RNA o DNA selezionata per legare un bersaglio. Lega senza catalizzare.

**TNA.** Acido treosonucleico, con treosio al posto del ribosio. Si appaia con l'RNA, e dal 2021 se ne conoscono alcuni catalizzatori, che tagliano o uniscono catene di RNA.

**PNA.** Acido peptidonucleico, con scheletro peptidico senza carica. Stabile e capace di appaiarsi con l'RNA, privo di attività catalitica.

## Processi {#processi}

**Copiatura su stampo.** Formazione di un filamento complementare guidata dall'appaiamento delle basi.

**Replicazione.** Due copiature successive, che riportano alla sequenza di partenza.

**Autoreplicazione.** Replicazione catalizzata dalla molecola stessa che viene replicata. Nessun sistema a RNA la realizza.

**Crescita esponenziale.** Aumento proporzionale alla quantità presente, con tempo di raddoppio costante.

**Crescita parabolica.** Aumento proporzionale alla radice quadrata della quantità, tipico dei replicatori i cui prodotti restano appaiati. Non permette selezione.

**Inibizione da prodotto.** Rallentamento dovuto al fatto che il prodotto resta legato allo stampo.

**Selezione in vitro.** Procedura che isola da una libreria casuale le molecole con una funzione, e le amplifica.

## Grandezze {#grandezze}

| Termine | Definizione | Valore tipico |
|---|---|---|
| precisione per nucleotide | probabilità di inserire il nucleotide corretto | 0,95-0,99 |
| frazione di copie esatte | precisione elevata alla lunghezza | variabile |
| soglia d'errore | lunghezza massima conservabile | logaritmo del vantaggio diviso il tasso di errore |
| processività | nucleotidi aggiunti prima del distacco | 10-200 |
| spazio delle sequenze | insieme delle sequenze possibili | 4 elevato alla lunghezza |
| frequenza dei funzionali | frazione di sequenze con la funzione | 10⁻¹³ circa |
| vantaggio selettivo | rapporto fra i tassi di moltiplicazione | 2-100 |

La terza riga merita attenzione perché la soglia si esprime in nucleotidi, quindi confrontarla con una lunghezza è immediato.

## Distinzioni che generano confusione {#distinzioni}

| Coppia | Differenza |
|---|---|
| ribozima e aptamero | il primo catalizza, il secondo lega soltanto |
| replicazione e copiatura | la prima richiede due copiature |
| precisione e frazione esatta | la prima è per nucleotide, la seconda per molecola |
| parabolico ed esponenziale | il primo esclude la selezione |
| autocatalisi e autoreplicazione | la prima riguarda una reazione, la seconda l'intera molecola |
| soglia d'errore e processività | la prima è un limite di informazione, la seconda meccanico |

L'ultima riga è quella che il registro delle copie segnala più spesso come fonte di errori nelle relazioni: una copiatura può fermarsi molto prima della soglia per ragioni puramente meccaniche, quindi la lunghezza osservata è di norma minore di quella permessa.

## Termini usati impropriamente {#impropri}

| Termine | Uso scorretto | Uso corretto |
|---|---|---|
| mondo a RNA | l'intera origine della vita | la fase in cui l'RNA era gene ed enzima |
| autoreplicante | qualunque sistema che si moltiplica | sistema che catalizza la propria copiatura |
| evoluzione in provetta | qualunque selezione | cicli di variazione e selezione ripetuti |
| ribozima polimerasi | qualunque ribozima che allunga catene | ribozima che copia uno stampo |

La prima riga è l'errore più diffuso nella divulgazione, e il modulo sulle idee sbagliate lo tratta per esteso.

## Domande {#esercizi}

::: esercizio Ribozima e aptamero [base]
Qual è la differenza fra i due?
>>> soluzione
Un ribozima catalizza una reazione e si rigenera, un aptamero lega soltanto un bersaglio senza trasformarlo.
:::

::: esercizio Soglia e processività [medio]
Perché la lunghezza copiata è di norma minore della soglia d'errore?
>>> soluzione
Perché la soglia fissa quanta informazione può essere conservata, mentre la processività fissa quanti nucleotidi la copiatura aggiunge prima di fermarsi. Il limite meccanico interviene per primo.
:::

::: esercizio Autocatalisi [medio]
Perché un sistema autocatalitico può non essere autoreplicante?
>>> soluzione
Perché l'autocatalisi richiede soltanto che il prodotto acceleri la propria formazione, mentre l'autoreplicazione richiede che la molecola catalizzi la copiatura della propria intera sequenza.
:::
