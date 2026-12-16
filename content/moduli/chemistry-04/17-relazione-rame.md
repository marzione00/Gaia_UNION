---
id: m17
titolo: Il rame nell'acqua della miniera
sottotitolo: Una relazione di laboratorio sulla misura del rame per assorbimento atomico nell'acqua di drenaggio della vecchia miniera di {{pianeta}}, con retta di taratura, limite di rivelabilità e prova di recupero
tipo: relazione
livello: applica
minuti: 60
luogo: sito:miniera-abbandonata
concetti: spettroscopia di assorbimento e legge di Lambert-Beer; livelli energetici e transizioni; saggi alla fiamma; ordini di grandezza
fonti: A. Walsh, The application of atomic absorption spectra to chemical analysis, Spectrochimica Acta 7 (1955) 108-117; D. C. Harris, Quantitative Chemical Analysis, 9ª edizione, W. H. Freeman, 2015, capitoli 5 e 21; R. S. Ayers, D. W. Westcot, Water quality for agriculture, FAO Irrigation and Drainage Paper 29, revisione 1, FAO, 1985; World Health Organization, Guidelines for drinking-water quality, 4ª edizione, 2017; Libro della galassia, capitolo «Livelli atomici e spettri», sezione «Spettroscopia: leggere la materia con la luce»
---
## Il contesto {#contesto}

La prima miniera di {{colonia}}, abbandonata da anni, scarica ancora un rivolo d'acqua che attraversa le vecchie gallerie e finisce in un torrente. A valle, il consiglio della colonia vorrebbe usare quel torrente per irrigare un nuovo gruppo di serre. L'acqua che lava i minerali di solfuro può però portare con sé metalli disciolti, e il rame, utile alle piante in tracce, diventa tossico già a pochi decimi di milligrammo per litro. Hanne Sørli ha misurato il rame con uno spettrometro ad assorbimento atomico e ha scritto la relazione che segue, usata nella scuola come modello. Il modulo riporta la relazione nelle sue parti e indica, alla fine, come scriverne una propria.

## Principio del metodo {#principio}

Gli atomi di rame allo stato fondamentale assorbono la luce soltanto alle lunghezze d'onda delle loro transizioni, la più intensa delle quali cade a 324,75 nanometri, nell'ultravioletto vicino. Lo strumento sfrutta questa selettività. Una lampada a catodo cavo, il cui catodo è fatto di rame, emette proprio le righe del rame, sottilissime. Il campione viene nebulizzato in una fiamma di aria e acetilene, dove il solvente evapora e i composti si decompongono liberando atomi di rame, quasi tutti nello stato fondamentale. La luce della lampada attraversa la fiamma e un monocromatore isola la riga a 324,75 nanometri. Gli atomi di rame nella fiamma ne assorbono una frazione, e per la legge di Lambert-Beer l'assorbanza $A = \log_{10}(I_0/I)$ è proporzionale alla concentrazione del rame nella soluzione aspirata.

Il metodo fu proposto da Alan Walsh, fisico del laboratorio australiano CSIRO, che ebbe l'idea nel 1952 e la pubblicò nel 1955. Il punto decisivo era usare come sorgente una lampada dell'elemento stesso: le sue righe sono più strette delle righe di assorbimento degli atomi nella fiamma, e quindi vengono assorbite quasi soltanto dagli atomi cercati. Nel saggio alla fiamma si osserva la luce emessa dagli atomi eccitati, una frazione piccolissima del totale; nell'assorbimento atomico si osservano gli atomi nello stato fondamentale, che sono quasi tutti.

## Strumenti e reagenti {#strumenti}

Spettrometro ad assorbimento atomico con fiamma di aria e acetilene; lampada a catodo cavo di rame; soluzione madre di rame a 1000 milligrammi per litro; acido nitrico diluito; acqua deionizzata; matracci tarati da 50 e 100 millilitri; pipette tarate; filtri da 0,45 micrometri.

## Procedura {#procedura}

1. Prelievo di un litro d'acqua all'uscita della galleria principale, in un flacone lavato con acido; filtrazione e acidificazione con acido nitrico per mantenere il rame in soluzione.
2. Preparazione di quattro soluzioni di taratura a 0,50, 1,00, 2,00 e 4,00 milligrammi per litro per diluizione della soluzione madre, e di un bianco di acqua acidificata.
3. Diluizione del campione: 10,00 millilitri portati a 50,00 millilitri, cioè una diluizione di cinque volte.
4. Accensione della lampada e della fiamma, ottimizzazione del segnale con la soluzione a 2,00 milligrammi per litro.
5. Misura del bianco dieci volte, delle soluzioni di taratura e del campione diluito tre volte.
6. Prova di recupero: aggiunta al campione diluito di rame in quantità corrispondente a 1,00 milligrammo per litro e nuova misura.

