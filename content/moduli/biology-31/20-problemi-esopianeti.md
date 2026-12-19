---
id: m20
titolo: Problemi sugli esopianeti
sottotitolo: Transiti, velocità radiali, probabilità e densità
tipo: problemi
livello: applica
minuti: 65
luogo: sito:relitto
concetti: profondità del transito; durata del transito; probabilità di transito; semiampiezza; densità media; massa minima
fonti: quaderno della specola di {{colonia}}, raccolta di problemi; Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Esercizi
c-gr: g/9.81
c-albp: 100*albedo
---

Il relitto del primo rimorchiatore d'alta quota, lasciato sul passo come deposito, ospita le sessioni di esercizio del programma.

## I dati {#dati}

| Grandezza | Simbolo | Valore |
|---|---|---|
| raggio solare | $R_\odot$ | 695 700 chilometri |
| raggio terrestre | $R_\oplus$ | 6 371 chilometri |
| raggio di Giove | $R_J$ | 71 492 chilometri |
| massa solare | $M_\odot$ | $1{,}989\times10^{30}$ chilogrammi |
| massa terrestre | $M_\oplus$ | $5{,}972\times10^{24}$ chilogrammi |
| unità astronomica | | $1{,}496\times10^{8}$ chilometri |
| costante di gravitazione | $G$ | $6{,}674\times10^{-11}$ unità del sistema internazionale |

Le prime tre righe servono nei problemi sui transiti, le altre in quelli dinamici.

| Grandezza del sistema locale | Valore |
|---|---|
| raggio di {{stella}} | 136 357 chilometri, 0,196 raggi solari |
| massa di {{stella}} | 0,162 masse solari |
| raggio dell'orbita | {{a|4}} unità astronomiche |
| periodo | {{year|4}} giorni |
| raggio di {{pianeta}} | {{R|0}} chilometri |
| massa di {{pianeta}} | {{MRel|3}} masse terrestri |

Le sei righe servono nei problemi di confronto.

## Avvertenze {#avvertenze}

Le soluzioni di questa raccolta si fermano a due o tre cifre significative. Nei problemi sui transiti si trascura l'oscuramento al bordo e si assume un transito centrale. Nei problemi sulle velocità radiali si assume un'orbita circolare e un'inclinazione di novanta gradi, quindi un seno unitario.

## Come impostare i problemi {#impostazione}

I problemi di questa raccolta appartengono a tre famiglie. La prima riguarda i transiti, e si risolve con rapporti fra lunghezze: la profondità è il quadrato del rapporto fra i raggi, la probabilità è il rapporto fra il raggio stellare e quello dell'orbita, la durata è il periodo moltiplicato per quel rapporto e diviso per il pi greco. Il controllo consiste nel verificare che la profondità risulti una frazione piccola, perché un valore superiore a qualche per cento indicherebbe un compagno stellare invece di un pianeta.

La seconda famiglia riguarda la dinamica, e si risolve con la terza legge di Keplero e con la relazione della semiampiezza. L'errore più frequente consiste nel dimenticare gli esponenti frazionari: la massa stellare compare elevata a due terzi e il periodo a meno un terzo, quindi un errore di un fattore due sulla massa stellare produce un errore del trentasette per cento sulla semiampiezza invece che del cento. Il controllo consiste nel confrontare il risultato con i due valori di riferimento, nove centimetri al secondo per il sistema Terra-Sole e 12,5 metri al secondo per quello Sole-Giove.

La terza famiglia riguarda le densità e le composizioni, e richiede attenzione alle unità: le masse si esprimono in chilogrammi, i raggi in metri, e il risultato in chilogrammi al metro cubo si confronta con i 5 513 della Terra e con i 1 326 di Giove. Il controllo consiste nel verificare che un pianeta con densità superiore a quella terrestre abbia una massa compatibile con una composizione di silicati e ferro, perché densità molto maggiori richiedono frazioni di ferro implausibili.

| Famiglia | Relazione principale | Controllo |
|---|---|---|
| transiti | rapporti fra raggi e distanze | profondità piccola |
| dinamica | terza legge e semiampiezza | confronto con i due riferimenti |
| densità | massa divisa per volume | confronto con Terra e Giove |

Una raccomandazione vale per tutte e tre: i dati di partenza hanno due o tre cifre significative, quindi i risultati vanno arrotondati di conseguenza, e un valore riportato con sei cifre suggerisce una precisione inesistente.

## Problemi {#esercizi}

::: esercizio Transito della Terra [base]
Calcola la profondità del transito della Terra davanti al Sole in parti per milione.
>>> soluzione
$\delta=(6371/695\,700)^2=8{,}39\times10^{-5}$, cioè 84 parti per milione.
:::

::: esercizio Transito di Giove [base]
Calcola la profondità del transito di Giove davanti al Sole.
>>> soluzione
$\delta=(71\,492/695\,700)^2=0{,}0106$, cioè circa l'uno per cento.
:::

