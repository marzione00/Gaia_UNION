---
id: m20
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalle conversioni fra massa, moli e molecole alle formule ricavate dalle analisi, all'elettrolisi e ai gas della colonia
tipo: problemi
livello: applica
minuti: 85
luogo: base
concetti: contare pesando; costante di Avogadro; quantità di sostanza; massa molare; conversioni fra massa, moli e particelle; volume molare dei gas; legge di Avogadro; composizione percentuale; formula minima; formula molecolare; analisi elementare per combustione; idrati e acqua di cristallizzazione; rapporti molari nelle reazioni; moli di elettroni e costante di Faraday; cifre significative nei calcoli molari; ordini di grandezza
fonti: problemi originali scritti per questo pianeta; masse atomiche da T. Prohaska e altri, Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; Libro della galassia, capitolo «Mole e quantità di sostanza», esercizi
c-vg: 0.25*8.314*T/1e5*1000
---
## I dati {#dati}

Le masse atomiche da usare sono: idrogeno 1,008, carbonio 12,011, azoto 14,007, ossigeno 15,999, magnesio 24,305, zolfo 32,06, calcio 40,078, ferro 55,845, rame 63,546. La costante di Avogadro vale $6{,}022\cdot10^{23}$ per mole, la costante di Faraday 96 485 coulomb per mole, la costante dei gas 8,314 joule per mole e per kelvin. Alcuni problemi usano la temperatura del suolo di {{pianeta}}, circa {{T|1}} kelvin, o le condizioni del laboratorio di {{colonia}}, 20 gradi e un bar.

## Come lavorare {#metodo}

Ogni problema di questo pianeta si riduce a una catena di passaggi fra quattro grandezze: massa, quantità di sostanza, numero di entità e, per i gas, volume. Prima di calcolare conviene scrivere la catena, indicando di quali entità si parla a ogni passaggio, e controllare le unità. Le equazioni chimiche si leggono in moli; le moli si convertono in grammi soltanto alla fine. Nei problemi con gli idrati conviene distinguere fin dall'inizio la massa del sale anidro da quella dell'acqua di cristallizzazione; in quelli con l'elettrolisi, scrivere la semireazione per sapere quanti elettroni servono per ogni entità prodotta.

Due controlli valgono per quasi tutti i problemi. La conservazione della massa: in una reazione completa la massa dei prodotti è uguale a quella dei reagenti. L'ordine di grandezza: un grammo di qualunque sostanza comune contiene fra $10^{21}$ e $10^{23}$ molecole, e una mole di qualunque sostanza ha una massa fra qualche grammo e qualche centinaio di grammi, salvo i polimeri. Amara Okonkwo suggerisce di scrivere accanto a ogni risultato il controllo usato, perché chi rilegge possa ripeterlo.

## Livello base {#base}

::: esercizio Il ferro di un bullone [base]
Un bullone di ferro ha una massa di 5,58 grammi. Quante moli e quanti atomi di ferro contiene?
>>> soluzione
$5{,}58/55{,}845 \approx 0{,}0999$ moli, circa $6{,}02\cdot10^{22}$ atomi. Controllo: quasi un decimo di mole, perché la massa è quasi un decimo della massa molare.
:::

::: esercizio La massa di una molecola [base]
Calcola la massa in grammi di una molecola di anidride carbonica.
>>> soluzione
$M = 12{,}011 + 2 \times 15{,}999 = 44{,}009$ grammi per mole; una molecola ha massa $44{,}009/6{,}022\cdot10^{23} \approx 7{,}31\cdot10^{-23}$ grammi.
:::

::: esercizio L'azoto dell'urea [base]
Calcola la percentuale in massa di azoto nell'urea, $\mathrm{CO(NH_2)_2}$, un fertilizzante delle serre.
>>> soluzione
Massa molare circa 60,06 grammi per mole; l'azoto contribuisce con $2 \times 14{,}007 = 28{,}014$ grammi, cioè circa il 46,6%.
:::

::: esercizio Le moli di elettroni [base]
Una corrente di 10,0 ampere attraversa una cella elettrolitica per un'ora. Quante moli di elettroni sono passate? Quante moli di idrogeno si formano?
>>> soluzione
$Q = 10{,}0 \times 3600 = 36\,000$ coulomb, cioè $36\,000/96\,485 \approx 0{,}373$ moli di elettroni. Con due elettroni per molecola si formano circa 0,187 moli di idrogeno.
:::

::: esercizio Un gas al freddo [base]
Quale volume occupano 0,25 moli di gas ideale alla temperatura del suolo di {{pianeta}} e alla pressione di un bar?
>>> soluzione
$V = nRT/p \approx {{vg|2}}$ litri. Controllo: a zero gradi sarebbero circa 5,7 litri; al freddo il volume è minore, in proporzione alla temperatura assoluta.
:::

## Livello medio {#medio}

::: esercizio La formula di un ossido [medio]
Un ossido di ferro contiene il 69,94% di ferro in massa. Trova la formula minima.
>>> soluzione
In cento grammi: 69,94 grammi di ferro, 1,2524 moli, e 30,06 grammi di ossigeno, 1,8789 moli. Il rapporto vale 1 : 1,500, che moltiplicato per due dà 2 : 3: $\mathrm{Fe_2O_3}$.
:::

