---
id: m02
titolo: Catene ordinate e catene per condensazione
sottotitolo: I catalizzatori stereospecifici, la tatticità e il secondo modo di polimerizzare
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: catalizzatore Ziegler-Natta; tatticità; polimerizzazione per condensazione; equazione di Carothers; grado di polimerizzazione; monomero
fonti: G. Natta, Une nouvelle classe de polymères d’alpha-oléfines ayant une régularité de structure exceptionnelle, Journal of Polymer Science 16 (1955) 143-154; W. H. Carothers, Polymers and Polyfunctionality, Transactions of the Faraday Society 32 (1936) 39-49; G. Odian, Principles of Polymerization, 4ª edizione, Wiley, 2004, capitoli 2 e 8; R. J. Young, P. A. Lovell, Introduction to Polymers, 3ª edizione, CRC Press, 2011, capitoli 2 e 3; Libro della galassia, capitolo «Polimeri e materiali», sezioni «Catene ordinate: Ziegler e Natta», «La polimerizzazione per condensazione» e «Catene lunghe da reazioni quasi complete»
---

## Il problema del propene {#propene}

L'etene polimerizza bene con un iniziatore radicalico, e il propene no.

La ragione sta nell'asimmetria. L'unità ripetuta del polipropilene, $\mathrm{-CH_2{-}CH(CH_3){-}}$, porta un metile su uno dei due atomi, e ogni volta che un monomero si addiziona quel metile può finire da una parte o dall'altra della catena.

Con un iniziatore radicalico la scelta è casuale, e il risultato è una catena in cui i metili si alternano senza ordine. Un polimero di questo tipo si chiama **atattico**, e le sue catene irregolari restano amorfe, perché la cristallizzazione richiede regolarità; il materiale è un solido appiccicoso, privo di resistenza meccanica e senza alcun uso.

Per quarant'anni il polipropilene fu considerato impossibile da produrre in forma utile.

## La tatticità {#tatticita}

La disposizione regolare o irregolare dei sostituenti lungo la catena si chiama **tatticità**, e ne esistono tre forme.

**Isotattico**: tutti i metili dalla stessa parte della catena. La catena si avvolge in un'elica regolare e cristallizza bene.

**Sindiotattico**: metili alternati in modo regolare, uno da una parte e uno dall'altra. Anche questa catena è regolare e cristallizza.

**Atattico**: metili disposti a caso. La catena non ha regolarità e non cristallizza.

Le proprietà dei tre sono molto diverse.

| Forma | Cristallinità (%) | T. fusione (°C) | Resistenza a trazione (MPa) |
|---|---|---|---|
| isotattico | 60-70 | 165 | 35 |
| sindiotattico | 30-40 | 135 | 25 |
| atattico | 0 | nessuna | meno di 1 |

Il registro delle catene riporta la nota di Aurora Benedetti: la differenza fra un materiale strutturale e un residuo appiccicoso sta nella disposizione di un metile, e nessuna analisi di composizione la rileva.

## I catalizzatori Ziegler-Natta {#ziegler}

La soluzione arrivò nel 1953 e 1954, da due laboratori che lavoravano a problemi diversi.

Karl Ziegler, a Mülheim, cercava un modo di produrre polietilene lineare a pressioni basse invece delle duemila atmosfere richieste dal processo radicalico, e scoprì che una combinazione di tetracloruro di titanio e trietilalluminio lo faceva a pressione ordinaria.

Giulio Natta, a Milano, applicò lo stesso sistema al propene e scoprì che produceva polipropilene isotattico, cioè il materiale che non si sapeva fare.

Il meccanismo è diverso da quello radicalico. Il monomero si coordina a un atomo di titanio sulla superficie del catalizzatore, che ne orienta l'inserimento nella catena: la geometria del sito catalitico decide da quale parte il metile finisca, e la decide sempre allo stesso modo.

Il risultato è una catena regolare, e il controllo sulla tatticità viene dal catalizzatore invece che dal caso.

Ziegler e Natta ricevettero insieme il premio Nobel per la chimica nel 1963, nove anni dopo la scoperta, che è un intervallo breve per quel premio.

## La polimerizzazione per condensazione {#condensazione}

Il secondo modo di costruire una catena usa monomeri con due gruppi funzionali ciascuno, che reagiscono fra loro eliminando una molecola piccola.

L'esempio è il nylon 6,6, ottenuto da un diacido e una diammina:

$$\mathrm{HOOC{-}(CH_2)_4{-}COOH} + \mathrm{H_2N{-}(CH_2)_6{-}NH_2} \rightarrow {-}\mathrm{[CO{-}(CH_2)_4{-}CO{-}NH{-}(CH_2)_6{-}NH]}{-} + \mathrm{H_2O}$$

