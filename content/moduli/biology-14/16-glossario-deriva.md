---
id: m16
titolo: Glossario della deriva genetica
sottotitolo: Venticinque termini, con le distinzioni che contano
tipo: glossario
livello: base
minuti: 30
luogo: minore:attrezzatura
concetti: deriva genetica; popolazione efficace; eterozigosi; fissazione; coalescenza; collo di bottiglia; teoria neutrale; media armonica
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., glossario; Libro della galassia, capitolo «Deriva genetica», sezione Glossario
c-gr: g/9.81
---

L'armadio dell'attrezzatura nella nicchia di ingresso porta sullo sportello interno l'elenco dei termini, scritto da Eila Rantanen perché ogni registro li usi allo stesso modo.

## Il processo {#processo}

**Deriva genetica.** Variazione casuale delle frequenze alleliche dovuta alla dimensione finita della popolazione.

**Campionamento dei gameti.** Il meccanismo della deriva: le copie trasmesse sono un campione casuale di quelle presenti.

**Varianza della frequenza.** Dispersione attesa della frequenza dopo una generazione, pari al prodotto delle frequenze diviso due volte la dimensione.

**Fissazione.** Raggiungimento della frequenza uno da parte di un allele.

**Perdita.** Raggiungimento della frequenza zero.

**Tempo di fissazione.** Numero medio di generazioni per arrivare alla fissazione, condizionato al fatto che avvenga.

**Linee parallele.** Popolazioni indipendenti allestite dalla stessa origine, usate per misurare la varianza del processo.

## Le dimensioni {#dimensioni}

**Dimensione censita.** Numero di individui presenti.

**Dimensione efficace.** Dimensione di una popolazione ideale che subirebbe la stessa deriva di quella reale.

**Media armonica.** Il modo in cui le dimensioni di generazioni successive si combinano nella dimensione efficace.

**Collo di bottiglia.** Riduzione temporanea della dimensione, che domina la media armonica.

**Effetto del fondatore.** Caso particolare di collo di bottiglia, in cui una popolazione nuova nasce da pochi individui.

## La variabilità {#variabilita}

**Eterozigosi.** Probabilità che due copie prese a caso siano di alleli diversi.

**Perdita di eterozigosi.** Riduzione per generazione, pari a uno diviso due volte la dimensione.

**Polimorfismo.** Presenza di più alleli in una popolazione.

**Mutazione neutra.** Mutazione il cui effetto sulla fitness è trascurabile rispetto alla soglia fissata dalla dimensione.

**Allele quasi neutro.** Allele con un coefficiente dell'ordine dell'inverso della dimensione efficace.

## Lo sguardo all'indietro {#indietro}

**Coalescenza.** Fusione all'indietro di due linee ancestrali in una sola.

**Antenato comune più recente.** La copia da cui discendono tutte quelle di un campione.

**Genealogia.** L'insieme delle relazioni ancestrali fra le copie di un campione.

## La teoria {#teoria}

**Teoria neutrale.** Proposta secondo cui la maggior parte delle sostituzioni fissate è neutra.

**Teoria quasi neutra.** Estensione che include le mutazioni leggermente dannose.

**Tasso di sostituzione.** Numero di mutazioni fissate per sito per unità di tempo.

**Orologio molecolare.** Uso del tasso costante per datare le separazioni.

**Divergenza.** Numero di differenze per sito fra due linee separate.

## Grandezze {#grandezze}

| Termine | Formula | Valore tipico |
|---|---|---|
| varianza per generazione | p(1−p)/2N | dipende da N |
| perdita di eterozigosi | 1/2N | 1 % per N = 50 |
| eterozigosi all'equilibrio | 4Nμ/(1+4Nμ) | fra 0 e 1 |
| probabilità di fissazione, allele neutro | 1/2N | 1 % per N = 50 |
| tempo di coalescenza di due copie | 2N | 100 per N = 50 |
| soglia di neutralità | 1/4N | 0,5 % per N = 50 |
| tasso di sostituzione neutro | pari a μ | 1,4×10⁻⁹ qui |

La sesta riga è quella che il registro delle linee considera più utile, perché traduce una dimensione in una soglia di coefficienti.

## Distinzioni che generano confusione {#distinzioni}

| Coppia | Differenza |
|---|---|
| dimensione censita ed efficace | la seconda è quasi sempre molto minore |
| deriva e selezione | la prima è priva di direzione |
| fissazione e perdita | esiti opposti dello stesso processo |
| varianza per generazione e dispersione cumulata | la seconda cresce come la radice del tempo |
| teoria neutrale e assenza di selezione | la prima riguarda le sostituzioni fissate |
| polimorfismo e divergenza | il primo è entro una popolazione, la seconda fra due |
| neutro e quasi neutro | il secondo dipende dalla dimensione |

