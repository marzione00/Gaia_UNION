---
id: m20
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalle conversioni fra lunghezza d'onda ed energia ai livelli dell'idrogeno, dalle onde di materia alla legge di Lambert-Beer
tipo: problemi
livello: applica
minuti: 85
luogo: base
concetti: lunghezza d'onda, frequenza e numero d'onda; fotoni ed energia di Planck; energia di una mole di fotoni; radiazione del corpo nero e legge di Wien; effetto fotoelettrico; formula di Rydberg e serie dell'idrogeno; modello di Bohr; livelli energetici e transizioni; energia di ionizzazione; lunghezza d'onda di de Broglie; principio di indeterminazione; particella in una scatola; spettroscopia di assorbimento e legge di Lambert-Beer; ordini di grandezza
fonti: problemi originali scritti per questo pianeta; costanti da E. Tiesinga e altri, CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010; Libro della galassia, capitolo «Livelli atomici e spettri», esercizi
---
## I dati {#dati}

Costante di Planck $h = 6{,}626\cdot10^{-34}\un{J\,s}$, $\hbar = 1{,}055\cdot10^{-34}\un{J\,s}$; velocità della luce $c = 2{,}998\cdot10^{8}\un{m/s}$; costante di Avogadro $6{,}022\cdot10^{23}$ per mole; elettronvolt $1{,}602\cdot10^{-19}$ joule; massa dell'elettrone $9{,}109\cdot10^{-31}$ chilogrammi, del protone $1{,}673\cdot10^{-27}$ chilogrammi. Combinazioni utili: $hc = 1239{,}84$ elettronvolt per nanometro; un elettronvolt per particella vale 96,485 kilojoule per mole. Costante di Rydberg dell'idrogeno $1{,}0968\cdot10^{7}$ per metro; livelli dell'idrogeno $E_n = -13{,}6\un{eV}/n^2$; per una particella in una scatola di un nanometro, l'elettrone ha $h^2/(8m_eL^2) \simeq 0{,}376$ elettronvolt.

## Come lavorare {#metodo}

Quasi tutti i problemi di questo pianeta si risolvono passando fra tre descrizioni della stessa luce: la lunghezza d'onda, la frequenza e l'energia del fotone, per particella o per mole. Conviene scegliere subito l'unità in cui ragionare: gli elettronvolt e i nanometri per i singoli atomi, i kilojoule per mole per il confronto con i legami chimici, i joule e i metri quando entrano masse e velocità. Nei problemi sui livelli conviene disegnare uno schema dei livelli con le frecce dei salti prima di calcolare; nei problemi sull'assorbimento, scrivere che cosa è proporzionale a che cosa.

Due controlli valgono quasi sempre. Il primo: un fotone visibile porta fra 1,6 e 3,3 elettronvolt, cioè fra circa 160 e 320 kilojoule per mole; un risultato molto lontano segnala un errore di unità, oppure una luce fuori dal visibile. Il secondo: per l'idrogeno nessun fotone emesso da un atomo legato può superare i 13,6 elettronvolt, cioè avere lunghezza d'onda inferiore a circa 91 nanometri.

## Livello base {#base}

::: esercizio La riga rossa [base]
Calcola la frequenza e il numero d'onda della riga dell'idrogeno misurata a 656,28 nanometri.
>>> soluzione
$\nu = c/\lambda \approx 4{,}57\cdot10^{14}$ hertz; $\tilde\nu = 1/(6{,}5628\cdot10^{-5}\un{cm}) \approx 15\,240$ per centimetro.
:::

::: esercizio Il diodo dei telescopi [base]
Calcola l'energia di un fotone di 405 nanometri in joule, in elettronvolt e per mole.
>>> soluzione
$E = hc/\lambda \approx 4{,}90\cdot10^{-19}$ joule, cioè 3,06 elettronvolt e circa 295 kilojoule per mole.
:::

::: esercizio Una stella rossa [base]
Una nana rossa ha una superficie a 3500 kelvin. Dove cade il massimo della sua emissione?
>>> soluzione
$\lambda_\mathrm{max} = 2{,}898\cdot10^{-3}/3500 \approx 828$ nanometri, nell'infrarosso vicino.
:::

::: esercizio Un elettrone lento [base]
Calcola la lunghezza d'onda di de Broglie di un elettrone che si muove a un milione di metri al secondo.
>>> soluzione
$\lambda = h/(m_ev) = 6{,}626\cdot10^{-34}/(9{,}109\cdot10^{-31} \times 10^{6}) \approx 0{,}727$ nanometri.
:::

::: esercizio Quante righe [base]
Un gas di idrogeno è eccitato fino al quarto livello. Quante righe diverse può emettere? Quali appartengono alla serie di Balmer?
>>> soluzione
$4 \times 3/2 = 6$ righe. Alla serie di Balmer appartengono i salti da 3 a 2 e da 4 a 2.
:::

## Livello medio {#medio}

::: esercizio La prima riga di Paschen [medio]
Calcola la lunghezza d'onda della transizione da $n = 4$ a $n = 3$ dell'idrogeno. In quale regione dello spettro cade?
>>> soluzione
$1/\lambda = 1{,}0968\cdot10^{7}\,(1/9 - 1/16)$, quindi $\lambda \approx 1876$ nanometri, nell'infrarosso.
:::

