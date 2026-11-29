---
id: m02
titolo: Il campo dell'aria
sottotitolo: Capitolo di campo alla stazione meteorologica, dove un sensore rotante misura il campo elettrico che c'è sempre nell'aria limpida, sul passaggio dalla forza al campo, sul campo di una carica puntiforme, sul principio di sovrapposizione, sulle linee di campo, sul dipolo e sulla carica nascosta nella superficie di un intero pianeta
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: campo elettrico; principio di sovrapposizione; linee di campo; dipolo elettrico; legge di Coulomb
fonti: Libro della galassia, capitolo «Cariche e campo elettrico», paragrafi «Dalle forze al campo: perché serve una teoria locale» e «Carica elettrica, forza e campo»
c-e1: 8.99e9*1e-9/0.1^2
c-es: 8.99e9*2e-9/0.05^2
c-et: 2*8.99e9*2e-9/0.05^2
c-sg: 8.854e-12*120*1e9
c-qp: 8.854e-12*120*4*pi*(R*1000)^2/1e5
c-fe: 1.602e-19*120*1e17
---
## Il sensore che gira {#sensore}

La Stazione meteorologica Tensol è una piattaforma di legno coltivato su un promontorio sopra il fiordo, a qualche chilometro da {{colonia}}. Fra i suoi strumenti c'è una scatola metallica con un coperchio a spicchi che gira continuamente, come un ventilatore piatto rivolto verso il cielo. Dariusz Wrona, il meteorologo, spiega a Nicola Barbieri che quel sensore misura una cosa che nessuno vede né sente: il campo elettrico dell'aria. Nelle giornate limpide segna circa 120 volt per metro, diretto verso il basso, e cambia di poco da un'ora all'altra.

Nicola non capisce che cosa significhi un campo elettrico, se intorno non c'è nessuna carica visibile. Dariusz gli propone di cominciare dalle cariche che si vedono, e di arrivare al cielo alla fine.

## Dalla forza al campo {#forza}

La legge di Coulomb dice quale forza si esercitano due cariche. C'è però un altro modo di descrivere la stessa situazione, che si rivelò molto più fecondo. Una carica $Q$ modifica lo spazio intorno a sé, creando in ogni punto un [campo elettrico](unit:physics-21#s-7-2); una seconda carica $q$, posta in quel punto, sente una forza proporzionale al campo:

$$\vec{F} = q\,\vec{E}.$$

Il campo è la forza per unità di carica che subirebbe una piccola carica di prova, e si misura in newton per coulomb, o, in modo equivalente, in volt per metro. Ha una direzione e un verso: quelli della forza su una carica positiva. Il suo pregio è che descrive l'effetto di una sorgente indipendentemente da chi lo subisce: lo stesso campo spinge un elettrone in un verso e un protone nel verso opposto, con forze proporzionali alle loro cariche.

L'idea del campo fu introdotta da Michael Faraday nell'Ottocento e resa matematica da James Clerk Maxwell. Il libro della galassia spiega perché è più di una comodità: le interazioni elettriche non sono istantanee, e qualcosa deve portarle da un punto all'altro.

## Il campo di una carica {#puntiforme}

Dalla legge di Coulomb si ricava il campo di una carica puntiforme $Q$, a distanza $r$:

$$E = k\,\frac{|Q|}{r^2}.$$

È diretto lungo la retta che passa per la carica, uscente se $Q$ è positiva, entrante se è negativa. A dieci centimetri da una carica di un nanocoulomb il campo vale circa {{e1|0}} N/C. Il campo cala con il quadrato della distanza: a venti centimetri è un quarto.

## La sovrapposizione {#sovrapposizione}

Se le cariche sono più di una, il campo in un punto è la somma vettoriale dei campi che ciascuna produrrebbe da sola. È il principio di sovrapposizione, e vale in modo esatto per i campi elettrici nel vuoto. Ogni carica fa la sua parte, ignorando le altre.

Nicola prova con due cariche: $+2$ nC e $-2$ nC, a dieci centimetri l'una dall'altra. Nel punto di mezzo, a cinque centimetri da entrambe, ognuna produce un campo di circa {{es|0}} N/C. Il campo della carica positiva punta via da essa, cioè verso la negativa; quello della carica negativa punta verso di essa, cioè ancora verso la negativa. I due campi hanno lo stesso verso, e il campo totale vale circa {{et|0}} N/C. Se le due cariche fossero entrambe positive, nel punto di mezzo i campi si annullerebbero.

## Le linee di campo {#linee}

Faraday immaginava il campo come un insieme di linee che riempiono lo spazio. Le linee di campo sono curve tangenti in ogni punto al campo; partono dalle cariche positive e finiscono su quelle negative, o all'infinito; non si incrociano mai, perché in ogni punto il campo ha una sola direzione; e dove sono più fitte il campo è più intenso.

Per una carica isolata le linee sono raggi che escono o entrano in modo uniforme in tutte le direzioni. Per due cariche opposte vicine formano archi che vanno dalla positiva alla negativa. Fra due lastre parallele con cariche opposte sono rette parallele ed equidistanti: il campo è uniforme. Le linee di campo sono un disegno, privo di esistenza fisica propria; ma un disegno che dice molto a colpo d'occhio.

## Vedere le linee {#semi}

