---
id: m05
titolo: L'altezza dell'arco di Silvel
sottotitolo: Laboratorio sotto un grande arco di roccia, dove l'altezza si ricava da due angoli di elevazione misurati da due punti allineati e la luce dalle distanze dei due piedi e dall'angolo fra loro; le misure ripetute dai gruppi stimano l'errore, e un mezzo grado pesa più di quanto la classe si aspetta
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:arco
concetti: triangolo rettangolo; tangente; teorema dei seni; teorema del coseno; funzioni goniometriche inverse
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Dai triangoli ai valori notevoli» e «Triangoli qualunque: area, seni e coseni»; le misure dei gruppi sono di fantasia
---
## L'arco {#arco}

L'Arco di Silvel è una grande arcata di roccia, scavata dall'acqua e dal vento in uno strato tenero sotto uno più resistente. Il peso della roccia comprime l'arco lungo la sua curva, e con una gravità di {{gRel|2}} volte quella terrestre un arco della stessa roccia e della stessa forma deve essere più piccolo del suo gemello terrestre più grande. Le guide della colonia dicono che è alto 32 metri e largo 43. Ottavia Lanzoni chiede alla classe di verificarlo con un clinometro, un metro a nastro e un telemetro laser, senza salire sull'arco.

## La prima misura: l'altezza {#altezza}

Il punto più alto dell'arco, la chiave, sta sopra una conca piena di massi, e nessuno può mettersi esattamente sotto di essa per misurare la distanza orizzontale. Corrado Pallavicini, che accompagna la classe, suggerisce il metodo dei due angoli. Da un primo punto $P_1$ si misura l'angolo di elevazione $\alpha$ della chiave; poi ci si allontana di una distanza nota $d$ lungo la stessa direzione, fino a un punto $P_2$, e si misura il nuovo angolo $\beta$, più piccolo.

Chiamiamo $h$ il dislivello fra l'occhio e la chiave e $x$ la distanza orizzontale, sconosciuta, fra $P_1$ e il punto sotto la chiave. Dai due triangoli rettangoli
$$x=h\cot\alpha,\qquad x+d=h\cot\beta,$$
dove la cotangente è il reciproco della tangente. Sottraendo la prima dalla seconda, la distanza sconosciuta scompare:
$$d=h\,(\cot\beta-\cot\alpha)\quad\Longrightarrow\quad h=\frac d{\cot\beta-\cot\alpha}.$$

## I dati {#dati}

La classe si divide in quattro gruppi. Ogni gruppo misura i due angoli con il clinometro, da due punti a 15 metri l'uno dall'altro, con l'occhio a 1,5 metri dal suolo:

| gruppo | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $\alpha$ (°) | 54,5 | 55,0 | 55,5 | 55,0 |
| $\beta$ (°) | 40,0 | 39,5 | 40,5 | 40,0 |

Le medie sono $\alpha=55{,}0°$ e $\beta=40{,}0°$. Con $\cot55°\approx0{,}700$ e $\cot40°\approx1{,}192$,
$$h\approx\frac{15}{1{,}192-0{,}700}=\frac{15}{0{,}492}\approx30{,}5\ \text{metri}.$$
Aggiungendo l'altezza dell'occhio si ottengono circa 32,0 metri, come dichiarano le guide. La distanza orizzontale fra $P_1$ e il punto sotto la chiave risulta $x=h\cot\alpha\approx21{,}4$ metri.

Nicolò Fabbriani controlla il risultato con il teorema dei seni. Nel triangolo formato da $P_1$, $P_2$ e la chiave, l'angolo in $P_2$ è $\beta=40°$, quello in $P_1$ è il supplementare di $\alpha$, cioè $125°$, e quello alla chiave è $\alpha-\beta=15°$. La distanza da $P_2$ alla chiave è $15\cdot\sin125°/\sin15°\approx47{,}5$ metri, e il dislivello è $47{,}5\cdot\sin40°\approx30{,}5$. I due metodi danno lo stesso numero.

## La seconda misura: la luce {#luce}

Per la larghezza dell'arco servono i due piedi, $A$ e $B$, separati dalla conca dei massi. Corrado si mette in un punto $O$ da cui vede entrambi, misura con il telemetro le distanze $OA=30{,}0$ metri e $OB=35{,}0$ metri, e con il teodolite l'angolo fra le due direzioni, $82°$. La luce è il lato opposto all'angolo noto, e il teorema del coseno dà
$$AB^2=30^2+35^2-2\cdot30\cdot35\cos82°\approx2125-292=1833,$$
cioè $AB\approx42{,}8$ metri. Le guide dicevano 43: la differenza sta dentro l'errore delle misure.

## Un controllo con l'ombra {#ombra}

