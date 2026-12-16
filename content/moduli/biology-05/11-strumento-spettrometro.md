---
id: m11
titolo: Lo spettrometro di massa
sottotitolo: Come si pesano le molecole di un campione
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: contaminazione dei campioni; amminoacidi nei meteoriti; rapporto fra deuterio e idrogeno; condriti carbonacee
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7ª edizione, Cengage, 2018, capitoli 11 e 20, capitoli 11 e 20; D. P. Glavin e altri, The Origin and Evolution of Organic Matter in Carbonaceous Chondrites, in Primitive Meteorites and Asteroids, Elsevier, 2018, capitolo 3; S. Pizzarello, G. W. Cooper, G. J. Flynn, The Nature and Distribution of the Organic Material in Carbonaceous Chondrites, in Meteorites and the Early Solar System II, University of Arizona Press, 2006, 625-651; Libro della galassia, capitolo «Meteoriti, comete e campioni di asteroidi», sezione «Il meteorite di Murchison»
---

## Il principio {#principio}

Uno spettrometro di massa ionizza le molecole di un campione, le accelera in un campo elettrico e le separa secondo il rapporto fra massa e carica.

Il separatore più semplice è un settore magnetico. Uno ione di massa $m$ e carica $q$, accelerato attraverso una differenza di potenziale $V$, entra in un campo magnetico $B$ perpendicolare e percorre una circonferenza di raggio

$$r = \frac{1}{B}\sqrt{\frac{2mV}{q}} .$$

Variando il campo si fanno passare, attraverso una fenditura a raggio fisso, ioni di massa crescente, e il rivelatore conta.

## Le quattro parti {#parti}

Ogni spettrometro ha quattro componenti, e la loro combinazione determina le prestazioni.

**La sorgente di ioni.** Per impatto elettronico, ionizzazione chimica, elettrospray, o ablazione laser. La scelta determina quali molecole possano essere analizzate e quanto si frammentino.

**L'analizzatore.** Settore magnetico, quadrupolo, trappola ionica, tempo di volo, risonanza ciclotronica. La scelta determina la risoluzione.

**Il rivelatore.** Moltiplicatore di elettroni o coppa di Faraday.

**Il sistema di introduzione.** Diretto, oppure accoppiato a una cromatografia che separa i componenti prima della misura.

| Analizzatore | Risoluzione | Intervallo di massa | Velocità |
|---|---|---|---|
| quadrupolo | 10³ | 2-4 000 | alta |
| tempo di volo | 10⁴ | illimitato | altissima |
| settore magnetico | 10⁵ | 2-2 000 | bassa |
| risonanza ciclotronica | 10⁶ | 50-10 000 | bassa |

## Perché la risoluzione conta {#risoluzione}

Due molecole con la stessa massa nominale possono avere masse esatte diverse, perché le masse degli atomi non sono numeri interi.

Il caso classico è il monossido di carbonio contro l'azoto molecolare, entrambi con massa nominale 28.

| Specie | Composizione | Massa esatta |
|---|---|---|
| azoto molecolare | N₂ | 28,0062 |
| monossido di carbonio | CO | 27,9949 |
| etene | C₂H₄ | 28,0313 |

La differenza fra i primi due vale 0,0113 unità, cioè quattro parti su diecimila: serve una risoluzione di almeno 2 500 per separarli.

Per molecole organiche grandi le coincidenze sono frequentissime, e la risoluzione necessaria sale.

Lo strumento che ha identificato quattordicimila composizioni in Murchison lavorava a risoluzione superiore a 400 000.

## Lo strumento dell'avamposto {#avamposto}

L'avamposto dispone di uno strumento a quadrupolo accoppiato a un gascromatografo.

| Caratteristica | Valore |
|---|---|
| risoluzione | 1 400 |
| intervallo di massa | 2-650 |
| sensibilità | 50 pg per composto |
| tempo di un'analisi | 45 minuti |
| colonna cromatografica | capillare, 30 m |

La risoluzione modesta è compensata dalla separazione cromatografica: due composti con la stessa massa escono dalla colonna in tempi diversi, quindi non interferiscono.

La combinazione fra separazione nel tempo e separazione in massa è quello che rende lo strumento utile nonostante i limiti.

## La misura isotopica {#isotopica}

Misurare un rapporto isotopico richiede uno strumento diverso, perché serve precisione invece che risoluzione.

Lo spettrometro di rapporto isotopico misura simultaneamente due o tre masse con rivelatori separati, e confronta il campione con uno standard alternandoli più volte.

La precisione raggiunta è di 0,1 parti per mille, cioè una parte su diecimila, ottenuta alternando campione e standard e sottraendo le derive.

L'avamposto ne ha uno per carbonio e azoto, e nessuno per l'idrogeno, che richiede una configurazione diversa.

