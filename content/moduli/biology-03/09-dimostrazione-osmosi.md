---
id: m09
titolo: Da dove vengono l'osmosi e il potenziale di membrana
sottotitolo: Due derivazioni dal potenziale chimico
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: osmosi; pressione osmotica; gradiente di concentrazione; equazione di Nernst; permeabilità della membrana
fonti: J. H. van 't Hoff, Die Rolle des osmotischen Druckes, Zeitschrift für physikalische Chemie 1 (1887) 481-508; W. Nernst, Zur Kinetik der in Lösung befindlichen Körper, Zeitschrift für physikalische Chemie 2 (1888) 613-637; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 5 e 6; P. Mitchell, Coupling of Phosphorylation to Electron and Hydrogen Transfer, Nature 191 (1961) 144-148; Libro della galassia, capitolo «Membrane e protocellule», sezioni «Osmosi e pressione osmotica» e «Ioni, potenziale di membrana ed equazione di Nernst»
---

## La pressione osmotica {#osmotica}

Si considerino due comparti separati da una membrana permeabile al solvente e impermeabile al soluto.

All'equilibrio il potenziale chimico del solvente deve essere uguale nei due comparti.

Nel comparto con il solo solvente vale $\mu^\circ(p)$. Nel comparto con il soluto, la presenza di quest'ultimo abbassa la frazione molare del solvente a $x_A$, quindi

$$\mu = \mu^\circ(p+\Pi) + RT\ln x_A ,$$

dove $\Pi$ è la pressione aggiuntiva necessaria a ristabilire l'uguaglianza.

Uguagliando:

$$\mu^\circ(p) = \mu^\circ(p+\Pi) + RT\ln x_A .$$

La dipendenza del potenziale chimico dalla pressione vale $\mathrm{d}\mu = V_m\,\mathrm{d}p$, quindi

$$\mu^\circ(p+\Pi) - \mu^\circ(p) = V_m \Pi ,$$

da cui

$$V_m \Pi = -RT\ln x_A .$$

## L'approssimazione per soluzioni diluite {#diluite}

Per una soluzione diluita, $x_A = 1 - x_B$ con $x_B$ piccola, quindi $\ln x_A \approx -x_B$, e

$$V_m \Pi = RT x_B .$$

La frazione molare del soluto vale $x_B = n_B/n_A$, e il volume totale vale approssimativamente $n_A V_m$, quindi

$$\Pi = \frac{RT n_B}{n_A V_m} = \frac{n_B RT}{V} = cRT ,$$

che è la relazione di van 't Hoff usata nel secondo modulo.

Per un soluto che si dissocia in $i$ particelle, la concentrazione efficace è $ic$, da cui la forma completa $\Pi = icRT$.

## Il potenziale di membrana {#nernst}

La seconda derivazione riguarda il caso in cui il soluto sia uno ione e la membrana sia permeabile a esso soltanto.

Uno ione che attraversa la membrana trasporta carica, quindi genera una differenza di potenziale elettrico, che si oppone all'ulteriore passaggio.

All'equilibrio il potenziale elettrochimico dello ione è uguale nei due comparti:

$$\mu^\circ + RT\ln c_1 + zF\phi_1 = \mu^\circ + RT\ln c_2 + zF\phi_2 ,$$

con $z$ la carica dello ione, $F$ la costante di Faraday e $\phi$ il potenziale elettrico.

Riordinando:

$$\Delta\phi = \phi_1 - \phi_2 = \frac{RT}{zF}\ln\frac{c_2}{c_1} ,$$

che è l'equazione di Nernst.

## I numeri {#numeri}

A 25 gradi, per uno ione monovalente, il fattore $RT/F$ vale 25,7 millivolt, e convertendo al logaritmo decimale si ottiene 59,2 millivolt per decade.

Il risultato pratico è che un rapporto di concentrazioni di dieci corrisponde a una differenza di potenziale di 59 millivolt.

| Rapporto di concentrazione | Potenziale a 25 °C (mV) | Potenziale a 68 °C (mV) |
|---|---|---|
| 2 | 17,8 | 20,4 |
| 10 | 59,2 | 67,7 |
| 100 | 118 | 135 |
| 1 000 | 178 | 203 |

La terza colonna usa la temperatura media di {{pianeta}}, {{Tc|1}} gradi, e mostra che il potenziale generato da un dato gradiente cresce con la temperatura, perché l'agitazione termica spinge di più la diffusione e serve un potenziale maggiore per bilanciarla.

## Il collegamento con l'energia {#energia}

Le due derivazioni si uniscono nel concetto che Peter Mitchell introdusse nel 1961 e che valse il premio Nobel.

Un gradiente di ioni idrogeno attraverso una membrana immagazzina energia in due forme: una chimica, dovuta alla differenza di concentrazione, e una elettrica, dovuta alla differenza di potenziale.

L'energia complessiva per mole di protoni vale

$$\Delta G = RT\ln\frac{c_{\text{out}}}{c_{\text{in}}} + F\Delta\phi = 2{,}303\,RT\,\Delta\mathrm{pH} + F\Delta\phi .$$