## Dati {#dati}

| Soluzione | Concentrazione (mg/L) | Assorbanza |
|---|---|---|
| bianco | 0,00 | 0,002 |
| taratura 1 | 0,50 | 0,051 |
| taratura 2 | 1,00 | 0,099 |
| taratura 3 | 2,00 | 0,198 |
| taratura 4 | 4,00 | 0,392 |
| campione diluito, tre misure | ? | 0,136; 0,137; 0,139 |
| campione diluito con aggiunta | ? | 0,236 |

Le dieci misure del bianco hanno una deviazione standard di 0,0015 unità di assorbanza.

## Elaborazione {#elaborazione}

La retta dei minimi quadrati sui cinque punti di taratura ha pendenza 0,0976 litri per milligrammo e intercetta 0,0021, con un coefficiente di correlazione di 0,99999. La media delle tre misure del campione è 0,1373, con deviazione standard 0,0015. La concentrazione nel campione diluito vale

$$c = \frac{0{,}1373 - 0{,}0021}{0{,}0976} \simeq 1{,}39\un{mg/L},$$

e nell'acqua originale, moltiplicando per il fattore di diluizione, circa 6,9 milligrammi per litro. Il limite di rivelabilità, stimato come tre volte la deviazione standard del bianco divisa per la pendenza, vale circa 0,046 milligrammi per litro nella soluzione misurata, cioè circa 0,23 nell'acqua originale con la diluizione usata. Con l'aggiunta, l'assorbanza sale di 0,099, che corrisponde a 1,01 milligrammi per litro: il recupero è del 101 per cento, e indica che i sali disciolti nell'acqua di miniera non disturbano la misura.

## Discussione {#discussione}

L'acqua della galleria contiene circa 6,9 milligrammi di rame per litro. Le linee guida della FAO per l'acqua d'irrigazione raccomandano di non superare 0,20 milligrammi per litro in uso continuo; le linee guida dell'Organizzazione mondiale della sanità per l'acqua potabile fissano due milligrammi per litro. L'acqua di drenaggio supera il primo valore di circa trentacinque volte. L'incertezza della misura, dominata dalla ripetibilità e dalla taratura, è di qualche per cento, molto più piccola della distanza dal limite: la conclusione non dipende da essa.

Due osservazioni sul metodo. La curva di taratura resta lineare fino a quattro milligrammi per litro, e per questo il campione è stato diluito: misurarlo tal quale avrebbe portato l'assorbanza fuori dall'intervallo tarato. Il limite di rivelabilità nell'acqua originale, circa 0,23 milligrammi per litro, è vicino al valore guida per l'irrigazione: per controllare l'acqua dopo un eventuale trattamento bisognerà misurare senza diluire, o con una tecnica più sensibile.

## Conclusioni {#conclusioni}

L'acqua di drenaggio della vecchia miniera non è adatta all'irrigazione senza trattamento. Un trattamento semplice, l'aggiunta di calce per alzare il pH, farebbe precipitare gran parte del rame come idrossido; l'efficacia andrà verificata con la stessa misura sull'acqua trattata.

## Come scrivere la propria relazione {#consegna}

Una relazione di laboratorio risponde a una domanda e permette a un lettore di ripetere il lavoro. Deve contenere il contesto e la domanda, il principio del metodo, gli strumenti e i reagenti, la procedura nell'ordine in cui è stata eseguita, tutti i dati grezzi in tabelle con le unità, i calcoli con un esempio svolto, l'incertezza e i controlli eseguiti, il confronto con valori di riferimento citati con la loro fonte, e conclusioni che rispondano alla domanda iniziale. Le opinioni e le ipotesi vanno dichiarate come tali, separate dai risultati.

## Domande {#esercizi}

::: esercizio Un campione più carico [medio]
Un secondo campione, diluito dieci volte, dà un'assorbanza media di 0,305. Calcola la concentrazione di rame nell'acqua originale con la retta di taratura della relazione.
>>> soluzione
$c = (0{,}305 - 0{,}0021)/0{,}0976 \approx 3{,}10$ milligrammi per litro nella soluzione diluita, cioè circa 31 nell'acqua originale.
:::

::: esercizio Perché la lampada di rame [medio]
Perché lo strumento usa una lampada che emette le righe del rame invece di una lampada a spettro continuo con un monocromatore?
>>> soluzione
Le righe della lampada sono più strette delle righe di assorbimento degli atomi nella fiamma, che ne assorbono quindi una frazione grande e misurabile. Una banda isolata da uno spettro continuo sarebbe molto più larga della riga, e l'assorbimento ne ridurrebbe l'intensità di poco.
:::