Le misure del rapporto fra deuterio e idrogeno citate nel capitolo sono state eseguite con lo strumento della stazione orbitale, su campioni inviati in orbita.

## Che cosa lo strumento non dice {#tace}

Quattro limiti, elencati nel registro delle cadute.

**Non distingue gli isomeri.** Due molecole con la stessa formula e struttura diversa hanno la stessa massa, e si separano soltanto con la cromatografia.

**Non vede quello che non si ionizza.** L'efficienza di ionizzazione varia di ordini di grandezza fra classi di composti, quindi l'intensità di un segnale non è proporzionale alla concentrazione senza taratura.

**Non analizza i solidi direttamente.** Il campione va estratto con solventi, e l'estrazione è selettiva.

**Distrugge il campione.** Ogni analisi consuma il materiale.

Il secondo limite è quello che richiede più lavoro: per ogni composto da quantificare serve uno standard a concentrazione nota, e il laboratorio dell'avamposto ne mantiene quarantuno.

## Un'analisi completa, passo per passo {#passo}

Vale la pena di seguire un'analisi di amminoacidi dall'inizio alla fine, perché mostra quanto lavoro stia dietro un numero.

**Primo passo: l'estrazione.** Un grammo di meteorite polverizzato viene scaldato in acqua a 100 gradi per 24 ore, in ampolla sigillata. L'acqua estrae gli amminoacidi liberi e quelli legati in forme idrolizzabili.

**Secondo passo: l'idrolisi.** Una parte dell'estratto viene trattata con acido cloridrico a 150 gradi per tre ore, che libera gli amminoacidi legati in peptidi o in precursori.

Le due parti danno gli amminoacidi liberi e quelli totali, e la differenza è informativa.

**Terzo passo: la purificazione.** L'estratto passa attraverso una resina a scambio ionico che trattiene gli amminoacidi e lascia passare sali e altro.

**Quarto passo: la derivatizzazione.** Gli amminoacidi non sono volatili, quindi non passano in un gascromatografo. Si fanno reagire con un reattivo che li rende volatili, aggiungendo gruppi sui gruppi amminico e carbossilico.

**Quinto passo: la separazione e la misura.** L'estratto derivatizzato entra nel gascromatografo, i composti escono separati nel tempo, e lo spettrometro li identifica.

**Sesto passo: la quantificazione.** Si confronta l'area di ciascun picco con quella di uno standard interno aggiunto in quantità nota all'inizio.

Il tempo totale, dalla polvere al risultato, è di cinque giorni.

## Dove si perde materiale {#perdite}

Ogni passaggio perde una frazione, e il recupero complessivo va misurato.

| Passaggio | Recupero tipico |
|---|---|
| estrazione | 85-95 % |
| idrolisi | 90 % |
| purificazione | 70-85 % |
| derivatizzazione | 60-90 % |
| iniezione | 95 % |
| recupero complessivo | 35-70 % |

La variabilità del recupero è la ragione principale dello standard interno: aggiungendo all'inizio una quantità nota di un composto simile e assente dal campione, le perdite si misurano e si correggono.

Lo standard interno deve essere un amminoacido che nei meteoriti non compare, e il laboratorio ne usa uno di sintesi con una catena insolita.

Senza quella correzione, un recupero del quaranta per cento invece che del settanta farebbe sottostimare le concentrazioni di quasi la metà.

## Domande {#esercizi}

::: esercizio Il raggio nel settore magnetico [avanzato]
Perché ioni di massa diversa percorrono raggi diversi?
>>> soluzione
Perché il raggio vale $r = \sqrt{2mV/q}/B$, quindi cresce con la radice della massa a parità di carica, potenziale e campo.
:::

::: esercizio La risoluzione necessaria [avanzato]
Quale risoluzione serve per separare azoto molecolare e monossido di carbonio?
>>> soluzione
Le masse esatte valgono 28,0062 e 27,9949, con differenza 0,0113. La risoluzione richiesta vale $28{,}00/0{,}0113 = 2\,480$, quindi circa 2 500.
:::

::: esercizio Due separazioni [medio]
Perché un quadrupolo a risoluzione modesta è utile se accoppiato a un cromatografo?
>>> soluzione
Perché la colonna separa i composti nel tempo, quindi due specie con la stessa massa raggiungono lo spettrometro in momenti diversi e non interferiscono.
:::

::: esercizio L'efficienza di ionizzazione [medio]
Perché l'intensità di un segnale non è proporzionale alla concentrazione?
>>> soluzione
Perché l'efficienza con cui una molecola viene ionizzata varia di ordini di grandezza fra classi di composti. Serve uno standard a concentrazione nota per ciascun composto da quantificare.
:::
