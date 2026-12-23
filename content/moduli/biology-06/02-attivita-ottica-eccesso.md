---
id: m02
titolo: Attività ottica ed eccesso enantiomerico
sottotitolo: Polarimetro, rotazione specifica e la misura di quanto una miscela sia sbilanciata
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: luce polarizzata; attività ottica; polarimetro; rotazione specifica; miscela racemica; eccesso enantiomerico
fonti: A. M. Shaw, Astrochemistry, §1.3; P. Atkins, J. de Paula, Physical Chemistry, 11ª ed., cap. 12; Libro della galassia, capitolo «Chiralità e omochiralità», sezioni L'attività ottica e L'eccesso enantiomerico
c-gr: g/9.81
---

Tomás Ferreira tiene il polarimetro in una stanza senza finestre, a tre metri sotto il livello del terreno, perché la temperatura deve restare costante entro mezzo grado.

Lo strumento misura un angolo, e l'angolo dice quanto una miscela sia sbilanciata verso una delle due forme.

## La luce polarizzata {#polarizzata}

La luce è un'onda elettromagnetica, e il campo elettrico vibra perpendicolarmente alla direzione di propagazione.

Nella luce ordinaria la direzione di vibrazione cambia a caso da un treno d'onda all'altro, quindi tutte le direzioni perpendicolari al raggio sono ugualmente rappresentate.

Un filtro polarizzatore lascia passare la sola componente che vibra in un piano prefissato, e la luce che ne esce si dice **polarizzata linearmente**.

La frazione che passa attraverso un secondo filtro, ruotato di un angolo $\theta$ rispetto al primo, segue la legge di Malus:

$$I = I_0 \cos^2\theta .$$

A novanta gradi la trasmissione si annulla, e questa posizione di estinzione è quella che il polarimetro usa, perché l'occhio e il rivelatore giudicano meglio un minimo che un massimo.

| θ (gradi) | cos²θ | Trasmissione |
|---|---|---|
| 0 | 1,000 | 100 % |
| 30 | 0,750 | 75,0 % |
| 45 | 0,500 | 50,0 % |
| 60 | 0,250 | 25,0 % |
| 85 | 0,0076 | 0,76 % |
| 90 | 0,000 | 0 % |

La penultima riga spiega la scelta: vicino all'estinzione una rotazione di cinque gradi cambia la trasmissione da zero a meno dell'uno per cento, quindi la posizione del minimo si individua con precisione.

## Che cosa fa una soluzione chirale {#ruota}

Quando la luce polarizzata linearmente attraversa una soluzione di una sostanza chirale, il piano di vibrazione esce ruotato di un angolo $\alpha$.

Il fenomeno si chiama **attività ottica** e fu scoperto da Jean-Baptiste Biot nel 1815, trent'anni prima che Pasteur ne trovasse la causa molecolare.

La spiegazione moderna è che la luce polarizzata linearmente si può scomporre in due componenti polarizzate circolarmente, una destrorsa e una sinistrorsa, e che una sostanza chirale ha indici di rifrazione leggermente diversi per le due: le due componenti avanzano a velocità diverse, e la loro ricomposizione all'uscita dà un piano ruotato.

I due enantiomeri ruotano il piano di angoli uguali e opposti.

Chi ruota in senso orario, guardando verso la sorgente, si dice **destrogiro** e si indica con il segno più; chi ruota in senso antiorario si dice **levogiro** e si indica con il segno meno.

Il modulo insiste su un punto che genera confusione: il segno della rotazione non ha alcuna relazione fissa con le lettere D e L. Il D-glucosio è destrogiro, il D-fruttosio è levogiro, e appartengono entrambi alla serie D.

La ragione è che la rotazione dipende da tutta la molecola e dalla lunghezza d'onda, mentre la lettera di Fischer dipende dalla configurazione di un solo carbonio di riferimento.