Ogni legame formato elimina una molecola d'acqua, e la reazione è la stessa che forma un'ammide fra un acido e un'ammina semplici.

La differenza rispetto all'addizione è profonda, e riguarda il modo in cui le catene crescono.

Nell'addizione, le catene crescono una per volta fino alla lunghezza finale, e in ogni istante coesistono monomero e polimero completo.

Nella condensazione, tutte le molecole crescono insieme: due monomeri formano un dimero, due dimeri un tetramero, e la lunghezza media cresce progressivamente. Il polimero di grado elevato compare soltanto alla fine.

## L'equazione di Carothers {#carothers}

La conseguenza quantitativa della crescita graduale è una relazione che Wallace Carothers stabilì nel 1936 e che governa tutta la chimica delle policondensazioni.

Sia $p$ la frazione di gruppi funzionali che hanno reagito, cioè il grado di conversione. Il grado di polimerizzazione medio vale

$$\bar{X}_n = \frac{1}{1-p} .$$

La relazione si ricava contando: se si parte da $N_0$ molecole e ne restano $N$, ciascuna reazione ne elimina una, quindi $N = N_0(1-p)$ e il grado medio è $N_0/N$.

La tabella mostra che cosa significa.

| Conversione $p$ | Grado di polimerizzazione |
|---|---|
| 0,50 | 2 |
| 0,90 | 10 |
| 0,99 | 100 |
| 0,995 | 200 |
| 0,999 | 1 000 |
| 0,9995 | 2 000 |

Il risultato è severo. Per ottenere catene di mille unità, che è il minimo per un materiale utile, serve una conversione del 99,9 per cento: un gruppo funzionale su mille che resta senza reagire basta a dimezzare la lunghezza.

## Che cosa la relazione impone {#impone}

Tre requisiti discendono dall'equazione di Carothers, e il registro delle catene li riporta come condizioni di progetto per ogni linea di policondensazione.

**La reazione deve essere pulita.** Qualunque reazione secondaria consuma gruppi funzionali senza allungare la catena, e il suo effetto sulla conversione è diretto. Una reazione secondaria all'uno per cento limita il grado di polimerizzazione a cento.

**La stechiometria deve essere esatta.** Un eccesso di uno dei due monomeri lascia le catene terminate dal gruppo in eccesso, e il grado massimo raggiungibile si riduce. Il modulo sull'errore quantifica il caso.

**Il sottoprodotto va rimosso.** La reazione è un equilibrio, e l'acqua prodotta lo sposta indietro. La rimozione dell'acqua, per distillazione sotto vuoto, è la condizione per raggiungere conversioni superiori al 99,9 per cento.

Il terzo punto collega questo pianeta a quello delle perturbazioni dell'equilibrio: la sottrazione continua del prodotto è la tecnica che porta una reazione oltre il suo limite di equilibrio, e qui è la condizione perché un polimero esista.

## Come il catalizzatore impone la tatticità {#impone-tatticita}

Resta da spiegare in che modo un solido possa decidere l'orientamento di ogni monomero che si aggiunge, e la spiegazione sta nella geometria del sito attivo.

Il sito è un atomo di titanio che si trova sulla superficie del cristallo di tricloruro, in una posizione in cui gli manca un legame rispetto alla coordinazione completa. Quella posizione vacante è il punto in cui il monomero si lega prima di inserirsi nella catena.

L'atomo di titanio è circondato dagli atomi di cloro del cristallo, che formano attorno alla posizione vacante una cavità di forma definita. Il propene, che ha un gruppo metile sporgente, entra nella cavità in un solo modo, perché l'altro orientamento porterebbe il metile a urtare contro un cloro.

L'inserimento avviene quindi sempre con la stessa geometria, e ogni unità aggiunta ripete l'orientamento della precedente. Il risultato è la catena isotattica.

Il registro delle catene riporta tre conseguenze verificabili di questo meccanismo, che il reparto ha controllato tutte.

La prima è che la stereoregolarità dipende dalla faccia del cristallo: le facce con cavità più aperte danno catene meno regolari, e la macinazione del catalizzatore, che espone facce diverse, cambia la tatticità del prodotto.

La seconda riguarda un monomero senza sostituenti sporgenti, come l'etene, che resta insensibile alla cavità. Con lo stesso catalizzatore si ottiene polietilene lineare, dove di tatticità non si può parlare.

La terza è che un monomero con un sostituente molto ingombrante si lega male o non si lega affatto, il che spiega perché il sistema polimerizzi bene propene e butene e male gli alcheni a catena laterale lunga.