Dariusz mostra a Nicola un modo di vedere le linee di campo con i propri occhi. In una vaschetta di vetro versa un po' d'olio di ricino, uno strato di qualche millimetro, e vi sparge una manciata di semi d'erba finissimi. Poi immerge nell'olio due elettrodi metallici, collegati a un generatore che li carica con segni opposti a qualche migliaio di volt.

In pochi secondi i semi si muovono e si allineano. Ogni seme, nel campo, si polarizza come un minuscolo dipolo e ruota fino a disporsi lungo il campo; i semi vicini si attraggono per le estremità e formano catenelle. Fra i due elettrodi compaiono archi che vanno dall'uno all'altro, fitti vicino agli elettrodi e più radi lontano: il disegno di Faraday, tracciato dalla natura. Con due elettrodi dello stesso segno le catenelle si allontanano dalla zona di mezzo, dove il campo si annulla. È lo stesso principio con cui la limatura di ferro disegna le linee del campo di una calamita.

## Il dipolo {#dipolo}

Una coppia di cariche uguali e opposte, $+q$ e $-q$, a una piccola distanza $d$, si chiama dipolo elettrico. Si descrive con il momento di dipolo, un vettore di modulo $p = qd$ diretto dalla carica negativa a quella positiva. Molte molecole sono dipoli: nella molecola d'acqua gli elettroni stanno più vicini all'ossigeno che agli idrogeni, e la molecola ha un momento di dipolo di circa $6{,}2 \times 10^{-30}$ C·m.

Lontano dal dipolo i campi delle due cariche quasi si annullano, e il campo risultante cala con il cubo della distanza, più in fretta di quello di una carica isolata. In un campo uniforme un dipolo non sente una forza netta, perché le due forze sulle sue cariche sono uguali e opposte; sente però un momento che tende ad allinearlo al campo. È così che le molecole d'acqua si orientano in un campo elettrico, e che i pezzetti di carta, polarizzati, si allineano prima di saltare verso il palloncino.

## La carica del pianeta {#pianeta}

Dariusz torna al sensore. Il campo di 120 V/m diretto verso il basso significa che il suolo ha una carica negativa e che nell'aria sopra di esso c'è una carica positiva corrispondente. Per un suolo conduttore, la densità di carica superficiale vale $\sigma = \varepsilon_0 E$, circa {{sg|2}} nanocoulomb per metro quadrato: pochissimo per ogni metro quadrato. Ma il pianeta ha una superficie enorme, e moltiplicata per tutta la superficie la carica del suolo arriva a circa {{qp|1}} × 10⁵ coulomb.

Sulla Terra il campo dell'aria limpida è dello stesso ordine, intorno ai cento volt per metro, ed è mantenuto dai temporali, che lavorano come generatori e caricano negativamente il suolo mentre l'aria, debolmente conduttrice, lo scarica di continuo. Sul pianeta della colonia i temporali sono rari, e Dariusz sospetta che una parte della carica venga dall'alta atmosfera, dove si accendono le aurore; è una delle domande a cui la stazione cerca risposta.

Nicola chiede perché non sente il campo, se è così grande. Dariusz risponde che il corpo umano è un conduttore, a contatto con il suolo: le linee di campo finiscono sulla sua pelle, e dentro di lui il campo è quasi nullo. Su un singolo elettrone, del resto, un campo di 120 V/m esercita una forza di appena {{fe|1}} × 10⁻¹⁷ newton.

## Riassunto {#riassunto}

Il campo elettrico è la forza per unità di carica che una carica di prova sentirebbe in un punto, $\vec{E} = \vec{F}/q$; si misura in N/C o V/m. Una carica puntiforme produce un campo radiale di modulo $kQ/r^2$. Il campo di più cariche è la somma vettoriale dei campi di ciascuna, secondo il principio di sovrapposizione. Le linee di campo partono dalle cariche positive e finiscono sulle negative, restano sempre separate e sono più fitte dove il campo è più intenso. Un dipolo, coppia di cariche opposte vicine, ha un campo che cala con il cubo della distanza e tende ad allinearsi a un campo esterno. Nell'aria limpida c'è un campo di un centinaio di volt per metro, segno di una carica negativa diffusa sul suolo del pianeta.

## Domande di controllo {#controllo}

::: esercizio La forza dal campo [base]
In un punto il campo elettrico vale 500 N/C verso est. Quale forza subisce una carica di $-4$ µC posta in quel punto?
>>> soluzione
$F = qE = 4 \times 10^{-6} \times 500 = 2 \times 10^{-3}$ N, verso ovest, perché la carica è negativa.
:::

::: esercizio Due cariche uguali [base]
Due cariche di $+3$ nC sono a 20 cm l'una dall'altra. Quanto vale il campo nel punto di mezzo?
>>> soluzione
Zero: i due campi hanno lo stesso modulo e versi opposti.
:::

::: esercizio Le linee che si incrociano [medio]
Perché due linee di campo non possono incrociarsi?
>>> soluzione
Nel punto d'incrocio il campo avrebbe due direzioni diverse, mentre in ogni punto il campo è un solo vettore e ha una sola direzione.
:::

::: esercizio Il dipolo lontano [medio]
Se ci si allontana da un dipolo da 1 m a 2 m, lungo il suo asse, di quanto cala il campo? E per una carica isolata?
>>> soluzione
Per il dipolo il campo cala con il cubo della distanza: di 8 volte. Per una carica isolata, con il quadrato: di 4 volte.
:::