Nel primo pomeriggio la classe trova un terzo metodo. L'almanacco della colonia dà, per quell'ora, un'altezza della stella di $40°$, e l'ombra della chiave dell'arco cade sul terreno davanti alla conca. Nicolò segna con un paletto il punto in cui cade l'ombra della chiave, e Corrado misura con il telemetro la sua distanza orizzontale dal punto del terreno sotto la chiave, che ora conoscono: circa 38,1 metri. L'altezza della chiave sul terreno è il cateto opposto all'angolo di $40°$:
$$38{,}1\cdot\tan40°\approx38{,}1\cdot0{,}839\approx32{,}0\ \text{metri}.$$
Tre metodi diversi, due angoli di elevazione, il teorema dei seni e l'ombra, danno lo stesso valore. Ottavia fa notare che il terzo metodo non richiede alcuno strumento per gli angoli, perché l'angolo lo fornisce l'almanacco, ma dipende dall'orizzontalità del terreno su cui cade l'ombra: un pendio di pochi gradi cambierebbe la lunghezza dell'ombra e quindi il risultato.

## Quanto pesa mezzo grado {#errore}

Le misure dei gruppi differiscono di mezzo grado al massimo. Ottavia chiede quanto cambi l'altezza. Con $\alpha=55{,}5°$ e $\beta=40°$ si ottiene $h\approx29{,}7$ metri; con $\alpha=55°$ e $\beta=40{,}5°$ si ottiene $h\approx31{,}9$. Mezzo grado su un solo angolo sposta il risultato di quasi un metro, e nel caso peggiore di più. Il motivo sta nella formula: il denominatore, $\cot\beta-\cot\alpha\approx0{,}49$, è una differenza fra due numeri vicini, e piccoli errori su ciascuno diventano grandi in proporzione sulla differenza.

La classe trova due rimedi. Il primo è allontanarsi di più fra le due stazioni: con $d$ maggiore, la differenza fra gli angoli cresce, e il denominatore smette di essere piccolo. Il secondo è mediare molte misure, come hanno fatto i quattro gruppi: la media di misure indipendenti ha un errore più piccolo di ciascuna. Corrado aggiunge che con il teodolite, che legge il centesimo di grado, l'errore sull'altezza scende a pochi centimetri.

Nicolò propone di usare la base più lunga possibile, e Corrado gli fa notare un limite pratico: allontanandosi troppo, la chiave dell'arco si confonde con lo sfondo e l'angolo si misura peggio, e il terreno potrebbe non restare in piano. La scelta della base è un compromesso fra la geometria del triangolo e la qualità delle misure.


## Che cosa resta {#bilancio}

L'altezza di un punto irraggiungibile si ricava da due angoli di elevazione misurati da due stazioni allineate, eliminando la distanza sconosciuta fra le due equazioni del triangolo rettangolo; il teorema dei seni nel triangolo delle due stazioni dà un controllo indipendente. La distanza fra due punti separati da un ostacolo si ricava con il teorema del coseno, da due distanze e dall'angolo compreso. Gli errori sugli angoli pesano molto quando la formula contiene una differenza fra numeri vicini, e una base più lunga o la media di più misure li riducono. Un'ombra di lunghezza nota, con l'altezza della stella data dall'almanacco, offre un terzo controllo. La classe lascia sul posto un cartello con i propri risultati: 32 metri di altezza, 43 di luce.

## Domande di controllo {#controllo}

::: esercizio Due angoli, un'altezza [medio]
Da due stazioni allineate a 20 metri l'una dall'altra, la cima di un pinnacolo si vede con angoli di $45°$ e $30°$. Quanto è alto il pinnacolo sopra l'occhio?
>>> soluzione
$\cot30°=\sqrt3\approx1{,}732$ e $\cot45°=1$: $h=20/(1{,}732-1)\approx27{,}3$ metri.
:::

::: esercizio La luce di un altro arco [medio]
Da un punto, i piedi di un arco distano 24 e 28 metri, e l'angolo fra le due direzioni è $60°$. Quanto è larga l'arcata?
>>> soluzione
$AB^2=576+784-2\cdot24\cdot28\cdot0{,}5=1360-672=688$, quindi $AB\approx26{,}2$ metri.
:::

::: esercizio Una base più lunga [medio]
Con le stazioni a 30 metri l'una dall'altra, quale angolo $\beta$ misurerebbe la seconda stazione, se la prima resta dove vede la chiave a $55°$? Usa $h=30{,}5$ metri e $x=21{,}4$ metri.
>>> soluzione
La seconda stazione dista $21{,}4+30=51{,}4$ metri in orizzontale: $\tan\beta=30{,}5/51{,}4\approx0{,}593$, e $\beta=\arctan0{,}593\approx30{,}7°$. La differenza fra gli angoli passa da 15 a circa 24 gradi.
:::

::: esercizio L'altezza dall'ombra [medio]
Con la stella a $35°$ sull'orizzonte, l'ombra della cima di un pinnacolo cade a 27 metri dal punto sotto la cima, su terreno orizzontale. Quanto è alto il pinnacolo?
>>> soluzione
$27\tan35°\approx27\cdot0{,}700\approx18{,}9$ metri.
:::