::: esercizio Un idrocarburo [medio]
La combustione di 2,000 milligrammi di un idrocarburo dà 6,270 milligrammi di anidride carbonica e 2,566 milligrammi d'acqua. Lo spettrometro di massa indica una massa molare di 70. Trova le due formule.
>>> soluzione
Carbonio: $6{,}270 \times 12{,}011/44{,}009 \approx 1{,}711$ milligrammi, 0,1425 millimoli. Idrogeno: $2{,}566 \times 2{,}016/18{,}015 \approx 0{,}2872$ milligrammi, 0,2849 millimoli. Il rapporto è 1 : 2, formula minima $\mathrm{CH_2}$ con massa 14,03; la formula molecolare è $\mathrm{C_5H_{10}}$. Controllo: $1{,}711 + 0{,}287 \approx 2{,}00$ milligrammi.
:::

::: esercizio Il cloruro di calcio idrato [medio]
Scaldando 2,940 grammi di cloruro di calcio idrato si ottengono 2,220 grammi di sale anidro, $\mathrm{CaCl_2}$, con massa molare 110,98. Quante molecole d'acqua contiene l'idrato?
>>> soluzione
Acqua persa 0,720 grammi, cioè 0,03997 moli; sale 0,02000 moli. Il rapporto vale circa 2,00: $\mathrm{CaCl_2\cdot 2H_2O}$.
:::

::: esercizio L'ossigeno di un turno [medio]
Una squadra di quattro coloni lavora all'esterno per sei ore, consumando ciascuno circa 0,035 chilogrammi di ossigeno all'ora. Quanta acqua bisogna elettrolizzare per produrre quell'ossigeno?
>>> soluzione
Ossigeno: $4 \times 6 \times 0{,}035 = 0{,}84$ chilogrammi, cioè circa 26,3 moli. Servono il doppio di moli d'acqua, 52,5, cioè circa 0,946 chilogrammi. Controllo: l'acqua pesa circa nove ottavi dell'ossigeno.
:::

::: esercizio La massa molare dalla densità [medio]
Un gas ha densità 1,250 grammi per litro a zero gradi e un bar. Qual è la sua massa molare? Di quale gas può trattarsi?
>>> soluzione
$M = \rho V_m = 1{,}250 \times 22{,}71 \approx 28{,}4$ grammi per mole: compatibile con l'azoto o con il monossido di carbonio, entrambi intorno a 28. La densità da sola non li distingue.
:::

## Livello avanzato {#avanzato}

::: esercizio Il glucosio delle serre [avanzato]
Nella fotosintesi, $6\,\mathrm{CO_2} + 6\,\mathrm{H_2O} \rightarrow \mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2}$. Quanti grammi di glucosio produce una serra che libera 1,00 chilogrammo di ossigeno? Quanta anidride carbonica assorbe?
>>> soluzione
1,00 chilogrammi di ossigeno sono 31,25 moli; il glucosio è un sesto, 5,21 moli, cioè circa 938 grammi. L'anidride carbonica assorbita è pari alle moli di ossigeno, 31,25, cioè circa 1,375 chilogrammi.
:::

::: esercizio La resa faradica [avanzato]
In una giornata una cella è attraversata da $5{,}00\cdot10^{7}$ coulomb e produce 3,98 chilogrammi di ossigeno. Calcola il rendimento faradico.
>>> soluzione
Ossigeno atteso: $5{,}00\cdot10^{7}/(4 \times 96\,485) \approx 129{,}6$ moli, cioè 4,146 chilogrammi. Rendimento: $3{,}98/4{,}146 \approx 0{,}960$, il 96,0%.
:::

::: esercizio Il magnesio della ricetta [avanzato]
Una vasca di 5000 litri deve contenere 1,5 millimoli per litro di magnesio. Quanto solfato di magnesio eptaidrato, con massa molare 246,47, bisogna sciogliere? Quanto ne servirebbe di anidro?
>>> soluzione
Moli di magnesio: $5000 \times 1{,}5\cdot10^{-3} = 7{,}5$. Eptaidrato: $7{,}5 \times 246{,}47 \approx 1{,}85$ chilogrammi; anidro, con 120,37: circa 0,903 chilogrammi.
:::

::: esercizio Contare con la sfera [avanzato]
Una sfera di silicio 28, con massa molare 27,977 grammi per mole, ha una massa di 1,0000 chilogrammi. Quanti atomi contiene? Quanto pesa un singolo atomo?
>>> soluzione
$1000/27{,}977 \approx 35{,}74$ moli, cioè circa $2{,}152\cdot10^{25}$ atomi. Un atomo pesa circa $4{,}646\cdot10^{-26}$ chilogrammi, cioè 27,977 dalton.
:::

::: esercizio Il metano nel ghiaccio [avanzato]
Un chilogrammo di ghiaccio di un nuovo fronte libera, fondendo, 2,4 litri di metano misurati a 20 gradi e un bar. Quante moli e quanti grammi di metano contiene, e qual è la sua frazione in massa nel ghiaccio?
>>> soluzione
$n = pV/(RT) = 10^5 \times 2{,}4\cdot10^{-3}/(8{,}314 \times 293{,}15) \approx 0{,}0985$ moli, cioè circa 1,58 grammi. La frazione in massa è circa lo 0,16%: poco, ma abbastanza da richiedere ventilazione nell'impianto di fusione.
:::