::: figura libro-polarimetro
{"w":640,"h":210,"items":[{"t":"circle","p":[50,120,22],"c":"accent"},{"t":"text","p":[50,162],"s":"lampada","c":"accent","size":11},{"t":"arrow","p":[75,120,600,120],"c":"ax","w":1.2,"head":8},{"t":"rect","p":[134,72,12,96],"c":"body","r":3},{"t":"poly","pts":[[134,72],[146,72],[146,168],[134,168]],"close":true,"c":"force2","w":1.6},{"t":"line","p":[140.0,90.0,140.0,150.0],"c":"force2","w":2.4},{"t":"text","p":[140,186],"s":"polarizzatore","c":"force2","size":11},{"t":"rect","p":[220,94,200,52],"c":"body","r":6},{"t":"poly","pts":[[220,94],[420,94],[420,146],[220,146]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[320,124],"s":"soluzione chirale","c":"force3","size":12},{"t":"text","p":[320,186],"s":"lunghezza l, concentrazione c","c":"muted","size":11},{"t":"rect","p":[494,72,12,96],"c":"body","r":3},{"t":"poly","pts":[[494,72],[506,72],[506,168],[494,168]],"close":true,"c":"force2","w":1.6},{"t":"line","p":[487.3,92.8,512.7,147.2],"c":"force2","w":2.4},{"t":"text","p":[500,186],"s":"analizzatore","c":"force2","size":11},{"t":"line","p":[500,64,500,44],"c":"muted","w":1},{"t":"line","p":[500,120,516.9,83.7],"c":"force","w":1.6,"dash":true},{"t":"text","p":[530,60],"s":"α","c":"force","size":14},{"t":"text","p":[600,106],"s":"occhio","c":"ax","size":11,"a":"end"}]}
---
Schema di un polarimetro. Il polarizzatore seleziona un piano di vibrazione; la soluzione chirale lo ruota di un angolo $\alpha$; l'analizzatore, ruotato dello stesso angolo, lascia passare di nuovo la luce.
:::

## La rotazione specifica {#specifica}

La rotazione misurata cresce con la quantità di sostanza che la luce incontra, quindi con la concentrazione e con la lunghezza del tubo.

::: legge Rotazione specifica
$$[\alpha] = \frac{\alpha}{l\,c}$$
con $\alpha$ in gradi, $l$ in decimetri e $c$ in grammi per millilitro. Il valore si riferisce di solito alla riga gialla del sodio e a venti gradi.
:::

Il saccarosio ha rotazione specifica di più 66,5 gradi.

Una soluzione con trenta grammi in cento millilitri, cioè $c = 0{,}30$ grammi per millilitro, in un tubo da un decimetro, ruota il piano di

$$\alpha = 66{,}5 \times 1 \times 0{,}30 = 19{,}95 \approx 20^\circ .$$

La relazione è lineare, quindi raddoppiare la concentrazione raddoppia l'angolo, e lo stesso vale per la lunghezza del tubo.

| c (g/mL) | l (dm) | α del saccarosio (gradi) |
|---|---|---|
| 0,10 | 1 | 6,65 |
| 0,30 | 1 | 19,95 |
| 0,30 | 2 | 39,90 |
| 0,05 | 2 | 6,65 |
| 0,30 | 0,5 | 9,98 |

La prima e la quarta riga mostrano che un tubo più lungo compensa una soluzione più diluita, e questa è la strada che si segue quando il campione è poco.

## Il racemo {#racemo}

Una miscela in parti uguali dei due enantiomeri si chiama **racemo**, o miscela racemica. Una miscela del genere lascia il piano della luce dove lo trova, perché i due contributi si annullano.

Il nome viene dall'acido racemico delle botti di vino, la sostanza che Pasteur separò.

Un racemo si ottiene quasi sempre quando una molecola chirale si forma da reagenti achirali senza catalizzatori chirali: le due forme hanno la stessa energia, si formano attraverso stati di transizione speculari, quindi hanno la stessa probabilità.

Questa è la ragione per cui l'omochiralità della vita richiede una spiegazione: la chimica ordinaria non la produce.

## L'eccesso enantiomerico {#eccesso}

Per misurare quanto una miscela si allontani dal racemo si usa l'eccesso enantiomerico.

::: definizione Eccesso enantiomerico
$$ee = \frac{L - D}{L + D}$$
dove $L$ e $D$ sono le quantità dei due enantiomeri. Vale zero per un racemo, uno per la forma L pura, meno uno per la forma D pura.
:::

Una miscela con il 75 per cento di forma L e il 25 per cento di forma D ha

$$ee = \frac{75 - 25}{100} = 0{,}50 = 50 \ \% .$$

Si può leggere la miscela come metà racemo e metà forma L pura: le molecole in eccesso sono quelle rimaste senza compagno speculare.

La relazione inversa serve altrettanto spesso: la frazione di forma L vale

$$f_L = \frac{1 + ee}{2} ,$$

quindi un eccesso del 30 per cento corrisponde al 65 per cento di forma L.

| ee | Frazione L | Frazione D |
|---|---|---|
| 0 % | 50,0 % | 50,0 % |
| 1 % | 50,5 % | 49,5 % |
| 10 % | 55,0 % | 45,0 % |
| 18,5 % | 59,25 % | 40,75 % |
| 50 % | 75,0 % | 25,0 % |
| 99 % | 99,5 % | 0,5 % |

La quarta riga corrisponde all'eccesso misurato per l'isovalina nel meteorite di Murchison, e mostra quanto un eccesso del diciotto per cento sia lontano dall'omochiralità: quattro molecole su dieci sono ancora della forma opposta.

::: figura libro-eccesso
{"w":640,"h":290,"items":[{"t":"axes","o":[90,250],"x":[520,"frazione di forma L (%)"],"y":[230,"ee (%)"],"sx":3.6,"sy":1.1,"xt":[[0,"0"],[25,"25"],[50,"50"],[75,"75"],[100,"100"]],"yt":[[0,"−100"],[50,"−50"],[100,"0"],[150,"50"],[200,"100"]]},{"t":"plot","o":[90,250],"sx":3.6,"sy":1.1,"pts":[[0,0],[100,200]],"c":"force2","w":2.4},{"t":"line","p":[90.0,140.0,450.0,140.0],"c":"muted","w":0.8,"dash":true},{"t":"circle","p":[270.0,140.0,5],"c":"muted"},{"t":"text","p":[278.0,156.0],"s":"racemo","c":"muted","size":11,"a":"start"},{"t":"circle","p":[360.0,85.0,5],"c":"force"},{"t":"text","p":[350.0,79.0],"s":"75 % L: ee = 50 %","c":"force","size":11,"a":"end"},{"t":"circle","p":[450.0,30.0,5],"c":"force"},{"t":"text","p":[440.0,34.0],"s":"L pura","c":"force","size":11,"a":"end"},{"t":"circle","p":[90.0,250.0,5],"c":"force"},{"t":"text","p":[100.0,254.0],"s":"D pura","c":"force","size":11,"a":"start"}]}
---
Eccesso enantiomerico in funzione della frazione di forma L nella miscela. Il racemo, con il $50\%$ di ciascuna forma, ha eccesso nullo; la sostanza pura ha eccesso del $100\%$.
:::

## Dalla rotazione all'eccesso {#purezza}

Poiché la rotazione è proporzionale all'eccesso, il rapporto fra la rotazione di una miscela e quella dell'enantiomero puro dà direttamente l'eccesso, una quantità chiamata anche purezza ottica.

Una soluzione di saccarosio che mostrasse rotazione specifica di più 13,3 gradi avrebbe

$$ee = \frac{13{,}3}{66{,}5} = 0{,}20 = 20 \ \% .$$

Il metodo è semplice e ha un limite di sensibilità.

Per misurare un eccesso dell'uno per cento su una sostanza con rotazione specifica di quindici gradi, in un tubo da un decimetro con concentrazione di 0,01 grammi per millilitro, l'angolo da misurare vale

$$\alpha = 15 \times 1 \times 0{,}01 \times 0{,}01 = 1{,}5\times10^{-3} \ \text{gradi} ,$$

cioè cinque secondi d'arco, al limite di quello che un polarimetro da laboratorio distingue.

Gli eccessi dei meteoriti, di qualche per cento su quantità di microgrammi, sono quindi fuori portata per la polarimetria, e si misurano separando prima i due enantiomeri con la cromatografia su fase stazionaria chirale e contandoli poi con lo spettrometro di massa.

## Che cosa misura la colonia {#misura}

Il laboratorio di {{colonia}} usa il polarimetro per i controlli e la cromatografia per i campioni veri.

Il polarimetro serve a verificare gli standard: una soluzione di L-alanina pura in acido cloridrico diluito deve dare più 14,5 gradi di rotazione specifica, e qualunque scostamento segnala un errore di pesata o una contaminazione.

I campioni di ghiaccio danno quantità troppo piccole, quindi passano in cromatografia.

La procedura di controllo che Ferreira ha imposto prevede che ogni serie cromatografica includa un racemo sintetico preparato in laboratorio: se la colonna restituisce per quel racemo un eccesso diverso da zero oltre l'incertezza, l'intera serie è sospetta, perché la colonna sta introducendo un'asimmetria propria.

Negli ultimi due anni questo controllo ha scartato tre serie su quarantuno.

## La dispersione ottica rotatoria {#dispersione}

La rotazione specifica dipende dalla lunghezza d'onda, e la dipendenza porta informazione.

Lontano da qualunque banda di assorbimento, la rotazione cresce al diminuire della lunghezza d'onda secondo la relazione di Drude:

$$[\alpha] = \frac{K}{\lambda^2 - \lambda_0^2} ,$$

dove $\lambda_0$ è la lunghezza d'onda della banda di assorbimento più vicina e $K$ una costante della sostanza.

| λ (nm) | [α] del saccarosio (gradi) |
|---|---|
| 656 | +53,0 |
| 589 | +66,5 |
| 546 | +78,2 |
| 486 | +98,0 |
| 436 | +121,0 |

I valori crescono di un fattore 2,3 passando dal rosso al violetto, quindi la lunghezza d'onda va sempre specificata.

La scelta della riga gialla del sodio a 589 nanometri è storica e pratica: la lampada al sodio è stabile, economica e quasi monocromatica.

La misura a più lunghezze d'onda si chiama dispersione ottica rotatoria, e permette di stimare la posizione della banda di assorbimento, cioè di ricavare informazione strutturale.

Per il saccarosio, un adattamento dei cinque valori della tabella alla relazione di Drude dà $\lambda_0$ attorno a 150 nanometri, coerente con l'assorbimento dei gruppi idrossilici nell'ultravioletto lontano.

## Il dicroismo circolare {#dicroismo}

Esiste una seconda tecnica, più informativa, che misura la differenza di assorbimento fra le due componenti circolari invece della differenza di indice di rifrazione.

Si chiama dicroismo circolare, e la grandezza misurata è

$$\Delta A = A_{\text{s}} - A_{\text{d}} ,$$

cioè la differenza fra le assorbanze per luce polarizzata circolarmente sinistrorsa e destrorsa.

La tecnica funziona soltanto dentro una banda di assorbimento, quindi richiede di conoscere lo spettro della sostanza, e in cambio dà uno spettro invece di un numero.

| Tecnica | Dove funziona | Che cosa dà |
|---|---|---|
| polarimetria | lontano dalle bande | un numero per lunghezza d'onda |
| dispersione ottica rotatoria | lontano dalle bande | una curva, posizione della banda |
| dicroismo circolare | dentro le bande | uno spettro, struttura secondaria |

L'uso più comune del dicroismo circolare riguarda le proteine: l'elica alfa, il foglietto beta e il gomitolo casuale hanno spettri caratteristici nell'ultravioletto lontano, quindi la tecnica misura la composizione strutturale di una proteina in soluzione.

Il laboratorio di {{colonia}} non dispone dello strumento, perché richiede una sorgente ultravioletta intensa e un modulatore fotoelastico, e questa è una delle lacune che la relazione annuale segnala.

## Domande {#esercizi}

::: esercizio Rotazione da calcolare [base]
Una soluzione di una sostanza con rotazione specifica di più 45 gradi, concentrazione 0,20 grammi per millilitro, in un tubo da 2 decimetri. Quale angolo si misura?
>>> soluzione
$\alpha = 45 \times 2 \times 0{,}20 = 18$ gradi.
:::

::: esercizio La legge di Malus [medio]
Un analizzatore è ruotato di 88 gradi rispetto al polarizzatore. Di quanto cambia la trasmissione se lo si ruota di un altro grado, fino a 89?
>>> soluzione
A 88 gradi $\cos^2 88^\circ = 1{,}22\times10^{-3}$, a 89 gradi $\cos^2 89^\circ = 3{,}05\times10^{-4}$. La trasmissione passa dallo 0,122 per cento allo 0,0305 per cento, cioè si riduce a un quarto. Vicino all'estinzione la sensibilità è massima, e questo giustifica la scelta di lavorare al minimo.
:::

::: esercizio Il controllo con il racemo [avanzato]
Perché una colonna cromatografica chirale potrebbe restituire un eccesso non nullo per un racemo vero, e come si corregge il problema?
>>> soluzione
Perché i due enantiomeri escono a tempi diversi e i loro picchi possono avere forme diverse: se uno dei due si allarga per interazioni secondarie con la fase stazionaria, l'area calcolata dipende da come si integra il picco, quindi l'eccesso apparente non è nullo.
:::