::: esercizio Transito locale [base]
Calcola la profondità del transito di {{pianeta}} davanti a {{stella}}.
>>> soluzione
$\delta=(7008{,}1/136\,357)^2=2{,}64\times10^{-3}$, cioè 2 641 parti per milione.
:::

::: esercizio Probabilità di transito [base]
Calcola la probabilità che {{pianeta}} transiti per un osservatore lontano.
>>> soluzione
$R_s/a=136\,357/3\,051\,840=0{,}0447$, cioè il 4,47 per cento.
:::

::: esercizio Durata del transito [medio]
Calcola la durata di un transito centrale di {{pianeta}}.
>>> soluzione
$T=(P/\pi)(R_s/a)=(63{,}38\ \text{ore}/\pi)\cdot 0{,}0447=0{,}902$ ore, cioè 54 minuti.
:::

::: esercizio Raggio dal rapporto [medio]
Un transito profondo 900 parti per milione davanti a una stella di 0,5 raggi solari: quanto vale il raggio del pianeta?
>>> soluzione
$R_p=R_s\sqrt{\delta}=0{,}5\cdot 695\,700\cdot 0{,}03=10\,436$ chilometri, cioè 1,64 raggi terrestri.
:::

::: esercizio Densità media [medio]
Calcola la densità media di {{pianeta}} e confrontala con quella terrestre.
>>> soluzione
$\rho=M/(\frac43\pi R^3)=7{,}95\times10^{24}/(1{,}44\times10^{21})=5\,514$ chilogrammi al metro cubo, praticamente uguale ai 5 513 della Terra.
:::

::: esercizio Semiampiezza locale [medio]
Calcola la semiampiezza della velocità radiale che {{pianeta}} impone a {{stella}}.
>>> soluzione
Con $P=228\,165$ secondi, $(2\pi G/P)^{1/3}=1{,}22\times10^{-5}$ e $M^{2/3}=4{,}70\times10^{19}$, si ottiene $K=1{,}22\times10^{-5}\cdot 7{,}95\times10^{24}/4{,}70\times10^{19}=2{,}07$ metri al secondo.
:::

::: esercizio Raggio dell'orbita dal periodo [medio]
Verifica il raggio dell'orbita di {{pianeta}} con la terza legge di Keplero.
>>> soluzione
$a=(GMP^2/4\pi^2)^{1/3}$ con $M=3{,}22\times10^{29}$ chilogrammi e $P=228\,165$ secondi dà $3{,}05\times10^{9}$ metri, cioè 0,0204 unità astronomiche.
:::

::: esercizio Il numero di stelle [avanzato]
Quante stelle occorre sorvegliare per attendersi un transito di un pianeta come {{pianeta}}, assumendo che metà delle nane rosse ne possieda uno?
>>> soluzione
Il prodotto della probabilità geometrica per la frazione di stelle vale $0{,}0447\cdot 0{,}5=0{,}0224$, quindi occorrono circa quarantacinque stelle, prima di tenere conto dell'efficienza di rilevazione, che aumenta il numero di un fattore fra due e dieci.
:::

::: esercizio Il confronto delle semiampiezze [avanzato]
Scomponi nei tre fattori il rapporto ventitré fra la semiampiezza locale e quella del sistema Terra-Sole.
>>> soluzione
La massa del pianeta contribuisce 1,33; la massa stellare elevata a meno due terzi contribuisce $0{,}162^{-2/3}=3{,}37$; il periodo elevato a meno un terzo contribuisce $(2{,}6408/365{,}25)^{-1/3}=5{,}17$. Il prodotto vale 23,2, in accordo con il rapporto fra 2,07 metri al secondo e 9 centimetri al secondo.
:::

::: esercizio La correzione del raggio [avanzato]
Di quanto cresce la probabilità di transito di un pianeta di raggio di Giove davanti a una stella di 0,196 raggi solari, includendo i transiti radenti?
>>> soluzione
Il numeratore passa da 136 357 a 207 849 chilometri, cioè cresce del 52 per cento, e la probabilità sale dal 4,47 al 6,81 per cento. I transiti così inclusi sono radenti, con profilo a V e profondità ridotta rispetto al rapporto fra le aree, quindi richiedono una fotometria migliore per essere riconosciuti.
:::

::: esercizio La massa vera [avanzato]
Una stella mostra una semiampiezza compatibile con una massa minima di due masse terrestri. Quale massa vera corrisponde a un'inclinazione di trenta gradi, e quale valore mediano ci si attende per orientamenti casuali?
>>> soluzione
Con un seno di 0,5 la massa vera vale quattro masse terrestri. Per orientamenti casuali il valore mediano del seno vale circa 0,87, quindi la massa vera mediana supera la minima del quindici per cento, cioè vale circa 2,3 masse terrestri.
:::

## Fonti {#fonti}

Quaderno della specola di {{colonia}}, raccolta di problemi. Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Esercizi.