La quarta riga è l'errore più frequente nelle relazioni interne, perché le due grandezze si esprimono nello stesso modo e differiscono per un fattore pari alla radice del numero di generazioni.

## Termini usati impropriamente {#impropri}

| Termine | Uso scorretto | Uso corretto |
|---|---|---|
| deriva | sinonimo di evoluzione senza selezione | variazione casuale delle frequenze |
| neutro | privo di funzione | privo di effetto misurabile sulla fitness |
| casuale | privo di cause | privo di correlazione con la fitness |
| popolazione efficace | numero di individui fertili | parametro che riproduce la deriva osservata |

La quarta riga è quella che il registro corregge più spesso: la dimensione efficace è un parametro che si stima dai dati, invece di un conteggio di individui.

## I termini del programma {#programma}

Lo sportello riporta poi i termini che il programma di {{colonia}} adopera in senso tecnico.

**Linea.** Popolazione sperimentale mantenuta separata, con dimensione efficace nominale di cinquanta.

**Pozzetto.** Il contenitore fisico di una linea, da un millilitro.

**Trasferimento.** Il prelievo periodico che riavvia una linea e ne fissa la dimensione efficace.

**Sito seguito.** Uno dei sei siti biallelici su cui il programma misura le frequenze.

**Controllo incrociato.** Confronto fra linee adiacenti per rilevare contaminazioni.

**Traiettoria.** La successione delle frequenze di un sito in una linea.

**Dimensione nominale.** Il numero di cellule trasferite, usato come valore di riferimento prima della stima.

**Stima concorde.** La media delle due stime di dimensione efficace che concordano, adottata come valore di riferimento.

| Termine del programma | Grandezza che misura |
|---|---|
| varianza fra linee | la dimensione efficace, con assunzione di indipendenza |
| decadimento dell'eterozigosi | la stessa, con mutazione trascurabile |
| controllo incrociato | l'indipendenza delle linee |
| traiettoria | il percorso di un sito, privo di informazione da solo |

L'ultima riga è la distinzione che il registro delle linee ripete più spesso: una traiettoria singola è compatibile con qualunque meccanismo, e soltanto l'insieme delle cento traiettorie porta informazione.

Il registro annota la convenzione adottata per le relazioni: ogni dato riporta il numero di linee su cui è calcolato, perché una stessa grandezza calcolata su venti o su cento linee ha incertezze che differiscono di oltre il doppio.

## Unità e simboli {#unita}

| Simbolo | Grandezza |
|---|---|
| p | frequenza di un allele |
| N | dimensione efficace |
| H | eterozigosi |
| μ | tasso di mutazione per sito per generazione |
| s | coefficiente di selezione |
| S | prodotto 4Ns |
| t | tempo in generazioni |
| k | tasso di sostituzione |
| d | divergenza fra due linee |

Tutte le grandezze della tavola sono adimensionali tranne il tempo, misurato in generazioni, e il registro delle linee annota che esprimere il tempo in giorni invece che in generazioni è l'errore di unità più frequente nelle relazioni.

| Conversione | Fattore nelle colture della colonia |
|---|---|
| generazioni per giorno locale | 1,9 |
| generazioni per anno locale | 126 |
| giorni locali per generazione | 0,53 |

La seconda riga è quella che il programma usa nei confronti con la letteratura, dove i tempi sono espressi in anni.

## Domande {#esercizi}

::: esercizio Censita ed efficace [base]
Qual è la differenza fra dimensione censita ed efficace?
>>> soluzione
La prima è il numero di individui presenti, la seconda il parametro che riproduce la deriva osservata. Nelle colture della colonia la seconda è fino a un milione di volte minore.
:::

::: esercizio Varianza e dispersione cumulata [medio]
Che differenza c'è fra le due?
>>> soluzione
La varianza per generazione misura lo spostamento atteso in un solo passo, mentre la dispersione cumulata misura quello dopo molte generazioni e cresce come la radice del loro numero, fino a saturare quando le linee raggiungono gli estremi.
:::

::: esercizio Neutro e quasi neutro [medio]
Perché la distinzione dipende dalla dimensione?
>>> soluzione
Perché un allele si comporta da neutro quando il prodotto fra quattro volte la dimensione efficace e il suo coefficiente è molto minore di uno. Lo stesso allele può quindi essere neutro in una popolazione piccola e selezionato in una grande, e il termine quasi neutro indica i coefficienti vicini alla soglia.
:::