::: esercizio Zinco e sodio [medio]
Luce ultravioletta di 300 nanometri colpisce una lastra di zinco, con lavoro di estrazione 4,3 elettronvolt, e una di sodio, con 2,28 elettronvolt. Da quale lastra escono elettroni, e con quale energia cinetica massima?
>>> soluzione
I fotoni portano $1239{,}84/300 \approx 4{,}13$ elettronvolt: meno dei 4,3 dello zinco, che non emette. Dal sodio escono elettroni con un'energia cinetica massima di circa 1,85 elettronvolt.
:::

::: esercizio Lo ione litio [medio]
Calcola l'energia di ionizzazione dello ione $\mathrm{Li^{2+}}$ nello stato fondamentale, in elettronvolt e in kilojoule per mole, e la lunghezza d'onda massima di un fotone capace di ionizzarlo.
>>> soluzione
$13{,}6 \times 3^2 = 122{,}4$ elettronvolt, circa 11 800 kilojoule per mole; $\lambda = 1239{,}84/122{,}4 \approx 10{,}1$ nanometri, nell'ultravioletto estremo.
:::

::: esercizio Un protone nel nucleo [medio]
Un protone è confinato in un nucleo largo circa $10^{-14}$ metri. Stima l'indeterminazione minima sulla sua velocità.
>>> soluzione
$\Delta v \ge \hbar/(2m_p\Delta x) \approx 1{,}055\cdot10^{-34}/(2 \times 1{,}673\cdot10^{-27} \times 10^{-14}) \approx 3{,}2\cdot10^{6}$ metri al secondo, circa l'uno per cento della velocità della luce.
:::

::: esercizio Una seconda retta [medio]
Una soluzione di riferimento a 2,0 milligrammi per litro di un metallo dà un'assorbanza di 0,25. Quale concentrazione corrisponde a un'assorbanza di 0,60, se vale la legge di Lambert-Beer? Quale frazione della luce attraversa quella soluzione?
>>> soluzione
La concentrazione è proporzionale all'assorbanza: $2{,}0 \times 0{,}60/0{,}25 = 4{,}8$ milligrammi per litro. La trasmittanza vale $10^{-0{,}60} \approx 0{,}25$, cioè il 25 per cento.
:::

## Livello avanzato {#avanzato}

::: esercizio Ionizzare dal secondo livello [avanzato]
Quale lunghezza d'onda massima deve avere un fotone per ionizzare un atomo di idrogeno che si trova nel secondo livello? Quanta energia serve per una mole di questi atomi?
>>> soluzione
Servono $13{,}6/4 = 3{,}40$ elettronvolt, cioè $\lambda \le 1239{,}84/3{,}40 \approx 365$ nanometri, il limite della serie di Balmer. Per una mole circa 328 kilojoule.
:::

::: esercizio Una molecola nella scatola [avanzato]
Un elettrone si muove lungo una molecola, trattata come una scatola di 0,80 nanometri. Calcola la lunghezza d'onda della transizione dal secondo al terzo livello.
>>> soluzione
$\Delta E = (9 - 4) \times 0{,}376/0{,}80^2 \approx 2{,}94$ elettronvolt, cioè circa 422 nanometri, nel violetto.
:::

::: esercizio La lampada delle serre [avanzato]
Un apparecchio a diodi rossi emette 100 watt di luce a 660 nanometri. Quante micromoli di fotoni emette al secondo? Quanti metri quadrati può illuminare con 208 micromoli per metro quadrato al secondo?
>>> soluzione
Ogni fotone porta $3{,}01\cdot10^{-19}$ joule: $100/3{,}01\cdot10^{-19} \approx 3{,}32\cdot10^{20}$ fotoni al secondo, cioè circa 552 micromoli. Bastano per circa 2,7 metri quadrati.
:::

::: esercizio Lontano dal nucleo [avanzato]
Per l'orbitale $1s$ la probabilità di trovare l'elettrone entro una distanza $R$ vale $1 - e^{-2x}(1 + 2x + 2x^2)$, con $x = R/a_0$. Calcola la probabilità entro $2a_0$ e entro mezzo raggio di Bohr.
>>> soluzione
Per $x = 2$ circa 0,76; per $x = 0{,}5$ circa 0,080. Tre quarti delle misure trovano l'elettrone entro due raggi di Bohr, meno di una su dieci entro mezzo raggio.
:::

::: esercizio Righe che si confondono [avanzato]
Mostra che il salto da $n = 6$ a $n = 4$ dello ione $\mathrm{He^+}$ ha quasi la stessa energia della riga rossa dell'idrogeno. Perché gli spettroscopisti del primo Novecento attribuirono all'idrogeno alcune righe dell'elio ionizzato?
>>> soluzione
$54{,}4\,(1/16 - 1/36) \approx 1{,}889$ elettronvolt, uguale a $13{,}6\,(1/4 - 1/9)$. Per ogni salto dell'idrogeno da $n_2$ a $n_1$ esiste un salto dello ione elio da $2n_2$ a $2n_1$ con la stessa energia, salvo una piccolissima correzione dovuta alla massa del nucleo; nelle stelle calde le due famiglie di righe si sovrapponevano.
:::