## I catalizzatori metallocenici {#metalloceni}

Dagli anni ottanta una seconda famiglia di catalizzatori ha affiancato quella di Ziegler e Natta, con un principio diverso.

Un metallocene è un composto di un metallo di transizione, zirconio o titanio, racchiuso fra due anelli organici che ne definiscono l'intorno geometrico. A differenza del solido di Ziegler, che ha siti attivi di tipi diversi sulle sue facce, un metallocene ha un solo tipo di sito, identico in tutte le molecole di catalizzatore.

La conseguenza principale è la distribuzione delle lunghezze. Un sito solo dà una distribuzione stretta, con indice di polidispersione attorno a due, mentre il sistema Ziegler, che ha siti con reattività diverse, ne dà una larga, fra quattro e otto.

| Caratteristica | Ziegler-Natta | Metallocene |
|---|---|---|
| tipi di sito attivo | molti | uno |
| indice di polidispersione | 4-8 | 2,0-2,5 |
| controllo della tatticità | buono | regolabile a piacere |
| inserimento di comonomeri | disuniforme | uniforme |
| costo | basso | elevato |

La seconda conseguenza riguarda il controllo della stereochimica. Cambiando la forma degli anelli che racchiudono il metallo si ottengono catalizzatori che producono a scelta polipropilene isotattico, sindiotattico o atattico, e persino catene in cui blocchi isotattici e atattici si alternano, con proprietà elastomeriche.

L'impianto di {{colonia}} usa il sistema Ziegler per la produzione ordinaria, per via del costo, e tiene una piccola linea metallocenica per i materiali che richiedono distribuzioni strette, come le membrane e i film di precisione.

## Il confronto fra i due meccanismi {#confronto-finale}

Vale la pena di affiancare addizione e condensazione su una stessa tabella, perché l'intero capitolo vi fa riferimento.

| Aspetto | Addizione | Condensazione |
|---|---|---|
| legame che si forma | apertura di un doppio legame | reazione fra gruppi funzionali |
| sottoprodotto | nessuno | acqua o alcol |
| chi può reagire | solo l'estremità attiva | qualunque coppia di molecole |
| massa molare a metà conversione | già elevata | ancora bassa |
| composizione a metà conversione | polimero e monomero | oligomeri di ogni lunghezza |
| conversione richiesta | qualunque | oltre il 99 % |
| leva per la lunghezza | iniziatore e trasferimento | stechiometria e rimozione del sottoprodotto |
| indice tipico | 2-10 | 2,0 |

La riga che Ingmar Falk indica come più istruttiva è la quinta. A metà conversione, una polimerizzazione per addizione contiene polimero finito e monomero intatto, mentre una per condensazione contiene una collezione di frammenti intermedi e quasi nessun polimero.

Chi osservasse i due recipienti a metà strada, senza sapere quale reazione vi avviene, potrebbe concludere che il secondo sta fallendo. Il registro delle catene annota che è successo, e che il modulo sull'errore racconta il seguito.

## Domande {#esercizi}

::: esercizio Le tre tatticità [base]
Che cosa distingue un polipropilene isotattico da uno atattico, e perché solo il primo è utile?
>>> soluzione
Nell'isotattico tutti i metili stanno dalla stessa parte della catena, nell'atattico sono disposti a caso. Solo la catena regolare cristallizza, e senza cristallinità il materiale non ha resistenza meccanica.
:::

::: esercizio Il ruolo del catalizzatore [medio]
Come fa un catalizzatore Ziegler-Natta a controllare la tatticità?
>>> soluzione
Il monomero si coordina a un atomo di titanio sulla superficie, la cui geometria orienta l'inserimento nella catena sempre nello stesso modo. Il controllo viene dalla struttura del sito catalitico invece che dal caso.
:::

::: esercizio L'equazione di Carothers [medio]
Quale conversione serve per ottenere un grado di polimerizzazione di cinquecento?
>>> soluzione
$\bar{X}_n = 1/(1-p) = 500$ dà $p = 0{,}998$, cioè il 99,8 per cento di conversione.
:::

::: esercizio La differenza fra i due meccanismi [avanzato]
Perché in una polimerizzazione per addizione coesistono monomero e polimero completo, mentre in una per condensazione no?
>>> soluzione
Perché nell'addizione ogni catena raggiunge la lunghezza finale in frazioni di secondo, quindi in ogni istante ci sono catene finite e monomero intatto; nella condensazione tutte le molecole crescono insieme in modo graduale, e il grado elevato si raggiunge solo alla fine.
:::