Per un mitocondrio, con una differenza di pH di 0,75 unità e un potenziale di 160 millivolt, l'energia vale

$$\Delta G = 2{,}303 \times 8{,}314 \times 310 \times 0{,}75 + 96\,485 \times 0{,}160 = 4\,450 + 15\,440 = 1{,}99\times10^{4} \ \text{J/mol} ,$$

cioè circa 20 chilojoule per mole di protoni.

La sintesi di una molecola di adenosintrifosfato richiede circa 50 chilojoule per mole nelle condizioni cellulari, quindi servono circa tre protoni per molecola, che è il numero osservato.

## Perché conta per le protocellule {#protocellule}

Il calcolo chiarisce il problema della membrana primitiva.

Una membrana di acidi grassi perde protoni con un tempo caratteristico di secondi, quindi dissipa un gradiente di pH prima che sia possibile sfruttarlo.

Una protocellula alimentata da gradienti, quindi, richiede una membrana già simile a quelle moderne, oppure una sorgente di gradiente continua che li rigeneri più in fretta di quanto si dissipino.

La seconda ipotesi è quella delle sorgenti idrotermali alcaline, dove il gradiente di pH fra il fluido e l'acqua circostante è mantenuto dalla geologia invece che dalla cellula. Il capitolo sulle sorgenti idrotermali la tratta per esteso, e le pozze di {{pianeta}} ne sono un analogo accessibile.

## Un controllo della relazione di van 't Hoff {#controllo}

La relazione $\Pi = icRT$ vale per soluzioni diluite, e conviene sapere quanto diluite.

Le misure su soluzioni di saccarosio, che non si dissocia e quindi elimina la complicazione del fattore $i$, danno il confronto.

| Concentrazione (mol/L) | $\Pi$ misurata (bar) | $\Pi$ da van 't Hoff (bar) | Scarto |
|---|---|---|---|
| 0,029 | 0,73 | 0,72 | +1,4 % |
| 0,098 | 2,55 | 2,43 | +4,9 % |
| 0,30 | 8,18 | 7,43 | +10 % |
| 0,53 | 15,4 | 13,1 | +17 % |
| 1,00 | 33,0 | 24,8 | +33 % |

Lo scarto è sempre positivo e cresce con la concentrazione, perché le molecole di soluto occupano volume e interagiscono fra loro, come le molecole di un gas reale.

La correzione si fa con uno sviluppo analogo a quello del viriale:

$$\Pi = RT\left(c + Bc^2 + \dots\right) ,$$

con $B$ un coefficiente che per il saccarosio vale circa 0,33 litri per mole.

La forma mostra la parentela profonda fra osmosi e gas: in entrambi i casi la relazione semplice vale nel limite diluito, e la correzione ha la stessa struttura.

## Il caso delle macromolecole {#macromolecole}

Per i polimeri la situazione è rovesciata, e il fatto è utile.

Una soluzione di macromolecole ha una concentrazione molare bassissima a parità di concentrazione in massa, perché ogni molecola pesa molto.

Una soluzione di albumina a 40 grammi per litro, con massa molare 66 500, ha concentrazione molare di 0,60 millimoli per litro e pressione osmotica di 1,5 chilopascal, cioè 0,015 bar.

Il valore è piccolo e misurabile, e da esso si ricava la massa molare:

$$M = \frac{cRT}{\Pi} ,$$

con $c$ la concentrazione in massa.

Il metodo si chiama osmometria a membrana, ed è quello che il capitolo sui polimeri, in chimica, usa per misurare la massa molare media numerale.

Dà la media numerale invece di quella ponderale perché la pressione osmotica conta le molecole invece di pesarle.

## Domande {#esercizi}

::: esercizio Il passaggio chiave [avanzato]
Da quale condizione fisica parte la derivazione della pressione osmotica?
>>> soluzione
Dall'uguaglianza del potenziale chimico del solvente nei due comparti all'equilibrio. La presenza del soluto abbassa quel potenziale, e la pressione aggiuntiva lo riporta al valore del solvente puro.
:::

::: esercizio I 59 millivolt [medio]
Perché un rapporto di concentrazioni di dieci dà 59 mV a 25 °C?
>>> soluzione
Perché $\Delta\phi = (RT/F)\ln 10 = 25{,}7 \times 2{,}303 = 59{,}2$ millivolt per uno ione monovalente.
:::

::: esercizio L'energia del gradiente [avanzato]
Calcola l'energia per mole di protoni con ΔpH = 0,75 e Δφ = 160 mV a 310 K.
>>> soluzione
$\Delta G = 2{,}303 \times 8{,}314 \times 310 \times 0{,}75 + 96\,485 \times 0{,}160 = 4\,450 + 15\,438 = 1{,}99\times10^{4}$ joule per mole, cioè circa 20 kJ/mol.
:::

::: esercizio La membrana che perde [medio]
Perché una membrana di acidi grassi non può sfruttare un gradiente di protoni?
>>> soluzione
Perché lo dissipa in secondi, quindi l'energia immagazzinata svanisce prima di poter essere usata. Serve una membrana meno permeabile, oppure una sorgente esterna che rigeneri il gradiente in continuazione.
:::
